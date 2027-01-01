# Perbandingan Pariwisata 11 Negara ASEAN: Manfaat, Visa, Biaya, dan Minat

[English](../README.md) · [Changelog](CHANGELOG.id.md) · [Panduan data](DATA.id.md)

Landing page dan dashboard yang membandingkan manfaat pariwisata bagi tiap negara ASEAN, siapa yang bisa masuk tanpa visa, biaya per hari, tempat yang dicari orang, dan negara yang cocok untuk seorang wisatawan.

**Halaman:** https://febrianggi.github.io/asean-tourism/

## Temuan utama

- **Kunjungan masih di bawah 2019 setelah cara hitungnya disamakan.** ASEAN menerima 147,0 juta kunjungan pada 2025. Tanpa Malaysia, yang mengubah cara hitungnya, jumlahnya 86% dari 2019.
- **Penerima uang terbesar bukan negara yang paling bergantung.** Thailand menerima US$44,8 miliar dari wisatawan asing pada 2025. Bagi Laos, uang itu setara 8,1% PDB, tertinggi di ASEAN.
- **Paspor Indonesia bebas visa ke sepuluh negara ASEAN lainnya**, selama 14 sampai 30 hari.
- **Pasangan negara yang bebas visa punya sekitar 84% lebih banyak kunjungan** setelah jarak dan perbatasan diperhitungkan (rentang 95%: 10% sampai 206%). Hasilnya tidak jelas secara statistik jika hanya wisatawan dari luar ASEAN yang dihitung. Ini keterkaitan, bukan bukti sebab akibat.
- **Yang dicari dan yang dinilai tinggi berbeda.** Kota, pantai, dan kuliner paling banyak dicari, sedangkan pengulas memberi nilai tertinggi untuk taman dan pantai, dan terendah untuk restoran.

## Cara membaca dashboard

| Bagian | Isi |
|---|---|
| Ringkasan | Peta menurut lima ukuran, rincian negara, kunjungan per tahun |
| Jelajah | 330 tempat, makanan, hiburan, taman bermain, dan spot foto dengan cerita singkat, perkiraan biaya kalau ada sumbernya, filter, tombol acak yang mendahulukan pilihan yang belum dilihat, dan daftar rencana dengan totalnya |
| Saran kota | Untuk 81 kota dan daerah: kuliner, destinasi, hiburan, taman bermain, spot foto, dan contoh satu hari dengan biayanya. Kelompok yang kosong menunjukkan pilihan terdekat |
| Dalam negeri | Untuk jalan-jalan di negeri sendiri: tujuan menurut jarak dari kota asal, lewat darat atau menyeberang laut, tiket warga di samping tiket turis asing, dan jumlah perjalanan dalam negeri di lima negara |
| Ulasan | Sebaran bintang dan siapa yang datang untuk 124 atraksi Thailand, yang dipuji dan dikeluhkan di pantai Indonesia, nilai sembilan bandara, dan tautan ke ulasan asli tiap pilihan di Jelajah |
| Manfaat | Setara PDB, Uang masuk 2025, Belanja per kunjungan, Dibanding 2019, dan asal pengunjung |
| Akses | Aturan visa dan jarak untuk paspor yang dipilih, keterbukaan bagi 198 paspor, bandara |
| Biaya | Perkiraan biaya menurut kota, lama, dan tingkat belanja, serta harga dibanding rata-rata dunia |
| Tempat | Tempat dan makanan diurutkan dari pembacaan Wikipedia, menurut jenis dan negara |
| Minat | Pembacaan halaman per jenis di samping nilai TripAdvisor |
| Cari negara | Urutan dari paspor, minat, dan bobotmu, diuji dengan 1.000 bobot acak |
| Metode | Hasil model, cara penilaian, sumber, dan batasan |

Baris kartu bergerak sendiri. Kartunya berhenti saat ditunjuk, disentuh, atau dipilih dengan Tab, tombol jeda di sebelah tombol tema menghentikannya seterusnya, dan kartunya diam kalau perangkat meminta gerakan dikurangi.

## Dimuat bertahap

Tidak ada yang dimuat sebelum dibutuhkan:

- **Data:** tiap tab mengambil datanya sendiri saat pertama dibuka.
- **Foto:** petak berwarna menahan tempatnya, lalu fotonya diambil saat petak itu terlihat. Kartu memakai versi kecil; versi besar dimuat saat sebuah tempat dibuka.
- **Kunjungan berikutnya:** foto dan font diambil dari perangkat (`sw.js`, hanya di situs yang sudah terbit).

## Metode

1. **Perbandingan negara.** Penerimaan adalah porsi perjalanan dalam ekspor jasa dikali ekspor jasa, lalu dibagi PDB dan jumlah kunjungan.
2. **Model gravitasi.** Regresi Poisson pada 375 pasang asal dan tujuan (41 asal, 10 tujuan) dengan efek tetap di kedua sisi dan galat baku yang dikelompokkan menurut asal. Diulang tanpa Malaysia, tanpa pasangan Kamboja dan Thailand, dan hanya dengan asal di luar ASEAN.
3. **Rekomendasi.** Biaya, visa, minat, dan jarak diskalakan ke 0 sampai 1 lalu dirata-rata dengan bobot yang kamu atur. Halaman ini kemudian mencoba 1.000 bobot acak dan melaporkan seberapa sering pilihan pertama tetap pertama.
4. **Kelompok wisatawan.** K-means pada data ulasan menghasilkan kelompok yang lemah (silhouette 0,22), jadi tidak dipakai.

## Data

| Data | Sumber | Periode |
|---|---|---|
| Kunjungan per tahun dan asal | [ASEANstats](https://data.aseanstats.org/visitors) | 2012 sampai 2025 |
| Asal pengunjung Thailand | Kementerian Pariwisata dan Olahraga, lewat [Thailand Stats](https://thailandstats.com/tourism/tourists-by-country) | 2025 |
| Penerimaan dan PDB | [World Bank WDI](https://data.worldbank.org/indicator/BX.GSR.TRVL.ZS), CC BY 4.0 | 2019, 2025 |
| Porsi PDB dan pekerjaan se-ASEAN | [ASEAN for Business Bulletin](https://asean.org/wp-content/uploads/2026/03/ASEAN-for-Business-Bulletin-Second-Edition-2026.pdf) | 2024 |
| Tingkat harga | [World Bank ICP](https://www.worldbank.org/en/programs/icp) | 2021 |
| Tarif hotel dan makan | Departemen Luar Negeri AS, lewat [allowancesapi.com](https://allowancesapi.com) | Desember 2026 |
| Aturan visa | [passport-index-data](https://github.com/imorte/passport-index-data), MIT | 23 Desember 2026 |
| Bandara | [OurAirports](https://ourairports.com/data/), domain publik | 2026 |
| Nilai pengulas | [UCI Travel Reviews](https://doi.org/10.24432/C56K6W), CC BY 4.0 | 2018 |
| Pembacaan halaman | [Wikimedia Pageviews](https://pageviews.wmcloud.org) | Desember 2025 sampai November 2026 |
| Harga tiket dan makanan | 69 halaman dan situs, daftarnya di `data/raw/guide_sources.csv` | Desember 2026 sampai Januari 2027 |
| Perjalanan dalam negeri dan tiket warga | Kantor statistik dan kementerian pariwisata, kebanyakan lewat berita, daftarnya di `data/raw/guide_sources.csv` | 2024 sampai 2026 |
| Koordinat kota | [GeoNames](https://www.geonames.org), CC BY 4.0, beberapa diisi manual | 2026 |
| Ulasan atraksi Thailand | TripAdvisor, lewat [S09Z](https://github.com/S09Z/IS_Project_Thailand_Tourism_Recommendation), MIT | Sampai Juli 2025 |
| Ulasan pantai Indonesia | [ID-CoastSent](https://github.com/sandykurniawan/ID-CoastSent-Dataset), label CC BY 4.0 | 2013 sampai 2025 |
| Ulasan bandara | Google Maps, lewat [Dataset-Airport-Reviews](https://github.com/calich88/Dataset-Airport-Reviews), MIT | Agustus 2023 sampai Agustus 2026 |

Bentuk peta berasal dari Natural Earth lewat [world-atlas](https://github.com/topojson/world-atlas). Ikon dari [Phosphor](https://phosphoricons.com) (MIT) dan font Manrope (OFL). Judul memakai Newsreader (OFL). Foto berasal dari [Unsplash](https://unsplash.com/license) dan [Wikimedia Commons](https://commons.wikimedia.org); tiap pembuat dan lisensinya dicantumkan di bagian Metode.

## Batasan

- Pembacaan halaman dan nilai ulasan menggambarkan minat, bukan jumlah orang yang datang. Jumlah pengunjung per tempat yang bisa dibandingkan tidak ditemukan.
- Tarif harian adalah batas atas untuk staf pemerintah AS, bukan harga backpacker. Harga tiket pesawat tidak termasuk.
- Malaysia menghitung pengunjung harian, dan Brunei memakai cara hitung lain sebelum pandemi.
- Penerimaan 2025 belum ada untuk Vietnam dan Myanmar. Pengunjung Vietnam per asal adalah total ASEAN dikurangi sepuluh negara lain.
- Cerita di Jelajah adalah deskripsi singkat yang ditulis untuk proyek ini, bukan laporan kunjungan. 105 dari 330 pilihan punya harga bersumber untuk orang dewasa asing; sisanya ditulis belum ada. Sebagian sumber adalah blog wisata, beberapa lebih lama dari 2026, dan nilai dolar memakai kurs yang dibulatkan. Cek situs resminya sebelum berangkat.
- Contoh satu hari di Saran kota disusun dari pilihan yang ada di satu kota. Jam buka dan kemacetan tidak diperhitungkan, dan jaraknya garis lurus. Timor-Leste belum punya makanan.
- Perjalanan dalam negeri dihitung berbeda di tiap negara, dan baru Indonesia, Malaysia, Thailand, Vietnam, dan Filipina yang angkanya ada di sini. Sembilan tempat punya tiket warga yang bersumber. Harga itu menggantikan harga turis asing kalau paspor yang dipilih di Akses berasal dari negara tersebut. Ongkos dan jadwal perjalanan tidak tersedia.
- Ulasan baru mencakup Thailand, pantai Indonesia, dan sembilan bandara di Thailand, Vietnam, dan Malaysia, karena data ulasan terbuka untuk negara lain belum ditemukan. Yang disimpan hanya jumlahnya: tanpa teks ulasan dan tanpa nama pengulas. Sampel pantai punya jumlah ulasan yang sama untuk tiap bintang, jadi tidak ada nilai rata-ratanya. Topik dicari dengan kata kunci, jadi sebagian kecil ulasan bisa salah kelompok.
- Aturan visa bisa berubah. Cek ke kedutaan sebelum berangkat.

## Struktur repo

```
index.html            halamannya
sw.js                 menyimpan foto dan font di perangkat
assets/
  css/                tampilan
  js/                 kode halaman, pembuka, dan ikon
  data/               data yang dibaca halaman
  photos/<negara>/    foto, satu folder per negara
  fonts/              Manrope dan Newsreader
data/raw/             data sumber
analysis/             skrip yang membuat data, peta, dan foto
tests/                pemeriksaan data
docs/                 changelog, panduan data, dan README bahasa Indonesia
```

Isi tiap berkas data dijelaskan di [panduan data](DATA.id.md). Semua perubahan dicatat di [changelog](CHANGELOG.id.md).

## Menjalankan

```
python -m http.server 8000
```

Buka http://localhost:8000.

Untuk membangun ulang data, foto, dan peta:

```
pip install -r requirements.txt
python analysis/build.py
python analysis/photos.py
npm install --no-save world-atlas@2 topojson-client@3
node analysis/map.mjs
python analysis/reviews.py <folder berisi tiga repositori ulasan>
python tests/check_data.py
```

Baris terakhir pemeriksaan diawali `OK:`.
