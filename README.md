# Comparing Tourism Across the 11 ASEAN Countries: Benefits, Visas, Costs and Interests

[Bahasa Indonesia](docs/README.id.md) · [Changelog](docs/CHANGELOG.md) · [Data guide](docs/DATA.md)

A landing page and dashboard that compare what tourism brings each ASEAN country, who can enter without a visa, what a day costs, which places people look up, and which country fits a given traveller.

**Live page:** https://febrianggi.github.io/asean-tourism/

## Key findings

- **Visits are still below 2019 once the count is made comparable.** ASEAN received 147.0 million visits in 2025. Leaving out Malaysia, which changed how it counts, the total is 86% of the 2019 level.
- **The biggest earner is not the most dependent country.** Thailand took in US$44.8 billion from foreign visitors in 2025. For Laos the money equals 8.1% of GDP, the highest share in ASEAN.
- **An Indonesian passport enters all ten other ASEAN countries visa free**, for 14 to 30 days.
- **Visa-free pairs have about 84% more visits** after distance and borders are taken into account (95% interval 10% to 206%). The result is not statistically clear when only travellers from outside ASEAN are counted, and it is an association, not proof of cause.
- **Searching and rating point in different directions.** Cities, beaches and food are looked up most, while reviewers give parks and beaches the highest scores and restaurants the lowest.

## How to read the dashboard

| Section | What it shows |
|---|---|
| Overview | Map coloured by five measures, country details, visits per year |
| Explore | 330 places, dishes, shows, theme parks and photo spots with a short story, an estimated cost where a source gives one, filters, a shuffle that shows unseen ones first, and a trip list with a total |
| City guide | For 81 cities and areas: food, sights, entertainment, theme parks, photo spots and a sample day with its cost. An empty group points to the nearest entry |
| Domestic | For travel inside your own country: destinations by distance from your starting city, by land or across the sea, tickets for residents next to foreign visitors, and domestic trips in five countries |
| Reviews | Star split and who came for 124 Thai attractions, what people praise and complain about at Indonesian beaches, ratings of nine airports, and links to the original reviews of every guide entry |
| Benefits | Relative to GDP, Receipts in 2025, Spending per visit, Compared with 2019, and where visitors come from |
| Access | Visa rule and distance for the chosen passport, openness to 198 passports, airports |
| Cost | Trip estimate by city, days and spending level, and price levels against the world average |
| Places | Places and dishes ranked by Wikipedia page views, by type and country |
| Interests | Page views by type next to TripAdvisor ratings |
| Find a country | Ranking from your passport, interests and weights, with a test on 1,000 random weightings |
| Method | Model results, scoring, sources and limits |

Rows of cards drift by themselves. They stop when you point at, touch or tab into them, the pause button next to the theme button stops them for good, and they never move when the system asks for reduced motion.

## Loading bit by bit

Nothing loads before it is needed:

- **Data:** each tab fetches its own data the first time it is opened.
- **Photos:** a coloured tile holds the place, and the photo is fetched when the tile comes into view. Cards use a small version; the large one loads when you open a place.
- **Second visit:** photos and fonts come from the device (`sw.js`, only on the published site).

## Method

1. **Country comparison.** Receipts are the travel share of service exports multiplied by service exports, then divided by GDP and by visits.
2. **Gravity model.** Poisson regression on 375 origin and destination pairs (41 origins, 10 destinations) with fixed effects for both sides and standard errors clustered by origin. Repeated without Malaysia, without the Cambodia and Thailand pair, and with origins outside ASEAN only.
3. **Recommendation.** Cost, visa, interest and distance are scaled to 0 to 1 and averaged with the weights you set. The page then draws 1,000 random weightings and reports how often the first choice stays first.
4. **Traveller groups.** K-means on the reviews gave weak groups (silhouette 0.22), so they are not used.

## Data

| Data | Source | Period |
|---|---|---|
| Visits by year and origin | [ASEANstats](https://data.aseanstats.org/visitors) | 2012 to 2025 |
| Thailand visitors by origin | Ministry of Tourism and Sports, via [Thailand Stats](https://thailandstats.com/tourism/tourists-by-country) | 2025 |
| Receipts and GDP | [World Bank WDI](https://data.worldbank.org/indicator/BX.GSR.TRVL.ZS), CC BY 4.0 | 2019, 2025 |
| ASEAN-wide GDP share and jobs | [ASEAN for Business Bulletin](https://asean.org/wp-content/uploads/2026/03/ASEAN-for-Business-Bulletin-Second-Edition-2026.pdf) | 2024 |
| Price levels | [World Bank ICP](https://www.worldbank.org/en/programs/icp) | 2021 |
| Hotel and meal rates | US Department of State, via [allowancesapi.com](https://allowancesapi.com) | December 2026 |
| Visa rules | [passport-index-data](https://github.com/imorte/passport-index-data), MIT | 23 December 2026 |
| Airports | [OurAirports](https://ourairports.com/data/), public domain | 2026 |
| Reviewer ratings | [UCI Travel Reviews](https://doi.org/10.24432/C56K6W), CC BY 4.0 | 2018 |
| Page views | [Wikimedia Pageviews](https://pageviews.wmcloud.org) | December 2025 to November 2026 |
| Ticket and food prices | 69 pages and sites, listed in `data/raw/guide_sources.csv` | December 2026 to January 2027 |
| City coordinates | [GeoNames](https://www.geonames.org), CC BY 4.0, a few set by hand | 2026 |
| Domestic trips and resident tickets | Statistics offices and tourism ministries, mostly via news reports, listed in `data/raw/guide_sources.csv` | 2024 to 2026 |
| Reviews of Thai attractions | TripAdvisor, via [S09Z](https://github.com/S09Z/IS_Project_Thailand_Tourism_Recommendation), MIT | Up to July 2025 |
| Reviews of Indonesian beaches | [ID-CoastSent](https://github.com/sandykurniawan/ID-CoastSent-Dataset), labels CC BY 4.0 | 2013 to 2025 |
| Airport reviews | Google Maps, via [Dataset-Airport-Reviews](https://github.com/calich88/Dataset-Airport-Reviews), MIT | August 2023 to August 2026 |

Map shapes come from Natural Earth through [world-atlas](https://github.com/topojson/world-atlas). Icons are [Phosphor](https://phosphoricons.com) (MIT) and the font is Manrope (OFL). Headings use Newsreader (OFL). Photos come from [Unsplash](https://unsplash.com/license) and [Wikimedia Commons](https://commons.wikimedia.org); each author and licence is listed in the Method section.

## Limits

- Page views and ratings describe interest, not how many people came. No comparable count of visitors per place was found.
- The daily rates are upper limits for US government staff, not backpacker prices. Flight prices are not included.
- Malaysia counts same-day visitors, and Brunei used another way of counting before the pandemic.
- Receipts for 2025 are missing for Viet Nam and Myanmar. Viet Nam's visitors by origin are the ASEAN total minus the other ten countries.
- The stories in Explore are short descriptions written for this project, not reports from a visit. 105 of the 330 entries have a sourced price for a foreign adult; the rest say there is none yet. Some sources are travel blogs, a few older than 2026, and dollar amounts use rounded exchange rates. Check the official site before you go.
- The sample day in City guide is put together from the entries of one city. It does not know opening hours or traffic, and distances are straight lines. Timor-Leste has no dishes yet.
- Domestic travel is counted differently in each country, and only Indonesia, Malaysia, Thailand, Viet Nam and the Philippines have a figure here. Nine places have a sourced resident ticket. It replaces the foreign price when the passport chosen in Access is from that country. No fares or timetables are included.
- Reviews cover Thailand, Indonesian beaches and nine airports in Thailand, Viet Nam and Malaysia, because no open review data was found for the rest. Only counts are stored: no review text and no reviewer names. The beach sample has the same number of reviews for each star, so it gives no average rating. Topics are found by keyword, so a few reviews land in the wrong one.
- Visa rules change. Check the embassy before you travel.

## Repo structure

```
index.html            the page
sw.js                 keeps photos and fonts on the device
assets/
  css/                styles
  js/                 the page code, the opening and the icons
  data/               data read by the page
  photos/<country>/   photos, one folder per country
  fonts/              Manrope and Newsreader
data/raw/             source data
analysis/             scripts that build the data, map and photos
tests/                check of the data
docs/                 changelog, data guide and the Indonesian README
```

What each data file holds is described in the [data guide](docs/DATA.md). Every change is listed in the [changelog](docs/CHANGELOG.md).

## Run it

```
python -m http.server 8000
```

Open http://localhost:8000.

To rebuild the data, photos and map:

```
pip install -r requirements.txt
python analysis/build.py
python analysis/photos.py
npm install --no-save world-atlas@2 topojson-client@3
node analysis/map.mjs
python analysis/reviews.py <folder with the three review repositories>
python tests/check_data.py
```

The last line of the check starts with `OK:`.
