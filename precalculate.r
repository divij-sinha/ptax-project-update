library(tidyverse)
library(DBI)
library(RSQLite)
library(glue)
library(ptaxsim)

db_path <- "data/ptaxsim.db"

ptaxsim_db_conn <- dbConnect(SQLite(), db_path, flags = RSQLite::SQLITE_RO)

create_tax_bases <- function() {
    # make each year a separate file
    # unique years in pin
    years <- dbGetQuery(ptaxsim_db_conn, "select distinct year from pin")$year

    tax_bases_res_com <- NULL

    for (year in years) {
        print(glue("Calculating tax bases for {year}"))
        year_bills <- NULL
        pin_data <- dbGetQuery(ptaxsim_db_conn, glue("
                            SELECT year,
                                pin,
                                tax_code_num,
                                case
                                when substr(class,1,1) IN ('2','3') then 'res'
                                when class IN ('500', '501', '516', '517', '522', '523', '526','527', '528', '529', '530', '531', '532', '533', '535','590', '591', '592', '597', '599') then 'com'
                                else 'other' end as type
                            FROM pin
                            where year = {year}"))


        # get tax bills for every pin
        pins <- pull(pin_data, pin)

        pin_details <- lookup_pin(year, pins)

        pin_details <- pin_details %>%
            left_join(pin_data, by = c("pin" = "pin", "year" = "year"))

        agency_xwalk <- dbGetQuery(ptaxsim_db_conn, glue("select year, agency_num, tax_code_num from tax_code where year = {year}"))

        # join pin_data with agency xwalk using tax_code_num and year
        year_bills <- pin_details %>%
            left_join(agency_xwalk, by = c("tax_code_num" = "tax_code_num", "year" = "year"))


        # summary values
        year_tax_bases_res_com <- year_bills %>%
            group_by(year, agency_num, type) %>%
            summarise(eav_total = sum(eav))

        # pivot wider
        year_tax_bases_res_com_wide <- pivot_wider(year_tax_bases_res_com, names_from = type, values_from = eav_total)

        if (is.null(tax_bases_res_com)) {
            tax_bases_res_com <- year_tax_bases_res_com_wide
        } else {
            tax_bases_res_com <- bind_rows(tax_bases_res_com, year_tax_bases_res_com_wide)
        }
    }

    # find share of total for each
    tax_bases_res_com_share <- tax_bases_res_com %>%
        mutate(res_share = res / (res + com + other)) %>%
        select("year", "agency_num", "res_share")
    # save file
    saveRDS(tax_bases_res_com_share, "data/tax_bases_res_com_share.rds")
}


create_tax_bases()

# get address data

library(tidyverse)
library(httr)
library(jsonlite)
library(arrow)


base_url <- "https://datacatalog.cookcountyil.gov/resource/3723-97qp.json"
addresses <- GET(
  base_url,
  query = list(
    `$where` = "year = 2026",
    `$select` = 'pin, prop_address_full, prop_address_city_name',
    `$limit` = 2000000L)
)
addresses <- fromJSON(rawToChar(addresses$content)) %>% tibble() %>% type_convert()

addresses <- addresses %>% 
  mutate(addr = str_glue(
    "{prop_address_full}, {prop_address_city_name}"
  )) %>% 
  filter(!is.na(prop_address_full)) %>%
  select(pin, addr)

addresses %>% rename(PIN = pin, ADDRDELIV = addr) %>% write_parquet('data/addresses_qmd_data.parquet')

# typical tax bill changes facts

# by municipality, low / medium / high
library(tidyverse)
library(ptaxsim)
library(DBI)
library(RSQLite)
library(scales)
source("helper_funcs.R")

ptaxsim_db_conn <- dbConnect(SQLite(), "~/GitHub/bor/ptaxsim.db", flags = RSQLite::SQLITE_RO)


res_pins <- tbl(ptaxsim_db_conn, 'pin') %>%
  filter(year == 2025,
         str_sub(class, 1, 1) == '2',
         class != '299') %>%
  distinct(pin) %>%
  collect()

res_pins <- res_pins %>%
  filter(pin %in% (
    tbl(ptaxsim_db_conn, 'pin') %>%
      filter(year == 2022) %>%
      select(pin) %>%
      collect() %>%
      pull(pin)
  ))

build_counterfactual_agency <- function(base_agency, alt_agency, pin_tc_map, base_col, alt_col, target_year) {
  out <- pin_tc_map %>%
    left_join(base_agency, by = setNames("tax_code", base_col), relationship = "many-to-many") %>%
    full_join(
      pin_tc_map %>%
        left_join(alt_agency, by = setNames("tax_code", alt_col), relationship = "many-to-many") %>%
        select(
          tc_prior, tc_current,
          agency_num, agency_name, agency_minor_type, agency_major_type,
          alt_ext = agency_total_ext, alt_eav = agency_total_eav
        ),
      by = join_by(tc_prior, tc_current, agency_num, agency_name, agency_minor_type, agency_major_type)
    ) %>%
    mutate(
      year = target_year,
      tax_code = .data[[base_col]],
      agency_total_ext = coalesce(alt_ext, 0),
      agency_total_eav = coalesce(agency_total_eav, alt_eav)
    ) %>%
    select(all_of(names(base_agency))) %>%
    distinct(year, tax_code, agency_num, .keep_all = TRUE) %>%
    data.table::as.data.table()
  
  data.table::setkeyv(out, c("year", "tax_code", "agency_num"))
  out
}

calc_deltas <- function(pin_14) {
  pin_vec <- unique(as.character(unlist(pin_14)))
  current_year <- 2025
  prior_year <- 2022
  
  # 1. Actual tax bills across both years
  tax_bills <- tax_bill(
    year_vec = c(prior_year, current_year),
    pin_vec = pin_vec,
    simplify = FALSE
  ) %>%
    process_tax_bill()
  
  both_year_tax_bill_summary <- tax_bills %>%
    group_by(pin, year) %>%
    summarise(
      eav = max(eav, na.rm = TRUE),
      sum_agency_tax_rate = sum(agency_tax_rate, na.rm = TRUE),
      sum_final_tax_to_dist = sum(tax_amt_post_exe, na.rm = TRUE),
      .groups = "drop"
    )
  
  # 2. Pair each PIN's prior and current tax codes and look up unique agencies
  pin_tc_map <- tibble(pin = pin_vec) %>%
    mutate(
      tc_current = lookup_tax_code(year = current_year, pin = pin),
      tc_prior   = lookup_tax_code(year = prior_year, pin = pin)
    ) %>%
    distinct(tc_current, tc_prior)
  
  current_year_agency <- lookup_agency(year = current_year, tax_code = unique(pin_tc_map$tc_current))
  prior_year_agency   <- lookup_agency(year = prior_year, tax_code = unique(pin_tc_map$tc_prior))
  
  # 3. Build counterfactual agency tables
  prior_eav_current_levy <- build_counterfactual_agency(
    base_agency = prior_year_agency,
    alt_agency  = current_year_agency,
    pin_tc_map  = pin_tc_map,
    base_col    = "tc_prior",
    alt_col     = "tc_current",
    target_year = prior_year
  )
  
  current_eav_prior_levy <- build_counterfactual_agency(
    base_agency = current_year_agency,
    alt_agency  = prior_year_agency,
    pin_tc_map  = pin_tc_map,
    base_col    = "tc_current",
    alt_col     = "tc_prior",
    target_year = current_year
  )
  
  # 4. Simulate counterfactual tax bills per PIN
  tax_bill_current_prior_eav_current_levy <- tax_bill(
    year_vec = prior_year,
    pin_vec = pin_vec,
    agency_dt = prior_eav_current_levy,
    simplify = FALSE
  ) %>%
    process_tax_bill() %>%
    group_by(pin) %>%
    summarise(tax_cf_levy = sum(tax_amt_post_exe, na.rm = TRUE), .groups = "drop")
  
  tax_bill_current_current_eav_prior_levy <- tax_bill(
    year_vec = current_year,
    pin_vec = pin_vec,
    agency_dt = current_eav_prior_levy,
    simplify = FALSE
  ) %>%
    process_tax_bill() %>%
    group_by(pin) %>%
    summarise(tax_cf_share = sum(tax_amt_post_exe, na.rm = TRUE), .groups = "drop")
  
  # 5. Reshape actuals side-by-side and compute deltas per PIN
  actual_wide <- both_year_tax_bill_summary %>%
    select(pin, year, eav, sum_final_tax_to_dist) %>%
    pivot_wider(
      names_from = year,
      values_from = c(eav, sum_final_tax_to_dist)
    ) %>%
    rename(
      eav_current       = paste0("eav_", current_year),
      tax_current_total = paste0("sum_final_tax_to_dist_", current_year),
      tax_prior_total   = paste0("sum_final_tax_to_dist_", prior_year)
    ) %>%
    select(pin, eav_current, tax_current_total, tax_prior_total)
  
  return(
    actual_wide %>%
      left_join(tax_bill_current_prior_eav_current_levy, by = "pin") %>%
      left_join(tax_bill_current_current_eav_prior_levy, by = "pin") %>%
      mutate(
        tax_bill_change   = tax_current_total - tax_prior_total,
        change_from_levy  = tax_cf_levy - tax_prior_total,
        change_from_share = tax_cf_share - tax_prior_total,
        change_leftover   = tax_bill_change - (change_from_levy + change_from_share)
      ) %>%
      select(
        pin, eav_current, tax_current_total, tax_prior_total,
        tax_bill_change, change_from_levy, change_from_share, change_leftover
      )
  )
}

results <- calc_deltas(res_pins$pin)

library(arrow)
muni_data <- open_dataset('data/all_pins_geo_current_muni_area.parquet') %>%
  select(pin, display_name, area, area_name) %>%
  collect()

results_muni <- results %>%
  left_join(muni_data)

format_typical_range <- function(x, threshold = 300, accuracy = 100) {
  q <- quantile(x, probs = c(0.35, 0.65), na.rm = TRUE)
  if (any(is.na(q))) return(NA_character_)
  
  if ((q[2] - q[1]) < threshold) {
    paste0("about ", dollar(median(x, na.rm = TRUE), accuracy = accuracy))
  } else {
    paste0(
      dollar(q[1], accuracy = accuracy),
      " to ",
      dollar(q[2], accuracy = accuracy)
    )
  }
}

results_muni %>% 
  mutate(display_name =if_else(!is.na(area), area_name, display_name)) %>%
  group_by(display_name) %>%
  mutate(tercile = ntile(eav_current, 3)) %>%
  group_by(display_name, tercile) %>%
  summarize(
    min_eav = min(eav_current),
    max_eav = max(eav_current),
    typical_bill_range        = format_typical_range(tax_current_total),
    typical_bill_change       = format_typical_range(tax_bill_change),
    typical_bill_change_levy  = format_typical_range(change_from_levy),
    typical_bill_change_share = format_typical_range(change_from_share)
  ) %>%
  ungroup() %>%
  write_parquet("data/typical_tercile_changes.parquet")
