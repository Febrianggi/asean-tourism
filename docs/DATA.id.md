# Panduan Data

[English](DATA.md) · [README](README.id.md)

Isi tiap berkas dan cara mengubahnya. Tautan dan periode sumbernya ada di [README](README.id.md#data).

## Data mentah (`data/raw/`)

| Berkas | Kolom | Isi | Sumber |
|---|---|---|---|
| `arrivals_total.csv` | satu baris per negara, satu kolom per tahun | Kunjungan 2012 sampai 2025 | ASEANstats |
| `arrivals_origin_2025.csv` | `origin`, `ASEAN`, satu kolom per tujuan | Kunjungan 2025 menurut negara asal | ASEANstats, Thailand Stats |
| `worldbank_2019.csv`, `worldbank_2025.csv` | `gdp_usd`, `service_exports_usd`, `travel_pct_service_exports` | PDB dan bagian perjalanan dalam ekspor jasa | World Bank |
| `origins.csv` | `name_en`, `name_id`, `lat`, `lon` | Nama negara dan titik utamanya untuk menghitung jarak | Disusun untuk proyek ini |
| `visa_requirements.csv` | `Passport`, `Destination`, `Requirement` | Aturan visa untuk tiap paspor | passport-index-data |
| `airports_scheduled.csv` | `name`, `latitude_deg`, `longitude_deg`, `iata_code` | Bandara dengan penerbangan terjadwal | OurAirports |
| `per_diem_dec2026.csv` | `post`, `season`, `lodging`, `meals` | Tarif hotel dan makan dalam dolar AS per hari | US Department of State |
| `price_levels_icp2021.csv` | `food`, `restaurants_hotels`, `transport_services`, `recreation_culture` | Tingkat harga dibanding rata-rata dunia | World Bank ICP |
| `wikipedia_views.csv` | `theme`, `name`, `article`, `views` | Pembacaan halaman Desember 2025 sampai November 2026 | Wikimedia Pageviews |
| `travel_reviews_uci484.csv` | satu baris per pengulas, sepuluh kategori | Rata-rata nilai dari 0 sampai 4 | UCI Travel Reviews |
| `guide.csv` | `name`, `theme`, `hub`, `low`, `high`, `cur`, `src`, `id`, `en`, `day` | 330 pilihan panduan: jenis, kota, harga untuk orang dewasa asing, cerita dua bahasa. `day` berisi 1 kalau perlu sehari penuh | Ditulis untuk proyek ini |
| `guide_sources.csv` | `key`, `site`, `url` | Halaman asal tiap harga dan angka dalam negeri, dicocokkan lewat `src` | Tertulis di berkasnya |
| `guide_rates.csv` | `cur`, `per_usd` | Kurs yang dibulatkan | Dibulatkan manual |
| `hubs.csv` | `hub`, `lat`, `lon`, `land`, `post` | 81 kota dan daerah. Dua tempat dengan `land` yang sama bisa dicapai tanpa menyeberang laut. `post` menghubungkan ke tarif harian | GeoNames |
| `local_prices.csv` | `name`, `low`, `high`, `cur`, `src` | Tiket untuk warga | guide_sources.csv |
| `domestic_trips.csv`, `domestic_top.csv` | `year`, `trips`; `area_en`, `millions` | Perjalanan di dalam negeri dan daerah paling ramai | guide_sources.csv |

## Data untuk halaman (`assets/data/`)

Berkas ini dibaca browser. Yang dibuat skrip jangan diubah langsung; ubah data mentahnya lalu jalankan lagi skripnya.

| Berkas | Dibuat oleh | Isi |
|---|---|---|
| `data.js` | `analysis/build.py` | Indikator negara, model, dan aturan visa |
| `guide.js` | `analysis/build.py` | Pilihan panduan, kota, harga, dan angka dalam negeri |
| `reviews.js` | `analysis/reviews.py` | Jumlah bintang dan topik, tanpa teks ulasan |
| `map.js` | `analysis/map.mjs` | Bentuk peta |
| `credits.js` | `analysis/photos.py` | Fotografer dan lisensi tiap foto Wikimedia Commons |
| `photos.js` | manual | Foto utama tiap negara dan tema |
| `pics.js` | manual | Foto tiap pilihan panduan |

## Foto (`assets/photos/`)

Satu folder per negara: `brunei`, `cambodia`, `indonesia`, `laos`, `malaysia`, `myanmar`, `philippines`, `singapore`, `thailand`, `timor-leste`, dan `vietnam`. `themes` berisi lima foto yang mewakili jenis tempat.

| Nama | Dipakai untuk | Ukuran |
|---|---|---|
| `cover.webp` | Banner di layar lebar | 1440 × 900 |
| `cover-m.webp` | Banner di HP | 800 × 1000 |
| `cover-s.webp` | Kartu negara | 320 × 400 |
| `borobudur.webp` | Jendela rincian | paling besar 800 × 600 |
| `borobudur-s.webp` | Kartu | 360 × 270 |

Untuk mengganti foto:

1. Ubah `file`-nya di `assets/data/pics.js` ke nama berkas lain dari Wikimedia Commons.
2. Hapus dua berkas `.webp` lamanya.
3. Jalankan `python analysis/photos.py`. Foto tanpa lisensi bebas dilewati dan namanya dicetak.
