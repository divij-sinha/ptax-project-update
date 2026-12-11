const jurisdictions = [
  {
    "name": "Albany Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_14_Report.pdf"
  },
  {
    "name": "Village Of Alsip",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF ALSIP_Report.pdf"
  },
  {
    "name": "Archer Heights (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_57_Report.pdf"
  },
  {
    "name": "Village Of Arlington Heights",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF ARLINGTON HEIGHTS_Report.pdf"
  },
  {
    "name": "Armour Square (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_34_Report.pdf"
  },
  {
    "name": "Ashburn (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_70_Report.pdf"
  },
  {
    "name": "Auburn Gresham (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_71_Report.pdf"
  },
  {
    "name": "Austin (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_25_Report.pdf"
  },
  {
    "name": "Avalon Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_45_Report.pdf"
  },
  {
    "name": "Avondale (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_21_Report.pdf"
  },
  {
    "name": "Village Of Barrington",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BARRINGTON_Report.pdf"
  },
  {
    "name": "Village Of Barrington Hills",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BARRINGTON HILLS_Report.pdf"
  },
  {
    "name": "Village Of Bartlett",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BARTLETT_Report.pdf"
  },
  {
    "name": "Village Of Bedford Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BEDFORD PARK_Report.pdf"
  },
  {
    "name": "Village Of Bellwood",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BELLWOOD_Report.pdf"
  },
  {
    "name": "Belmont Cragin (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_19_Report.pdf"
  },
  {
    "name": "Village Of Bensenville",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BENSENVILLE_Report.pdf"
  },
  {
    "name": "Village Of Berkeley",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BERKELEY_Report.pdf"
  },
  {
    "name": "City Of Berwyn",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF BERWYN_Report.pdf"
  },
  {
    "name": "Beverly (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_72_Report.pdf"
  },
  {
    "name": "City Of Blue Island",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF BLUE ISLAND_Report.pdf"
  },
  {
    "name": "Bridgeport (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_60_Report.pdf"
  },
  {
    "name": "Village Of Bridgeview",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BRIDGEVIEW_Report.pdf"
  },
  {
    "name": "Brighton Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_58_Report.pdf"
  },
  {
    "name": "Village Of Broadview",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BROADVIEW_Report.pdf"
  },
  {
    "name": "Village Of Brookfield",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BROOKFIELD_Report.pdf"
  },
  {
    "name": "Village Of Buffalo Grove",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BUFFALO GROVE_Report.pdf"
  },
  {
    "name": "City Of Burbank",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF BURBANK_Report.pdf"
  },
  {
    "name": "Village Of Burnham",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BURNHAM_Report.pdf"
  },
  {
    "name": "Burnside (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_47_Report.pdf"
  },
  {
    "name": "Village Of Burr Ridge",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF BURR RIDGE_Report.pdf"
  },
  {
    "name": "City Of Calumet City",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF CALUMET CITY_Report.pdf"
  },
  {
    "name": "Calumet Heights (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_48_Report.pdf"
  },
  {
    "name": "Village Of Calumet Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF CALUMET PARK_Report.pdf"
  },
  {
    "name": "Chatham (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_44_Report.pdf"
  },
  {
    "name": "City Of Chicago",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF CHICAGO_Report.pdf"
  },
  {
    "name": "City Of Chicago Heights",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF CHICAGO HEIGHTS_Report.pdf"
  },
  {
    "name": "Chicago Lawn (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_66_Report.pdf"
  },
  {
    "name": "Village Of Chicago Ridge",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF CHICAGO RIDGE_Report.pdf"
  },
  {
    "name": "Clearing (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_64_Report.pdf"
  },
  {
    "name": "City Of Country Club Hills",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF COUNTRY CLUB HILLS_Report.pdf"
  },
  {
    "name": "City Of Countryside",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF COUNTRYSIDE_Report.pdf"
  },
  {
    "name": "Village Of Crestwood",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF CRESTWOOD_Report.pdf"
  },
  {
    "name": "Village Of Deer Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF DEER PARK_Report.pdf"
  },
  {
    "name": "Village Of Deerfield",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF DEERFIELD_Report.pdf"
  },
  {
    "name": "City Of Des Plaines",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF DES PLAINES_Report.pdf"
  },
  {
    "name": "Village Of Dixmoor",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF DIXMOOR_Report.pdf"
  },
  {
    "name": "Village Of Dolton",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF DOLTON_Report.pdf"
  },
  {
    "name": "Douglas (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_35_Report.pdf"
  },
  {
    "name": "Dunning (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_17_Report.pdf"
  },
  {
    "name": "Village Of East Dundee",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF EAST DUNDEE_Report.pdf"
  },
  {
    "name": "East Garfield Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_27_Report.pdf"
  },
  {
    "name": "Village Of East Hazelcrest",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF EAST HAZELCREST_Report.pdf"
  },
  {
    "name": "East Side (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_52_Report.pdf"
  },
  {
    "name": "Edgewater (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_77_Report.pdf"
  },
  {
    "name": "Edison Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_9_Report.pdf"
  },
  {
    "name": "City Of Elgin",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF ELGIN_Report.pdf"
  },
  {
    "name": "Village Of Elk Grove Village",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF ELK GROVE VILLAGE_Report.pdf"
  },
  {
    "name": "City Of Elmhurst",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF ELMHURST_Report.pdf"
  },
  {
    "name": "Village Of Elmwood Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF ELMWOOD PARK_Report.pdf"
  },
  {
    "name": "Englewood (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_68_Report.pdf"
  },
  {
    "name": "City Of Evanston",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF EVANSTON_Report.pdf"
  },
  {
    "name": "Village Of Evergreen Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF EVERGREEN PARK_Report.pdf"
  },
  {
    "name": "Village Of Flossmoor",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF FLOSSMOOR_Report.pdf"
  },
  {
    "name": "Village Of Ford Heights",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF FORD HEIGHTS_Report.pdf"
  },
  {
    "name": "Forest Glen (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_12_Report.pdf"
  },
  {
    "name": "Village Of Forest Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF FOREST PARK_Report.pdf"
  },
  {
    "name": "Village Of Forestview",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF FORESTVIEW_Report.pdf"
  },
  {
    "name": "Village Of Frankfort",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF FRANKFORT_Report.pdf"
  },
  {
    "name": "Village Of Franklin Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF FRANKLIN PARK_Report.pdf"
  },
  {
    "name": "Fuller Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_37_Report.pdf"
  },
  {
    "name": "Gage Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_63_Report.pdf"
  },
  {
    "name": "Garfield Ridge (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_56_Report.pdf"
  },
  {
    "name": "Village Of Glencoe",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF GLENCOE_Report.pdf"
  },
  {
    "name": "Village Of Glenview",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF GLENVIEW_Report.pdf"
  },
  {
    "name": "Village Of Glenwood",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF GLENWOOD_Report.pdf"
  },
  {
    "name": "Village Of Golf",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF GOLF_Report.pdf"
  },
  {
    "name": "Grand Boulevard (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_38_Report.pdf"
  },
  {
    "name": "Greater Grand Crossing (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_69_Report.pdf"
  },
  {
    "name": "Town Of Hanover",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN OF HANOVER_Report.pdf"
  },
  {
    "name": "Village Of Hanover Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF HANOVER PARK_Report.pdf"
  },
  {
    "name": "City Of Harvey",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF HARVEY_Report.pdf"
  },
  {
    "name": "Village Of Harwood Heights",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF HARWOOD HEIGHTS_Report.pdf"
  },
  {
    "name": "Village Of Hazelcrest",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF HAZELCREST_Report.pdf"
  },
  {
    "name": "Hegewisch (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_55_Report.pdf"
  },
  {
    "name": "Hermosa (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_20_Report.pdf"
  },
  {
    "name": "City Of Hickory Hills",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF HICKORY HILLS_Report.pdf"
  },
  {
    "name": "Village Of Hillside",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF HILLSIDE_Report.pdf"
  },
  {
    "name": "Village Of Hinsdale",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF HINSDALE_Report.pdf"
  },
  {
    "name": "Village Of Hodgkins",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF HODGKINS_Report.pdf"
  },
  {
    "name": "Village Of Hoffman Estates",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF HOFFMAN ESTATES_Report.pdf"
  },
  {
    "name": "Village Of Homer Glen",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF HOMER GLEN_Report.pdf"
  },
  {
    "name": "City Of Hometown",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF HOMETOWN_Report.pdf"
  },
  {
    "name": "Village Of Homewood",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF HOMEWOOD_Report.pdf"
  },
  {
    "name": "Humboldt Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_23_Report.pdf"
  },
  {
    "name": "Hyde Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_41_Report.pdf"
  },
  {
    "name": "Village Of Indian Head Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF INDIAN HEAD PARK_Report.pdf"
  },
  {
    "name": "Village Of Inverness",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF INVERNESS_Report.pdf"
  },
  {
    "name": "Irving Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_16_Report.pdf"
  },
  {
    "name": "Jefferson Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_11_Report.pdf"
  },
  {
    "name": "Village Of Justice",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF JUSTICE_Report.pdf"
  },
  {
    "name": "Village Of Kenilworth",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF KENILWORTH_Report.pdf"
  },
  {
    "name": "Kenwood (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_39_Report.pdf"
  },
  {
    "name": "Village Of La Grange",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF LA GRANGE_Report.pdf"
  },
  {
    "name": "Village Of La Grange Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF LA GRANGE PARK_Report.pdf"
  },
  {
    "name": "Lake View (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_6_Report.pdf"
  },
  {
    "name": "Village Of Lansing",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF LANSING_Report.pdf"
  },
  {
    "name": "Village Of Lemont",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF LEMONT_Report.pdf"
  },
  {
    "name": "Lincoln Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_7_Report.pdf"
  },
  {
    "name": "Lincoln Square (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_4_Report.pdf"
  },
  {
    "name": "Village Of Lincolnwood",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF LINCOLNWOOD_Report.pdf"
  },
  {
    "name": "Logan Square (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_22_Report.pdf"
  },
  {
    "name": "Loop (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_32_Report.pdf"
  },
  {
    "name": "Lower West Side (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_31_Report.pdf"
  },
  {
    "name": "Village Of Lynwood",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF LYNWOOD_Report.pdf"
  },
  {
    "name": "Village Of Lyons",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF LYONS_Report.pdf"
  },
  {
    "name": "City Of Markham",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF MARKHAM_Report.pdf"
  },
  {
    "name": "Village Of Matteson",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF MATTESON_Report.pdf"
  },
  {
    "name": "Village Of Maywood",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF MAYWOOD_Report.pdf"
  },
  {
    "name": "Village Of Mc Cook",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF MC COOK_Report.pdf"
  },
  {
    "name": "McKinley Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_59_Report.pdf"
  },
  {
    "name": "Village Of Melrose Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF MELROSE PARK_Report.pdf"
  },
  {
    "name": "Village Of Merrionette Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF MERRIONETTE PARK_Report.pdf"
  },
  {
    "name": "Village Of Midlothian",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF MIDLOTHIAN_Report.pdf"
  },
  {
    "name": "Montclare (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_18_Report.pdf"
  },
  {
    "name": "Morgan Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_75_Report.pdf"
  },
  {
    "name": "Village Of Morton Grove",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF MORTON GROVE_Report.pdf"
  },
  {
    "name": "Mount Greenwood (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_74_Report.pdf"
  },
  {
    "name": "Village Of Mt Prospect",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF MT PROSPECT_Report.pdf"
  },
  {
    "name": "Near North Side (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_8_Report.pdf"
  },
  {
    "name": "Near South Side (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_33_Report.pdf"
  },
  {
    "name": "Near West Side (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_28_Report.pdf"
  },
  {
    "name": "New City (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_61_Report.pdf"
  },
  {
    "name": "Village Of Niles",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF NILES_Report.pdf"
  },
  {
    "name": "Village Of Norridge",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF NORRIDGE_Report.pdf"
  },
  {
    "name": "North Center (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_5_Report.pdf"
  },
  {
    "name": "City Of North Lake",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF NORTH LAKE_Report.pdf"
  },
  {
    "name": "North Lawndale (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_29_Report.pdf"
  },
  {
    "name": "North Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_13_Report.pdf"
  },
  {
    "name": "Village Of North Riverside",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF NORTH RIVERSIDE_Report.pdf"
  },
  {
    "name": "Village Of Northbrook",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF NORTHBROOK_Report.pdf"
  },
  {
    "name": "Village Of Northfield",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF NORTHFIELD_Report.pdf"
  },
  {
    "name": "Norwood Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_10_Report.pdf"
  },
  {
    "name": "O'Hare (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_76_Report.pdf"
  },
  {
    "name": "Village Of Oak Brook",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF OAK BROOK_Report.pdf"
  },
  {
    "name": "City Of Oak Forest",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF OAK FOREST_Report.pdf"
  },
  {
    "name": "Village Of Oak Lawn",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF OAK LAWN_Report.pdf"
  },
  {
    "name": "Village Of Oak Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF OAK PARK_Report.pdf"
  },
  {
    "name": "Oakland (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_36_Report.pdf"
  },
  {
    "name": "Village Of Olympia Fields",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF OLYMPIA FIELDS_Report.pdf"
  },
  {
    "name": "Village Of Orland Hills",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF ORLAND HILLS_Report.pdf"
  },
  {
    "name": "Village Of Orland Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF ORLAND PARK_Report.pdf"
  },
  {
    "name": "Village Of Palatine",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF PALATINE_Report.pdf"
  },
  {
    "name": "Town Of Palos",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN OF PALOS_Report.pdf"
  },
  {
    "name": "City Of Palos Heights",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF PALOS HEIGHTS_Report.pdf"
  },
  {
    "name": "City Of Palos Hills",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF PALOS HILLS_Report.pdf"
  },
  {
    "name": "Village Of Palos Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF PALOS PARK_Report.pdf"
  },
  {
    "name": "Village Of Park Forest",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF PARK FOREST_Report.pdf"
  },
  {
    "name": "City Of Park Ridge",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF PARK RIDGE_Report.pdf"
  },
  {
    "name": "Village Of Phoenix",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF PHOENIX_Report.pdf"
  },
  {
    "name": "Portage Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_15_Report.pdf"
  },
  {
    "name": "Village Of Posen",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF POSEN_Report.pdf"
  },
  {
    "name": "City Of Prospect Heights",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF PROSPECT HEIGHTS_Report.pdf"
  },
  {
    "name": "Pullman (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_50_Report.pdf"
  },
  {
    "name": "Village Of Richton Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF RICHTON PARK_Report.pdf"
  },
  {
    "name": "Village Of River Forest",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF RIVER FOREST_Report.pdf"
  },
  {
    "name": "Village Of River Grove",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF RIVER GROVE_Report.pdf"
  },
  {
    "name": "Village Of Riverdale",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF RIVERDALE_Report.pdf"
  },
  {
    "name": "Riverdale (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_54_Report.pdf"
  },
  {
    "name": "Village Of Riverside",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF RIVERSIDE_Report.pdf"
  },
  {
    "name": "Village Of Robbins",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF ROBBINS_Report.pdf"
  },
  {
    "name": "Rogers Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_1_Report.pdf"
  },
  {
    "name": "City Of Rolling Meadows",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_CITY OF ROLLING MEADOWS_Report.pdf"
  },
  {
    "name": "Roseland (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_49_Report.pdf"
  },
  {
    "name": "Village Of Roselle",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF ROSELLE_Report.pdf"
  },
  {
    "name": "Village Of Rosemont",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF ROSEMONT_Report.pdf"
  },
  {
    "name": "Village Of Sauk Village",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF SAUK VILLAGE_Report.pdf"
  },
  {
    "name": "Village Of Schaumburg",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF SCHAUMBURG_Report.pdf"
  },
  {
    "name": "Village Of Schiller Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF SCHILLER PARK_Report.pdf"
  },
  {
    "name": "Village Of Skokie",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF SKOKIE_Report.pdf"
  },
  {
    "name": "Village Of South Barrington",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF SOUTH BARRINGTON_Report.pdf"
  },
  {
    "name": "South Chicago (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_46_Report.pdf"
  },
  {
    "name": "Village Of South Chicago Heights",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF SOUTH CHICAGO HEIGHTS_Report.pdf"
  },
  {
    "name": "South Deering (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_51_Report.pdf"
  },
  {
    "name": "Village Of South Holland",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF SOUTH HOLLAND_Report.pdf"
  },
  {
    "name": "South Lawndale (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_30_Report.pdf"
  },
  {
    "name": "South Shore (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_43_Report.pdf"
  },
  {
    "name": "Village Of Steger",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF STEGER_Report.pdf"
  },
  {
    "name": "Village Of Stickney",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF STICKNEY_Report.pdf"
  },
  {
    "name": "Village Of Stone Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF STONE PARK_Report.pdf"
  },
  {
    "name": "Village Of Streamwood",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF STREAMWOOD_Report.pdf"
  },
  {
    "name": "Village Of Summit",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF SUMMIT_Report.pdf"
  },
  {
    "name": "Village Of Thornton",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF THORNTON_Report.pdf"
  },
  {
    "name": "Village Of Tinley Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF TINLEY PARK_Report.pdf"
  },
  {
    "name": "Town Barrington",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN BARRINGTON_Report.pdf"
  },
  {
    "name": "Town Bloom",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN BLOOM_Report.pdf"
  },
  {
    "name": "Town Bremen",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN BREMEN_Report.pdf"
  },
  {
    "name": "Town Calumet",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN CALUMET_Report.pdf"
  },
  {
    "name": "Town Cicero",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN CICERO_Report.pdf"
  },
  {
    "name": "Town Elk Grove",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN ELK GROVE_Report.pdf"
  },
  {
    "name": "Town Lemont",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN LEMONT_Report.pdf"
  },
  {
    "name": "Town Leyden",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN LEYDEN_Report.pdf"
  },
  {
    "name": "Town Lyons",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN LYONS_Report.pdf"
  },
  {
    "name": "Town Maine",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN MAINE_Report.pdf"
  },
  {
    "name": "Town New Trier",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN NEW TRIER_Report.pdf"
  },
  {
    "name": "Town Niles",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN NILES_Report.pdf"
  },
  {
    "name": "Town Northfield",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN NORTHFIELD_Report.pdf"
  },
  {
    "name": "Town Norwood Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN NORWOOD PARK_Report.pdf"
  },
  {
    "name": "Town Orland",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN ORLAND_Report.pdf"
  },
  {
    "name": "Town Palatine",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN PALATINE_Report.pdf"
  },
  {
    "name": "Town Proviso",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN PROVISO_Report.pdf"
  },
  {
    "name": "Town Rich",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN RICH_Report.pdf"
  },
  {
    "name": "Town Riverside",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN RIVERSIDE_Report.pdf"
  },
  {
    "name": "Town Schaumburg",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN SCHAUMBURG_Report.pdf"
  },
  {
    "name": "Town Stickney",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN STICKNEY_Report.pdf"
  },
  {
    "name": "Town Thornton",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN THORNTON_Report.pdf"
  },
  {
    "name": "Town Wheeling",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN WHEELING_Report.pdf"
  },
  {
    "name": "Village Of University Park",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF UNIVERSITY PARK_Report.pdf"
  },
  {
    "name": "Uptown (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_3_Report.pdf"
  },
  {
    "name": "Washington Heights (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_73_Report.pdf"
  },
  {
    "name": "Washington Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_40_Report.pdf"
  },
  {
    "name": "West Elsdon (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_62_Report.pdf"
  },
  {
    "name": "West Englewood (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_67_Report.pdf"
  },
  {
    "name": "West Garfield Park (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_26_Report.pdf"
  },
  {
    "name": "West Lawn (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_65_Report.pdf"
  },
  {
    "name": "West Pullman (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_53_Report.pdf"
  },
  {
    "name": "West Ridge (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_2_Report.pdf"
  },
  {
    "name": "West Town (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_24_Report.pdf"
  },
  {
    "name": "Village Of Westchester",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF WESTCHESTER_Report.pdf"
  },
  {
    "name": "Village Of Western Springs",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF WESTERN SPRINGS_Report.pdf"
  },
  {
    "name": "Village Of Wheeling",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF WHEELING_Report.pdf"
  },
  {
    "name": "Village Of Willow Springs",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF WILLOW SPRINGS_Report.pdf"
  },
  {
    "name": "Village Of Wilmette",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF WILMETTE_Report.pdf"
  },
  {
    "name": "Village Of Winnetka",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF WINNETKA_Report.pdf"
  },
  {
    "name": "Woodlawn (Neighborhood)",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Area_42_Report.pdf"
  },
  {
    "name": "Town Of Worth",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_TOWN OF WORTH_Report.pdf"
  },
  {
    "name": "Village Of Worth",
    "url": "https://mansueto-institute.github.io/ward-reports/muncipality_reports/Muni_VILLAGE OF WORTH_Report.pdf"
  }
];
