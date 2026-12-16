# Bank Pertanyaan Interview

Cara memakai: jawab keras-keras dalam 60–120 detik. Gunakan struktur, contoh proyek, dan akhiri dengan manfaat. Jangan menghafal kalimat; pahami konsepnya.

## HR dan motivasi

1. **Ceritakan tentang diri Anda.**  
   D3 Teknik Informatika Polines, fokus Laravel/PHP/JavaScript/MySQL, tiga proyek nyata, dan manfaat yang bisa dibawa.

2. **Kenapa melamar posisi ini?**  
   Hubungkan deskripsi pekerjaan dengan bukti proyek dan kesiapan lokasi/roster bila relevan.

3. **Apa kekuatan dan kelemahan Anda?**  
   Kekuatan berbasis bukti. Kelemahan sebutkan yang sedang diperbaiki dengan rencana konkret, misalnya React/PostgreSQL.

4. **Kenapa kami harus memilih Anda?**  
   Stack cocok, proyek nyata, cepat belajar, bisa menjelaskan kode sendiri, dan siap bekerja dengan kebutuhan operasional.

## Laravel dan PHP

5. **Jelaskan alur request Laravel.**  
   `public/index.php`, kernel, middleware, route, controller, model/service, response.

6. **Apa beda middleware dan policy?**  
   Middleware menyaring request secara umum. Policy memeriksa izin user terhadap resource tertentu.

7. **Kapan memakai Eloquent dan kapan query builder?**  
   Eloquent untuk model/relasi domain. Query builder untuk query kompleks atau reporting yang eksplisit.

8. **Apa itu dependency injection?**  
   Dependensi diberikan dari luar, bukan dibuat sendiri di dalam class, sehingga kode longgar dan mudah dites.

## Auth dan keamanan

9. **Authentication vs authorization?**  
   Siapa kamu versus kamu boleh apa.

10. **Session vs token?**  
    Session disimpan server dengan cookie session id. Token dibawa client dan diverifikasi setiap request. Bahas CSRF, revocation, dan skala.

11. **Bagaimana password disimpan?**  
    Hash satu arah bcrypt/argon2, bukan enkripsi dan bukan teks asli.

12. **Bagaimana mencegah CSRF, XSS, dan SQL injection?**  
    Token CSRF, escaping Blade, parameter binding/Eloquent, validasi, dan authorization server.

13. **Bagaimana mencegah user mengakses data user lain?**  
    Policy/gate, query dibatasi pemilik data, dan jangan percaya id dari client.

## REST API

14. **Apa beda 401 dan 403?**  
    401 belum terautentikasi, 403 tidak berhak.

15. **Kapan memakai 201, 204, dan 422?**  
    201 resource dibuat, 204 sukses tanpa isi, 422 validasi gagal.

16. **Bagaimana mendesain pagination dan filter API?**  
    Pagination wajib untuk list besar, filter memakai whitelist, format response konsisten.

17. **Bagaimana menangani API pihak ketiga yang lambat atau gagal?**  
    Timeout, retry terbatas untuk error sementara, logging, fallback, dan jangan memblokir user tanpa batas.

## Database

18. **Apa itu N+1 dan cara memperbaikinya?**  
    Query utama plus query per baris relasi. Perbaiki dengan `with()` atau `withCount()` dan ukur query.

19. **Kapan index membantu?**  
    Filter, join, dan order pada kolom selektif. Terlalu banyak index memperlambat tulis.

20. **Apa itu transaksi?**  
    Rangkaian perubahan berhasil semua atau dibatalkan semua.

21. **MySQL vs PostgreSQL?**  
    Keduanya relasional dan kuat. PostgreSQL kaya fitur tipe data/query kompleks; MySQL luas dipakai dan sederhana. Pilihan mengikuti kebutuhan tim dan sistem.

## Frontend

22. **Props vs state di React?**  
    Props dari parent, state dimiliki komponen dan memicu render ulang.

23. **Kenapa TypeScript?**  
    Kontrak data jelas, error tertangkap lebih awal, refactor lebih aman.

24. **Bagaimana menangani loading dan error saat fetch?**  
    State loading, data, dan error terpisah; tampilkan pesan yang bisa ditindaklanjuti user.

## Git, testing, deployment

25. **Alur Git tim yang sehat?**  
    Branch fitur, commit kecil, PR, review, CI hijau, merge.

26. **Bagaimana menyelesaikan merge conflict?**  
    Baca konteks, gabungkan dengan benar, jalankan tes, jangan asal memilih satu sisi.

27. **Apa yang dites dalam feature test?**  
    Alur HTTP lengkap: sukses, validasi, unauthorized, forbidden, dan database.

28. **Error 500 di production, langkahmu apa?**  
    Log, reproduksi, perubahan terakhir, environment/database, perbaikan kecil, tes, deploy, pantau.

29. **Docker dan CI manfaatnya apa?**  
    Lingkungan konsisten dan tes otomatis sebelum kode sampai ke user.

## Rust

30. **Ownership dan borrowing itu apa?**  
    Setiap nilai punya satu pemilik. Borrowing meminjam lewat reference tanpa mengambil alih.

31. **Option vs Result?**  
    Option untuk ada/tidak ada nilai. Result untuk sukses/gagal.

32. **Kenapa belajar Rust bila targetmu Laravel?**  
    Laravel PHP jalur pasar utama. Rust diferensiasi, melatih ketelitian, dan fondasi RustForGood.

## Storytelling proyek Bagus

### Lapakemane

Marketplace UMKM Brebes dengan Laravel dan JavaScript. Ceritakan kebutuhan UMKM, fitur inventaris/pembayaran/dashboard, keputusan teknis, dan manfaat operasionalnya.

### Koperasi & dapur MBG

Sistem manajemen koperasi terintegrasi dapur MBG. Ceritakan inventaris, distribusi bahan, transaksi, monitoring, pelaporan, dan pentingnya integritas data.

### Monitoring rapat organisasi

Sistem monitoring dan pelaporan rapat Jawa Tengah. Ceritakan manajemen kegiatan, approval, integrasi data wilayah, dashboard, dan export laporan.

Jangan mengarang angka. Bila angka pasti tidak tersedia, jelaskan ruang lingkup, pengguna, fitur, dan manfaat kualitatifnya.
