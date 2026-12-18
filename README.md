# Apply Job Training

Aplikasi latihan Full Stack Developer untuk Bagus Surya Atmaja, dibangun di atas Laravel 12 dengan halaman latihan interaktif dan katalog produk. Tujuannya bukan mengejar semua teknologi, tetapi menutup celah yang paling sering diminta pasar kerja dan membuktikan kemampuan lewat praktik.

Repo: https://github.com/BagusXX/apply-job

## Mulai belajar di /

Buka halaman utama tanpa login. Pilih satu dari 15 materi, baca contoh dan bedah kode, lalu coba tugasnya di proyek lokal. Jawaban kuis yang benar menandai materi selesai. Buka latihan interview untuk membandingkan penjelasanmu dengan contoh jawaban. Posisi terakhir dan progres kuis disimpan di browser.

Materi ada di public/js/lessons.js. Tampilan memakai resources/views/learn.blade.php, public/css/learn.css dan public/js/learn.js. Modul Full Stack dan checklist sebelumnya tetap tersedia di /latihan-lengkap.

## Praktik Laravel di /produk

Dari folder proyek yang sudah memiliki .env, APP_KEY, dependensi Composer dan database lokal aktif, jalankan perintah berikut. Gunakan database latihan karena katalog ini dipakai bersama.

```sh
php artisan migrate
php artisan latihan:akun admin@example.test --admin
php artisan latihan:akun anggota@example.test
php artisan serve
```

Masukkan kata sandi masing-masing akun saat diminta (minimal 12 karakter). Buka http://127.0.0.1:8000/produk lalu masuk. Perintah akun hanya membuat pengguna baru.

1. **Auth dan otorisasi**. Coba tambah dan ubah produk sebagai anggota. Hanya admin yang dapat menghapus. Controller juga memeriksa hak akses saat menerima DELETE.
2. **REST API**. Buka Network di DevTools. Lihat JSON memakai GET /api/products, tambah memakai POST ke URL yang sama. Ubah memakai GET lalu PUT /api/products/{id}, hapus memakai DELETE ke URL tersebut. Endpoint menggunakan sesi web, header Accept application/json dan token CSRF untuk perubahan data. ProductRequest memvalidasi nama, harga rupiah dan kategori.
3. **N+1**. Jalankan `php artisan test --filter=CatalogTest` dengan SQLite untuk pengujian. Untuk tiga produk, tes mengharapkan empat query saat kategori diakses satu per satu dan dua query untuk daftar API dengan eager loading. Halaman Blade mengambil pilihan kategori untuk formulir secara terpisah.

## Kenapa aplikasi ini dibuat

Cek pasar pada 16 Desember 2026 terhadap 39 halaman detail lowongan di Dealls, LinkedIn, Jobstreet, dan Glints menunjukkan pola yang konsisten:

- Laravel saja tidak cukup untuk label Full Stack.
- Perusahaan menggabungkan PHP/Laravel atau backend lain dengan JavaScript/TypeScript dan satu framework frontend modern. React paling sering muncul, Vue berikutnya.
- REST API dan integrasi pihak ketiga hampir selalu diminta.
- MySQL dan PostgreSQL sama-sama penting, termasuk ERD, index, transaksi, optimasi query, dan menghindari N+1.
- Git branch, pull request, dan code review dianggap kemampuan kerja tim dasar.
- Debugging, testing, keamanan web, Linux, Docker, dan CI/CD dasar menjadi pembeda.
- AI-assisted development diterima, tetapi kandidat tetap harus bisa membuat CRUD, membaca, menjelaskan, dan men-debug kodenya sendiri.

Profil yang dilatih di aplikasi ini: D3 Teknik Informatika, Laravel/PHP/JavaScript/MySQL, tiga proyek nyata (Lapakemane, koperasi & dapur MBG, monitoring rapat), dengan prioritas perbaikan Auth & keamanan, REST API, serta query lambat/N+1. Strategi lamaran selektif berjalan paralel dengan jalur KNMP dan PNS/CPNS.

Prinsip belajar:

1. **Eliminate** — buang topik yang tidak berdampak besar.
2. **Simplify** — satu proyek bukti yang menutup banyak celah sekaligus.
3. **Compound** — latihan kecil konsisten setiap hari.
4. **Mulai dulu** — jangan menunggu merasa siap.

## Fitur

- 10 modul: PHP & OOP, Laravel, Auth & Keamanan, REST API, Database, React/TypeScript, Git, Testing/Deployment, Rust, Interview.
- Setiap modul berisi alasan pasar, tujuan, materi, contoh kode, latihan praktik, pertanyaan interview, dan checklist.
- Pencarian materi dan filter jalur belajar.
- Progress checklist tersimpan di `localStorage` browser.
- Kuis 24 soal dengan penjelasan dan skor akhir.
- Flashcard 24 kartu.
- Drill interview 15 menit dengan pertanyaan acak dan petunjuk jawaban.
- Tanpa CDN dan tanpa dependensi frontend eksternal. Setelah halaman termuat, latihan bisa dipakai offline.

## Cara menjalankan

Syarat: PHP 8.2 atau lebih baru dan Composer.

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

Buka alamat yang ditampilkan Artisan, biasanya `http://127.0.0.1:8000`.

Halaman latihan tidak membutuhkan Vite, database, atau build frontend karena CSS dan JavaScript disajikan langsung dari folder `public`.

## Struktur penting

```text
app/Http/Controllers/TrainingController.php
routes/web.php
resources/views/training.blade.php
public/css/training.css
public/js/training.js
docs/
  00-market-map.md
  01-roadmap-30-hari.md
  02-bank-pertanyaan-interview.md
exercises/
  php/
  rust/
  sql/
  react-typescript/
tests/Feature/TrainingPageTest.php
```

## Roadmap 30 hari ringkas

- **Hari 1–7:** Auth, REST API, database, N+1, CRUD Laravel tanpa AI.
- **Hari 8–14:** JavaScript modern, TypeScript, React, konsumsi API Laravel.
- **Hari 15–21:** PostgreSQL, testing, Git PR/code review, Docker Compose, CI dasar.
- **Hari 22–26:** Rust dasar dan proyek kecil sebagai diferensiasi.
- **Hari 27–30:** storytelling proyek, drill interview, kuis ulang, perbaiki portofolio.

Detail harian ada di `docs/01-roadmap-30-hari.md`.

## Menjalankan latihan

PHP:

```bash
php exercises/php/01-oop-dasar.php
php exercises/php/02-array-dan-collection.php
```

Rust:

```bash
cd exercises/rust
cargo run
```

SQL:

```bash
# Baca dan jalankan bertahap di MySQL atau PostgreSQL lokal
# File: exercises/sql/01-skema-lamaran.sql
```

React/TypeScript:

```text
exercises/react-typescript/JobCard.tsx
```

File React adalah contoh komponen bertipe untuk dipelajari dan dipindahkan ke proyek Vite/Next.js; aplikasi Laravel utama tidak bergantung padanya.

## Tes

```bash
php artisan test --filter=TrainingPageTest
```

## Catatan progress

Progress checklist disimpan lokal di browser melalui `localStorage`. Mengganti browser, membersihkan data situs, atau memakai mode privat dapat membuat progress tidak terlihat. Tombol **Reset progress** menghapus checklist yang tersimpan.
