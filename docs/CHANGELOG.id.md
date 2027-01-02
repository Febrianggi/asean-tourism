# Changelog

[English](CHANGELOG.md) · [README](README.id.md)

Semua perubahan pada situs, yang terbaru di atas.

**Status:** `A` ditambah · `M` diubah · `D` dihapus · `R` dipindah atau ganti nama

## Daftar Isi

- [2027-01-02: Sembunyikan scrollbar abu-abu](#2027-01-02-sembunyikan-scrollbar-abu-abu)
- [`65d1322` (2027-01-01): Tombol Esc melewati pembuka](#65d1322-2027-01-01-tombol-esc-melewati-pembuka)
- [`d9d2a27` (2027-01-01): Berkas dirapikan ke folder, changelog ditambahkan](#d9d2a27-2027-01-01-berkas-dirapikan-ke-folder-changelog-ditambahkan)
- [`5f4884f` (2027-01-01): Dimuat bertahap dan warna senja](#5f4884f-2027-01-01-dimuat-bertahap-dan-warna-senja)
- [`42a3df3` (2027-01-01): Baris kartu bergerak dan panah dropdown masuk](#42a3df3-2027-01-01-baris-kartu-bergerak-dan-panah-dropdown-masuk)
- [`8bd70d6` (2027-01-01): Perjalanan dalam negeri](#8bd70d6-2027-01-01-perjalanan-dalam-negeri)
- [`cdfd8a7` (2027-01-01): Saran kota](#cdfd8a7-2027-01-01-saran-kota)
- [`7060238` (2027-01-01): Pembuka pesawat kertas](#7060238-2027-01-01-pembuka-pesawat-kertas)
- [`7d22777` (2027-01-01): Tambahan makanan, hiburan, taman bermain, dan spot foto](#7d22777-2027-01-01-tambahan-makanan-hiburan-taman-bermain-dan-spot-foto)
- [`b5dcad0` (2027-01-01): 42 kota yang sering dikunjungi](#b5dcad0-2027-01-01-42-kota-yang-sering-dikunjungi)
- [`253d188` (2027-01-01): Ulasan pengunjung](#253d188-2027-01-01-ulasan-pengunjung)
- [`c4bb107` (2027-01-01): Jelajah tempat dan makanan](#c4bb107-2027-01-01-jelajah-tempat-dan-makanan)
- [`1280c85` (2027-01-01): Foto tempat dan makanan](#1280c85-2027-01-01-foto-tempat-dan-makanan)
- [`077671c` (2027-01-01): Kartu negara berputar dan warna baru](#077671c-2027-01-01-kartu-negara-berputar-dan-warna-baru)
- [`aed93e1` (2027-01-01): Versi pertama](#aed93e1-2027-01-01-versi-pertama)

## 2027-01-02: Sembunyikan scrollbar abu-abu

Scrollbar abu-abu di tepi kanan halaman sudah tidak tampil. Halaman tetap bisa digulir dengan roda mouse, sentuhan, dan keyboard.

### Ringkasan perubahan

- **Halaman dan panel (`assets/css/style.css`):** scrollbar halaman dan semua panel yang bergulir naik turun disembunyikan.
- **Tabel lebar (`assets/css/style.css`):** bagian yang bergulir ke samping tetap punya garis tipis tanpa panah, supaya pengguna mouse tahu masih ada isi lain.

### Berkas berubah (3)

- `M` `assets/css/style.css` — menyembunyikan scrollbar
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri-entri sebelumnya
- `M` `docs/CHANGELOG.md` — entri ini, dan hash entri-entri sebelumnya

## `65d1322` (2027-01-01): Tombol Esc melewati pembuka

Tombol Esc sekarang melewati pesawat kertas sejak awal, juga saat halaman masih dimuat.

### Berkas berubah (4)

- `M` `index.html` — menunggu Esc sebelum skrip lain datang
- `M` `assets/js/intro.js` — tidak mulai kalau sudah dilewati
- `M` `docs/CHANGELOG.md` — catatan ini
- `M` `docs/CHANGELOG.id.md` — catatan yang sama dalam bahasa Indonesia

## `d9d2a27` (2027-01-01): Berkas dirapikan ke folder, changelog ditambahkan

Berkas sejenis sekarang satu folder, foto dikelompokkan per negara, dan dokumentasi punya tempat sendiri.

### Ringkasan perubahan

- **Foto per negara (`assets/photos/`):** Satu folder per negara, misalnya `assets/photos/indonesia/`, dan `themes/` untuk foto tema. Foto utama negara bernama `cover`.
- **Berkas halaman (`assets/`):** Dipisah menjadi `css`, `js`, dan `data`.
- **Dokumentasi (`docs/`):** Changelog dan panduan data dalam dua bahasa, bersama README bahasa Indonesia.

<details><summary>Berkas berubah (709)</summary>

- `A` `docs/CHANGELOG.md` — changelog ini dalam bahasa Inggris
- `A` `docs/CHANGELOG.id.md` — changelog ini dalam bahasa Indonesia
- `A` `docs/DATA.md` — isi dan asal tiap berkas data
- `A` `docs/DATA.id.md` — panduan yang sama dalam bahasa Indonesia
- `M` `README.md` — struktur repo dan tautan ke dokumentasi
- `R` `README.id.md` -> `docs/README.id.md` — dipindah, tambahannya sama
- `M` `analysis/build.py` — path baru
- `M` `analysis/map.mjs` — path baru
- `M` `analysis/photos.py` — menyimpan per negara dan memindahkan berkas lama ke sana
- `M` `analysis/reviews.py` — path baru
- `R` `assets/app.js` -> `assets/js/app.js` — dipindah, path foto dan data baru
- `R` `assets/icons.js` -> `assets/js/icons.js` — dipindah
- `R` `assets/intro.js` -> `assets/js/intro.js` — dipindah
- `R` `assets/style.css` -> `assets/css/style.css` — dipindah, path font baru
- `R` `assets/credits.js` -> `assets/data/credits.js` — dipindah, namanya memuat negara
- `R` `assets/data.js` -> `assets/data/data.js` — dipindah
- `R` `assets/guide.js` -> `assets/data/guide.js` — dipindah
- `R` `assets/map.js` -> `assets/data/map.js` — dipindah
- `R` `assets/photos.js` -> `assets/data/photos.js` — dipindah, folder tiap foto utama
- `R` `assets/pics.js` -> `assets/data/pics.js` — dipindah, namanya memuat negara
- `R` `assets/reviews.js` -> `assets/data/reviews.js` — dipindah
- `R` `assets/photos/` (686 berkas) — dipindah ke folder negaranya
- `M` `index.html` — path baru
- `M` `tests/check_data.py` — path baru, tiap foto harus di folder negaranya

</details>

## `5f4884f` (2027-01-01): Dimuat bertahap dan warna senja

Membuka situs tadinya mengunduh hampir semuanya sekaligus. Sekarang tiap bagian dimuat saat dibuka atau terlihat. Tema gelap mengambil warna dari foto Kamboja dan Myanmar.

### Ringkasan perubahan

- **Foto (`assets/app.js`):** Petak berwarna menahan tempatnya sampai fotonya terlihat. Foto disimpan sebagai WebP, versi kecil untuk kartu dan versi besar untuk rincian.
- **Data (`assets/app.js`):** Tiap tab mengambil datanya sendiri saat pertama dibuka, dan bisa dicoba lagi kalau gagal.
- **Kunjungan berikutnya (`sw.js`):** Foto dan font diambil dari perangkat di situs yang sudah terbit.
- **Tema gelap (`assets/style.css`):** Ungu dan jingga, bukan abu-abu lagi.
- **Tarif harian (`assets/app.js`):** Saran kota menyebutnya tarif PBB. Yang benar tarif pemerintah AS.

<details><summary>Berkas berubah (1053)</summary>

- `A` `assets/photos/*.webp` (686 berkas) — versi kecil dari semua foto
- `A` `sw.js` — menyimpan foto dan font di perangkat
- `D` `assets/photos/*.jpg` (355 berkas) — diganti WebP
- `M` `README.md` — cara pemuatannya
- `M` `README.id.md` — perubahan yang sama dalam bahasa Indonesia
- `M` `analysis/build.py` — menambah jumlah yang tampil di landing page
- `M` `analysis/photos.py` — mengubah foto ke WebP dan menghapus yang tidak dipakai
- `M` `assets/app.js` — pemuatan per tab dan per foto
- `M` `assets/data.js` — dibuat ulang dengan jumlah tadi
- `M` `assets/intro.js` — menunggu font paling lama 1,2 detik
- `M` `assets/style.css` — warna senja, petak foto, kredit panjang turun baris di HP
- `M` `index.html` — hanya memuat yang dibutuhkan landing page
- `M` `requirements.txt` — Pillow untuk foto
- `M` `tests/check_data.py` — memeriksa berkas WebP dan ukurannya

</details>

## `42a3df3` (2027-01-01): Baris kartu bergerak dan panah dropdown masuk

Baris kartu sekarang bergerak sendiri, jadi slider di bawahnya hilang. Panah semua dropdown tidak lagi menempel di tepi.

### Ringkasan perubahan

- **Baris bergerak (`assets/app.js`):** Kartu negara, tujuan, visa, dan paspor bergeser ke kiri lalu mengulang. Kartunya berhenti saat ditunjuk, disentuh, atau dipilih dengan Tab.
- **Tombol jeda (`assets/app.js`):** Tombol di sebelah tombol tema menghentikan semua baris. Kartunya diam kalau perangkat meminta gerakan dikurangi.
- **Dropdown (`assets/style.css`):** Semua dropdown memakai panah sendiri, 18 px dari tepi.

### Berkas berubah (4)

- `M` `README.md` — menjelaskan baris yang bergerak
- `M` `README.id.md` — perubahan yang sama dalam bahasa Indonesia
- `M` `assets/app.js` — baris bergerak, geser dengan mouse, tombol jeda
- `M` `assets/style.css` — baris tanpa slider, panah dropdown

## `8bd70d6` (2027-01-01): Perjalanan dalam negeri

Tab baru untuk orang yang jalan-jalan di negerinya sendiri: bisa ke mana dari kotanya, berapa tiket untuk warga, dan seberapa banyak orang yang melakukannya.

### Ringkasan perubahan

- **Tab Dalam negeri (`assets/app.js`):** Tujuan diurutkan menurut jarak dari kota asal dan diberi tanda lewat darat atau menyeberang laut.
- **Tiket warga (`data/raw/local_prices.csv`):** Sembilan tempat menampilkan harga warga di samping harga turis asing. Harganya mengikuti paspor yang dipilih di Akses.
- **Perjalanan dalam negeri (`data/raw/domestic_trips.csv`):** Angka untuk lima negara, serta daerah paling ramai di Indonesia dan Malaysia.

<details><summary>Berkas berubah (12)</summary>

- `A` `data/raw/domestic_top.csv` — daerah paling ramai di Indonesia dan Malaysia
- `A` `data/raw/domestic_trips.csv` — perjalanan dalam negeri di lima negara
- `A` `data/raw/local_prices.csv` — sembilan tiket untuk warga
- `M` `README.md` — tab, sumber, dan batasan baru
- `M` `README.id.md` — perubahan yang sama dalam bahasa Indonesia
- `M` `analysis/build.py` — memasukkan harga warga dan perjalanan dalam negeri ke panduan
- `M` `assets/app.js` — tab Dalam negeri, harga warga di rincian
- `M` `assets/guide.js` — dibuat ulang
- `M` `assets/icons.js` — ikon kereta dan kapal
- `M` `assets/style.css` — tabel tiket dan kartu jarak
- `M` `data/raw/guide_sources.csv` — tiga belas sumber baru
- `M` `tests/check_data.py` — tiket warga tidak boleh lebih mahal dari tiket turis asing

</details>

## `cdfd8a7` (2027-01-01): Saran kota

Tab baru yang menjawab "aku mau ke Bali, di sana bisa apa saja?" untuk 81 kota dan daerah.

### Ringkasan perubahan

- **Lima kelompok (`assets/app.js`):** Kuliner, destinasi, hiburan, taman bermain, dan spot foto. Kelompok yang kosong menunjukkan pilihan terdekat.
- **Contoh satu hari (`assets/app.js`):** Pagi, makan siang, sore, dan malam dengan perkiraan biayanya, bisa langsung disimpan ke rencana.
- **Kota (`data/raw/hubs.csv`):** Tiap kota punya koordinat supaya jaraknya bisa dihitung.

<details><summary>Berkas berubah (10)</summary>

- `A` `data/raw/hubs.csv` — 81 kota dan daerah dengan koordinatnya
- `M` `README.md` — tab, sumber, dan batasan baru
- `M` `README.id.md` — perubahan yang sama dalam bahasa Indonesia
- `M` `analysis/build.py` — menghubungkan tiap pilihan ke kotanya
- `M` `assets/app.js` — tab Saran kota, tautan dari jendela rincian
- `M` `assets/guide.js` — dibuat ulang
- `M` `assets/icons.js` — ikon penunjuk arah
- `M` `assets/style.css` — foto kota, contoh satu hari, kelompok saran
- `M` `data/raw/guide.csv` — kolom kota dan kolom perlu sehari penuh
- `M` `tests/check_data.py` — tiap pilihan harus masuk kota di negaranya sendiri

</details>

## `7060238` (2027-01-01): Pembuka pesawat kertas

Situs dibuka dengan selembar kertas yang terlipat jadi pesawat, terbang melewati nama situs, lalu mendarat di logo.

### Ringkasan perubahan

- **Animasi (`assets/intro.js`):** Digambar dengan kode tanpa berkas gambar, sekitar 3,6 detik, sekali per sesi. Klik logo untuk memutarnya lagi.
- **Gerakan dikurangi (`index.html`):** Pembukanya dilewati kalau perangkat meminta gerakan dikurangi.

### Berkas berubah (3)

- `A` `assets/intro.js` — lipatan dan penerbangannya
- `M` `assets/style.css` — lapisan layar penuh dan nama situs
- `M` `index.html` — lapisan, tombol lewati, dan syarat mulainya

## `7d22777` (2027-01-01): Tambahan makanan, hiburan, taman bermain, dan spot foto

Panduan bertambah dari 166 menjadi 330 pilihan, dan semuanya punya foto.

### Ringkasan perubahan

- **Tiga jenis baru (`assets/app.js`):** Ikonik dan spot foto, hiburan, dan taman bermain masuk ke filter di Jelajah.
- **Harga (`data/raw/guide_sources.csv`):** 105 pilihan sekarang punya harga bersumber.
- **Foto (`assets/pics.js`):** Empat belas foto yang kosong atau kurang jelas diganti.

<details><summary>Berkas berubah (188)</summary>

- `A` `assets/photos/` (178 berkas) — foto pilihan baru dan foto pengganti
- `M` `README.md` — jumlah baru
- `M` `README.id.md` — perubahan yang sama dalam bahasa Indonesia
- `M` `assets/app.js` — tiga filter baru
- `M` `assets/credits.js` — fotografer dan lisensi foto baru
- `M` `assets/guide.js` — dibuat ulang dengan 330 pilihan
- `M` `assets/icons.js` — ikon kamera, topeng, dan balon
- `M` `assets/pics.js` — foto tiap pilihan baru
- `M` `data/raw/guide.csv` — 164 pilihan baru
- `M` `data/raw/guide_sources.csv` — dua belas sumber harga baru
- `M` `tests/check_data.py` — menerima jenis baru dan menyebut pilihan tanpa foto

</details>

## `b5dcad0` (2027-01-01): 42 kota yang sering dikunjungi

Banyak kota ramai yang belum ada, seperti Bandung, Da Nang, dan Chiang Rai.

### Ringkasan perubahan

- **Kota (`data/raw/guide.csv`):** 42 kota dengan cerita singkat dan foto.
- **Pembacaan halaman (`data/raw/wikipedia_views.csv`):** 30 di antaranya punya angka pembacaan Wikipedia dan muncul di Tempat.

<details><summary>Berkas berubah (51)</summary>

- `A` `assets/photos/` (42 berkas) — satu foto per kota
- `M` `README.md` — jumlah baru
- `M` `README.id.md` — perubahan yang sama dalam bahasa Indonesia
- `M` `assets/app.js` — teks di Tempat
- `M` `assets/credits.js` — fotografer dan lisensi
- `M` `assets/data.js` — dibuat ulang dengan angka pembacaan baru
- `M` `assets/guide.js` — dibuat ulang dengan 166 pilihan
- `M` `assets/pics.js` — foto tiap kota
- `M` `data/raw/guide.csv` — 42 kota
- `M` `data/raw/wikipedia_views.csv` — angka pembacaan 30 kota

</details>

## `253d188` (2027-01-01): Ulasan pengunjung

Tab baru yang merangkum kata pengunjung dari kumpulan data ulasan terbuka.

### Ringkasan perubahan

- **Tab Ulasan (`assets/app.js`):** 124 atraksi Thailand, pujian dan keluhan di pantai Indonesia, serta sembilan bandara. Tiap pilihan di panduan punya tautan ke ulasan aslinya.
- **Hanya jumlah (`analysis/reviews.py`):** Teks ulasan dan nama pengulas tidak disimpan.

<details><summary>Berkas berubah (9)</summary>

- `A` `analysis/reviews.py` — menghitung bintang, teman perjalanan, dan topik
- `A` `assets/reviews.js` — hasil hitungannya
- `M` `README.md` — tab, sumber, dan batasan baru
- `M` `README.id.md` — perubahan yang sama dalam bahasa Indonesia
- `M` `assets/app.js` — tab Ulasan
- `M` `assets/style.css` — batang bintang
- `M` `index.html` — memuat data ulasan
- `M` `requirements.txt` — pyarrow untuk membaca berkas sumber
- `M` `tests/check_data.py` — memeriksa jumlah ulasan

</details>

## `c4bb107` (2027-01-01): Jelajah tempat dan makanan

Tab baru untuk menemukan tempat dan makanan, lengkap dengan cerita dan perkiraan biayanya.

### Ringkasan perubahan

- **Jelajah (`assets/app.js`):** 124 pilihan dengan filter, tombol acak yang mendahulukan yang belum dilihat, dan daftar rencana dengan totalnya.
- **Harga (`data/raw/guide.csv`):** 64 pilihan punya harga bersumber. Sisanya ditulis belum ada.

<details><summary>Berkas berubah (37)</summary>

- `A` `assets/guide.js` — panduan untuk halaman
- `A` `assets/photos/` (23 berkas) — foto pilihan baru
- `A` `data/raw/guide.csv` — 124 tempat dan makanan
- `A` `data/raw/guide_rates.csv` — kurs yang dibulatkan
- `A` `data/raw/guide_sources.csv` — asal tiap harga
- `M` `README.md` — tab, sumber, dan batasan baru
- `M` `README.id.md` — perubahan yang sama dalam bahasa Indonesia
- `M` `analysis/build.py` — menyusun panduan
- `M` `assets/app.js` — tab Jelajah, jendela rincian, daftar rencana
- `M` `assets/credits.js` — fotografer dan lisensi
- `M` `assets/icons.js` — ikon untuk Jelajah
- `M` `assets/pics.js` — foto tiap pilihan
- `M` `assets/style.css` — kartu dan jendela rincian
- `M` `index.html` — memuat panduan
- `M` `tests/check_data.py` — memeriksa teks, harga, dan sumber

</details>

## `1280c85` (2027-01-01): Foto tempat dan makanan

Tempat sekarang menampilkan kartu foto untuk tiap tempat dan makanan, dengan nama fotografernya.

### Ringkasan perubahan

- **Kartu foto (`assets/app.js`):** Tempat yang belum punya foto yang pas menampilkan ikon.
- **Kredit (`analysis/photos.py`):** Foto dari Wikimedia Commons hanya dipakai kalau lisensinya mengizinkan.

<details><summary>Berkas berubah (89)</summary>

- `A` `assets/credits.js` — fotografer dan lisensi
- `A` `assets/photos/` (80 berkas) — foto tempat dan makanan
- `A` `assets/pics.js` — foto mana untuk tempat mana
- `M` `README.md` — sumber foto
- `M` `README.id.md` — perubahan yang sama dalam bahasa Indonesia
- `M` `analysis/photos.py` — mengunduh dari Wikimedia Commons dan memeriksa lisensinya
- `M` `assets/app.js` — kartu foto, kredit di Metode
- `M` `assets/style.css` — kartu foto
- `M` `index.html` — memuat daftar foto dan kredit
- `M` `tests/check_data.py` — memeriksa semua foto yang terdaftar ada

</details>

## `077671c` (2027-01-01): Kartu negara berputar dan warna baru

Kartu negara di landing page berputar searah jarum jam, dan warna dashboard mengikuti foto Vietnam.

### Ringkasan perubahan

- **Kartu (`assets/app.js`):** Kartu paling atas menentukan foto latar. Kartu bisa digeser, dijeda, dan dipakai dengan keyboard.
- **Warna (`assets/style.css`):** Merah muda dan biru di tema terang, banner foto di tiap tab.

### Berkas berubah (4)

- `M` `assets/app.js` — kartu berputar dan banner
- `M` `assets/icons.js` — ikon jeda dan putar
- `M` `assets/style.css` — warna, kartu, banner
- `M` `index.html` — bagian landing page

## `aed93e1` (2027-01-01): Versi pertama

Landing page dan dashboard yang membandingkan pariwisata 11 negara ASEAN, lengkap dengan data mentah dan analisisnya.

### Ringkasan perubahan

- **Dashboard (`assets/app.js`):** Ringkasan, manfaat, akses, biaya, tempat, minat, cari negara, dan metode, dalam bahasa Indonesia dan Inggris, terang dan gelap.
- **Analisis (`analysis/build.py`):** Indikator tiap negara, model gravitasi dengan uji ulang, dan peringkat yang diuji dengan 1.000 bobot acak.
- **Pemeriksaan (`tests/check_data.py`):** Jumlah sebelas negara harus sama dengan total ASEAN di tiap tahun.

<details><summary>Berkas berubah (64)</summary>

- `A` `.gitignore` — mengabaikan cache
- `A` `README.md` — penjelasan dalam bahasa Inggris
- `A` `README.id.md` — penjelasan dalam bahasa Indonesia
- `A` `analysis/build.py` — mengolah data mentah menjadi data halaman
- `A` `analysis/map.mjs` — membuat bentuk peta
- `A` `analysis/photos.py` — mengunduh foto
- `A` `assets/app.js` — halamannya
- `A` `assets/data.js` — hasil untuk halaman
- `A` `assets/fonts/` (6 berkas) — Manrope dan Newsreader dengan lisensinya
- `A` `assets/icons.js` — ikon Phosphor
- `A` `assets/map.js` — bentuk peta
- `A` `assets/photos.js` — foto negara dan tema
- `A` `assets/photos/` (32 berkas) — berkas fotonya
- `A` `assets/style.css` — tampilan halaman
- `A` `data/raw/` (11 berkas) — kunjungan, uang masuk, visa, harga, bandara, penilaian, dan pembacaan halaman
- `A` `index.html` — kerangka halaman
- `A` `requirements.txt` — paket Python
- `A` `tests/check_data.py` — pemeriksaan data

</details>
