# Changelog

[Bahasa Indonesia](CHANGELOG.id.md) · [README](../README.md)

Every change to the site, newest first.

**Status:** `A` added · `M` changed · `D` deleted · `R` renamed or moved

## Contents

- [2027-01-02: Hide the grey scrollbar](#2027-01-02-hide-the-grey-scrollbar)
- [`65d1322` (2027-01-01): Escape skips the opening](#65d1322-2027-01-01-escape-skips-the-opening)
- [`d9d2a27` (2027-01-01): Files sorted into folders, changelog added](#d9d2a27-2027-01-01-files-sorted-into-folders-changelog-added)
- [`5f4884f` (2027-01-01): Loading bit by bit and dusk colours](#5f4884f-2027-01-01-loading-bit-by-bit-and-dusk-colours)
- [`42a3df3` (2027-01-01): Moving card rows and inset select arrows](#42a3df3-2027-01-01-moving-card-rows-and-inset-select-arrows)
- [`8bd70d6` (2027-01-01): Domestic travel](#8bd70d6-2027-01-01-domestic-travel)
- [`cdfd8a7` (2027-01-01): City guide](#cdfd8a7-2027-01-01-city-guide)
- [`7060238` (2027-01-01): Paper plane opening](#7060238-2027-01-01-paper-plane-opening)
- [`7d22777` (2027-01-01): More dishes, entertainment, parks and photo spots](#7d22777-2027-01-01-more-dishes-entertainment-parks-and-photo-spots)
- [`b5dcad0` (2027-01-01): 42 popular cities](#b5dcad0-2027-01-01-42-popular-cities)
- [`253d188` (2027-01-01): Visitor reviews](#253d188-2027-01-01-visitor-reviews)
- [`c4bb107` (2027-01-01): Explore places and food](#c4bb107-2027-01-01-explore-places-and-food)
- [`1280c85` (2027-01-01): Photos of places and dishes](#1280c85-2027-01-01-photos-of-places-and-dishes)
- [`077671c` (2027-01-01): Turning country cards and a new palette](#077671c-2027-01-01-turning-country-cards-and-a-new-palette)
- [`aed93e1` (2027-01-01): First version](#aed93e1-2027-01-01-first-version)

## 2027-01-02: Hide the grey scrollbar

The grey scrollbar at the right edge of the page is gone. Pages still scroll with the mouse wheel, touch and the keyboard.

### What changed

- **Page and panels (`assets/css/style.css`):** the scrollbar of the page and of every panel that scrolls up and down is hidden.
- **Wide tables (`assets/css/style.css`):** areas that scroll sideways keep a thin bar without arrows, so a mouse user can see that there is more.

### Changed files (3)

- `M` `assets/css/style.css` — hides the scrollbars
- `M` `docs/CHANGELOG.id.md` — this entry, and the hashes of the previous ones
- `M` `docs/CHANGELOG.md` — this entry, and the hashes of the previous ones

## `65d1322` (2027-01-01): Escape skips the opening

The Escape key now skips the paper plane from the very first moment, also while the page is still loading.

### Changed files (4)

- `M` `index.html` — listens for Escape before the scripts arrive
- `M` `assets/js/intro.js` — does not start after it was skipped
- `M` `docs/CHANGELOG.md` — this entry
- `M` `docs/CHANGELOG.id.md` — same entry in Indonesian

## `d9d2a27` (2027-01-01): Files sorted into folders, changelog added

Files of one kind now share a folder, photos are sorted by country, and the documentation has its own place.

### What changed

- **Photos per country (`assets/photos/`):** One folder per country, such as `assets/photos/indonesia/`, and `themes/` for photos that stand for a theme. The cover of a country is called `cover`.
- **Page files (`assets/`):** Split into `css`, `js` and `data`.
- **Documentation (`docs/`):** Changelog and data guide in two languages, next to the Indonesian README.

<details><summary>Changed files (709)</summary>

- `A` `docs/CHANGELOG.md` — this changelog in English
- `A` `docs/CHANGELOG.id.md` — this changelog in Indonesian
- `A` `docs/DATA.md` — what each data file holds and where it comes from
- `A` `docs/DATA.id.md` — same guide in Indonesian
- `M` `README.md` — repo structure and links to the documentation
- `R` `README.id.md` -> `docs/README.id.md` — moved, same additions
- `M` `analysis/build.py` — new paths
- `M` `analysis/map.mjs` — new path
- `M` `analysis/photos.py` — saves per country and moves older files there
- `M` `analysis/reviews.py` — new path
- `R` `assets/app.js` -> `assets/js/app.js` — moved, new photo and data paths
- `R` `assets/icons.js` -> `assets/js/icons.js` — moved
- `R` `assets/intro.js` -> `assets/js/intro.js` — moved
- `R` `assets/style.css` -> `assets/css/style.css` — moved, new font path
- `R` `assets/credits.js` -> `assets/data/credits.js` — moved, names include the country
- `R` `assets/data.js` -> `assets/data/data.js` — moved
- `R` `assets/guide.js` -> `assets/data/guide.js` — moved
- `R` `assets/map.js` -> `assets/data/map.js` — moved
- `R` `assets/photos.js` -> `assets/data/photos.js` — moved, folder of each cover
- `R` `assets/pics.js` -> `assets/data/pics.js` — moved, names include the country
- `R` `assets/reviews.js` -> `assets/data/reviews.js` — moved
- `R` `assets/photos/` (686 files) — moved into the folder of their country
- `M` `index.html` — new paths
- `M` `tests/check_data.py` — new paths, each photo must sit in its own country

</details>

## `5f4884f` (2027-01-01): Loading bit by bit and dusk colours

Opening the site used to download almost everything at once. Now each part loads when it is opened or comes into view. The dark theme takes its colours from the Cambodia and Myanmar photos.

### What changed

- **Photos (`assets/app.js`):** A coloured tile holds the place until the photo comes into view. Photos are WebP, in a small version for cards and a larger one for details.
- **Data (`assets/app.js`):** Each tab fetches its own data the first time it is opened, and offers another try when that fails.
- **Second visit (`sw.js`):** Photos and fonts come from the device on the published site.
- **Dark theme (`assets/style.css`):** Plum and orange instead of grey.
- **Daily rate (`assets/app.js`):** City guide called it a UN rate. It is the rate of the US government.

<details><summary>Changed files (1053)</summary>

- `A` `assets/photos/*.webp` (686 files) — smaller versions of every photo
- `A` `sw.js` — keeps photos and fonts on the device
- `D` `assets/photos/*.jpg` (355 files) — replaced by WebP
- `M` `README.md` — how loading works
- `M` `README.id.md` — same change in Indonesian
- `M` `analysis/build.py` — adds the counts the landing page shows
- `M` `analysis/photos.py` — converts photos to WebP and removes unused ones
- `M` `assets/app.js` — loading per tab and per photo
- `M` `assets/data.js` — rebuilt with the counts
- `M` `assets/intro.js` — waits at most 1.2 seconds for the font
- `M` `assets/style.css` — dusk colours, photo tiles, long credits wrap on phones
- `M` `index.html` — loads only what the landing page needs
- `M` `requirements.txt` — Pillow for the photos
- `M` `tests/check_data.py` — checks the WebP files and their size

</details>

## `42a3df3` (2027-01-01): Moving card rows and inset select arrows

Rows of cards now move by themselves, so the horizontal scrollbar under them is gone. The arrow of every dropdown sits further from the edge.

### What changed

- **Moving rows (`assets/app.js`):** Country cards, destinations, visa cards and passport cards drift to the left and start over. They stop while someone points at, touches or tabs into them.
- **Pause button (`assets/app.js`):** A button next to the theme button stops all rows. They never move when the system asks for reduced motion.
- **Dropdowns (`assets/style.css`):** Every dropdown has its own arrow, 18 px from the edge.

### Changed files (4)

- `M` `README.md` — explains the moving rows
- `M` `README.id.md` — same change in Indonesian
- `M` `assets/app.js` — moving rows, dragging, pause button
- `M` `assets/style.css` — rows without a scrollbar, dropdown arrow

## `8bd70d6` (2027-01-01): Domestic travel

A new tab helps people who travel in their own country: where to go from their city, what a resident pays, and how many people do the same.

### What changed

- **Domestic tab (`assets/app.js`):** Destinations are sorted by distance from a starting city and marked as reachable by land or across the sea.
- **Resident tickets (`data/raw/local_prices.csv`):** Nine places show the resident price next to the foreign price. The price follows the passport chosen in Access.
- **Domestic trips (`data/raw/domestic_trips.csv`):** Figures for five countries, and the busiest areas for Indonesia and Malaysia.

<details><summary>Changed files (12)</summary>

- `A` `data/raw/domestic_top.csv` — busiest areas in Indonesia and Malaysia
- `A` `data/raw/domestic_trips.csv` — domestic trips in five countries
- `A` `data/raw/local_prices.csv` — nine resident tickets
- `M` `README.md` — new tab, sources and limits
- `M` `README.id.md` — same change in Indonesian
- `M` `analysis/build.py` — adds resident prices and domestic trips to the guide
- `M` `assets/app.js` — Domestic tab, resident price in details
- `M` `assets/guide.js` — rebuilt
- `M` `assets/icons.js` — train and boat icons
- `M` `assets/style.css` — ticket table and distance cards
- `M` `data/raw/guide_sources.csv` — thirteen new sources
- `M` `tests/check_data.py` — a resident ticket may not cost more than a foreign one

</details>

## `cdfd8a7` (2027-01-01): City guide

A new tab answers "I am going to Bali, what can I do there?" for 81 cities and areas.

### What changed

- **Five groups (`assets/app.js`):** Food, places to see, entertainment, theme parks and photo spots. An empty group points to the nearest entry.
- **Sample day (`assets/app.js`):** Morning, lunch, afternoon and evening with an estimated cost, which can be saved to the trip list at once.
- **Cities (`data/raw/hubs.csv`):** Each city has coordinates, so distances can be shown.

<details><summary>Changed files (10)</summary>

- `A` `data/raw/hubs.csv` — 81 cities and areas with coordinates
- `M` `README.md` — new tab, source and limits
- `M` `README.id.md` — same change in Indonesian
- `M` `analysis/build.py` — links every guide entry to its city
- `M` `assets/app.js` — City guide tab, link from the details window
- `M` `assets/guide.js` — rebuilt
- `M` `assets/icons.js` — signpost icon
- `M` `assets/style.css` — city photo, sample day, groups
- `M` `data/raw/guide.csv` — city and full-day columns
- `M` `tests/check_data.py` — each entry must belong to a city of its own country

</details>

## `7060238` (2027-01-01): Paper plane opening

The site opens with a sheet of paper that folds into a plane, flies past the name and lands in the logo.

### What changed

- **Animation (`assets/intro.js`):** Drawn in code without image files, about 3.6 seconds, once per session. Clicking the logo plays it again.
- **Reduced motion (`index.html`):** The opening is left out when the system asks for less motion.

### Changed files (3)

- `A` `assets/intro.js` — the folding and the flight
- `M` `assets/style.css` — full-screen layer and the name
- `M` `index.html` — layer, skip button and start condition

## `7d22777` (2027-01-01): More dishes, entertainment, parks and photo spots

The guide grew from 166 to 330 entries, and every entry has a photo.

### What changed

- **Three new types (`assets/app.js`):** Icons and photo spots, entertainment, and theme parks join the filters in Explore.
- **Prices (`data/raw/guide_sources.csv`):** 105 entries now have a sourced price.
- **Photos (`assets/pics.js`):** Fourteen missing or unclear photos were replaced.

<details><summary>Changed files (188)</summary>

- `A` `assets/photos/` (178 files) — photos of the new entries and the replacements
- `M` `README.md` — new counts
- `M` `README.id.md` — same change in Indonesian
- `M` `assets/app.js` — three new filters
- `M` `assets/credits.js` — photographers and licences of the new photos
- `M` `assets/guide.js` — rebuilt with 330 entries
- `M` `assets/icons.js` — camera, mask and balloon icons
- `M` `assets/pics.js` — photo of each new entry
- `M` `data/raw/guide.csv` — 164 new entries
- `M` `data/raw/guide_sources.csv` — twelve new price sources
- `M` `tests/check_data.py` — accepts the new types and lists entries without a photo

</details>

## `b5dcad0` (2027-01-01): 42 popular cities

Cities that many people visit were missing, such as Bandung, Da Nang and Chiang Rai.

### What changed

- **Cities (`data/raw/guide.csv`):** 42 cities with a short story and a photo.
- **Page views (`data/raw/wikipedia_views.csv`):** 30 of them have Wikipedia page views and appear in Places.

<details><summary>Changed files (51)</summary>

- `A` `assets/photos/` (42 files) — one photo per city
- `M` `README.md` — new counts
- `M` `README.id.md` — same change in Indonesian
- `M` `assets/app.js` — text in Places
- `M` `assets/credits.js` — photographers and licences
- `M` `assets/data.js` — rebuilt with the new page views
- `M` `assets/guide.js` — rebuilt with 166 entries
- `M` `assets/pics.js` — photo of each city
- `M` `data/raw/guide.csv` — 42 cities
- `M` `data/raw/wikipedia_views.csv` — page views of 30 cities

</details>

## `253d188` (2027-01-01): Visitor reviews

A new tab summarises what visitors say, from open review datasets.

### What changed

- **Reviews tab (`assets/app.js`):** 124 Thai attractions, praise and complaints at Indonesian beaches, and nine airports. Every guide entry links to its live reviews.
- **Counts only (`analysis/reviews.py`):** No review text and no reviewer name is stored.

<details><summary>Changed files (9)</summary>

- `A` `analysis/reviews.py` — counts stars, company and topics
- `A` `assets/reviews.js` — the counts
- `M` `README.md` — new tab, sources and limits
- `M` `README.id.md` — same change in Indonesian
- `M` `assets/app.js` — Reviews tab
- `M` `assets/style.css` — star bars
- `M` `index.html` — loads the review data
- `M` `requirements.txt` — pyarrow for reading the source files
- `M` `tests/check_data.py` — checks the review counts

</details>

## `c4bb107` (2027-01-01): Explore places and food

A new tab helps people discover places and dishes, with a story and an estimated cost.

### What changed

- **Explore (`assets/app.js`):** 124 entries with filters, a shuffle that shows unseen ones first, and a trip list with a total.
- **Prices (`data/raw/guide.csv`):** 64 entries have a sourced price. The others say there is none yet.

<details><summary>Changed files (37)</summary>

- `A` `assets/guide.js` — the guide for the page
- `A` `assets/photos/` (23 files) — photos of new entries
- `A` `data/raw/guide.csv` — 124 places and dishes
- `A` `data/raw/guide_rates.csv` — rounded exchange rates
- `A` `data/raw/guide_sources.csv` — where each price comes from
- `M` `README.md` — new tab, sources and limits
- `M` `README.id.md` — same change in Indonesian
- `M` `analysis/build.py` — builds the guide
- `M` `assets/app.js` — Explore tab, details window, trip list
- `M` `assets/credits.js` — photographers and licences
- `M` `assets/icons.js` — icons for Explore
- `M` `assets/pics.js` — photo of each entry
- `M` `assets/style.css` — cards and details window
- `M` `index.html` — loads the guide
- `M` `tests/check_data.py` — checks text, prices and sources

</details>

## `1280c85` (2027-01-01): Photos of places and dishes

Places now shows a photo card for each place and dish, with the photographer credited.

### What changed

- **Photo cards (`assets/app.js`):** A place without a fitting photo shows an icon.
- **Credits (`analysis/photos.py`):** Photos from Wikimedia Commons are kept only when their licence allows reuse.

<details><summary>Changed files (89)</summary>

- `A` `assets/credits.js` — photographers and licences
- `A` `assets/photos/` (80 files) — photos of places and dishes
- `A` `assets/pics.js` — which photo belongs to which place
- `M` `README.md` — photo sources
- `M` `README.id.md` — same change in Indonesian
- `M` `analysis/photos.py` — downloads from Wikimedia Commons and checks the licence
- `M` `assets/app.js` — photo cards, credits in Method
- `M` `assets/style.css` — photo cards
- `M` `index.html` — loads photo list and credits
- `M` `tests/check_data.py` — checks that every listed photo exists

</details>

## `077671c` (2027-01-01): Turning country cards and a new palette

The country cards on the landing page turn clockwise, and the dashboard takes its colours from the Viet Nam photo.

### What changed

- **Cards (`assets/app.js`):** The card at the top sets the background photo. Cards can be dragged, paused and used with the keyboard.
- **Colours (`assets/style.css`):** Pink and blue in the light theme, photo banners on every tab.

### Changed files (4)

- `M` `assets/app.js` — turning cards and banners
- `M` `assets/icons.js` — pause and play icons
- `M` `assets/style.css` — palette, cards, banners
- `M` `index.html` — landing page sections

## `aed93e1` (2027-01-01): First version

Landing page and dashboard that compare tourism in the 11 ASEAN countries, with the raw data and the analysis behind it.

### What changed

- **Dashboard (`assets/app.js`):** Overview, benefits, access, cost, places, interests, country finder and method, in English and Indonesian, light and dark.
- **Analysis (`analysis/build.py`):** Country indicators, a gravity model with re-tests, and a ranking tested with 1,000 random weightings.
- **Check (`tests/check_data.py`):** The eleven countries must add up to the ASEAN total in every year.

<details><summary>Changed files (64)</summary>

- `A` `.gitignore` — leaves out caches
- `A` `README.md` — description in English
- `A` `README.id.md` — description in Indonesian
- `A` `analysis/build.py` — turns the raw data into the page data
- `A` `analysis/map.mjs` — makes the map shapes
- `A` `analysis/photos.py` — downloads the photos
- `A` `assets/app.js` — the page
- `A` `assets/data.js` — results for the page
- `A` `assets/fonts/` (6 files) — Manrope and Newsreader with their licences
- `A` `assets/icons.js` — Phosphor icons
- `A` `assets/map.js` — map shapes
- `A` `assets/photos.js` — country and theme photos
- `A` `assets/photos/` (32 files) — the photo files
- `A` `assets/style.css` — look of the page
- `A` `data/raw/` (11 files) — visits, receipts, visas, prices, airports, ratings and page views
- `A` `index.html` — page structure
- `A` `requirements.txt` — Python packages
- `A` `tests/check_data.py` — data check

</details>
