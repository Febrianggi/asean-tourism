# Data Guide

[Bahasa Indonesia](DATA.id.md) · [README](../README.md)

What each file holds, and how to change it. Links and periods of the sources are in the [README](../README.md#data).

## Raw data (`data/raw/`)

| File | Columns | Contents | Source |
|---|---|---|---|
| `arrivals_total.csv` | one row per country, one column per year | Visits from 2012 to 2025 | ASEANstats |
| `arrivals_origin_2025.csv` | `origin`, `ASEAN`, one column per destination | Visits in 2025 by country of origin | ASEANstats, Thailand Stats |
| `worldbank_2019.csv`, `worldbank_2025.csv` | `gdp_usd`, `service_exports_usd`, `travel_pct_service_exports` | GDP and the share of travel in service exports | World Bank |
| `origins.csv` | `name_en`, `name_id`, `lat`, `lon` | Country names and main points for distances | Compiled for this project |
| `visa_requirements.csv` | `Passport`, `Destination`, `Requirement` | Visa rule for each passport | passport-index-data |
| `airports_scheduled.csv` | `name`, `latitude_deg`, `longitude_deg`, `iata_code` | Airports with scheduled flights | OurAirports |
| `per_diem_dec2026.csv` | `post`, `season`, `lodging`, `meals` | Hotel and meal rates in US dollars per day | US Department of State |
| `price_levels_icp2021.csv` | `food`, `restaurants_hotels`, `transport_services`, `recreation_culture` | Price levels against the world average | World Bank ICP |
| `wikipedia_views.csv` | `theme`, `name`, `article`, `views` | Page views from December 2025 to November 2026 | Wikimedia Pageviews |
| `travel_reviews_uci484.csv` | one row per reviewer, ten categories | Average ratings from 0 to 4 | UCI Travel Reviews |
| `guide.csv` | `name`, `theme`, `hub`, `low`, `high`, `cur`, `src`, `id`, `en`, `day` | 330 guide entries: type, city, price for a foreign adult, story in two languages. `day` is 1 when a visit takes a full day | Written for this project |
| `guide_sources.csv` | `key`, `site`, `url` | The page behind each price and each domestic figure, matched by `src` | Listed in the file |
| `guide_rates.csv` | `cur`, `per_usd` | Rounded exchange rates | Rounded by hand |
| `hubs.csv` | `hub`, `lat`, `lon`, `land`, `post` | 81 cities and areas. Two places with the same `land` can be reached from each other without crossing the sea. `post` links to the daily rate | GeoNames |
| `local_prices.csv` | `name`, `low`, `high`, `cur`, `src` | Tickets for residents | guide_sources.csv |
| `domestic_trips.csv`, `domestic_top.csv` | `year`, `trips`; `area_en`, `millions` | Trips inside a country and the busiest areas | guide_sources.csv |

## Data for the page (`assets/data/`)

These files are read by the browser. Do not edit the ones made by a script; change the raw data and run the script again.

| File | Made by | Contents |
|---|---|---|
| `data.js` | `analysis/build.py` | Country indicators, model and visa rules |
| `guide.js` | `analysis/build.py` | Guide entries, cities, prices and domestic figures |
| `reviews.js` | `analysis/reviews.py` | Star counts and topics, without review text |
| `map.js` | `analysis/map.mjs` | Map shapes |
| `credits.js` | `analysis/photos.py` | Photographer and licence of each Wikimedia Commons photo |
| `photos.js` | by hand | Cover photo of each country and theme |
| `pics.js` | by hand | Photo of each guide entry |

## Photos (`assets/photos/`)

One folder per country: `brunei`, `cambodia`, `indonesia`, `laos`, `malaysia`, `myanmar`, `philippines`, `singapore`, `thailand`, `timor-leste` and `vietnam`. `themes` holds the five photos that stand for a type of place.

| Name | Use | Size |
|---|---|---|
| `cover.webp` | Banner on a wide screen | 1440 × 900 |
| `cover-m.webp` | Banner on a phone | 800 × 1000 |
| `cover-s.webp` | Country card | 320 × 400 |
| `borobudur.webp` | Details window | up to 800 × 600 |
| `borobudur-s.webp` | Card | 360 × 270 |

To replace a photo:

1. Change its `file` in `assets/data/pics.js` to another file name from Wikimedia Commons.
2. Delete the two old `.webp` files.
3. Run `python analysis/photos.py`. Photos without a free licence are left out, and their names are printed.
