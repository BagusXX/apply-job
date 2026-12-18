// Setiap contoh adalah potongan kode. Urutan pilihan diacak oleh tampilan.
const lessons = [];
function lesson(title, intro, flow, file, code, parts, task, question, correct, other, why, interview, answer) {
    lessons.push({title, intro, flow, file, code, parts, task, question, correct, other, why, interview, answer});
}

lesson('Cara kerja Laravel', 'Saat kamu membuka halaman ini, bagaimana Laravel tahu tampilan mana yang harus dikirim ke browser?',
    'Browser → Route → Controller → Blade → Browser', 'routes/web.php',
    "Route::get('/', [TrainingController::class, 'index'])\n    ->name('training.index');",
    {
        'Route::get': 'Mendaftarkan alamat untuk permintaan GET. Browser mengirim GET ketika kamu membuka sebuah URL.',
        "'/'": 'Alamat halaman utama, misalnya 127.0.0.1:8000/.',
        'TrainingController::class': 'Nama lengkap class yang menangani permintaan. Bagian ::class menghasilkan nama class, tanpa menjalankannya.',
        "'index'": 'Nama method yang dipanggil Laravel di dalam controller itu.',
        "->name(...)": 'Memberi nama pada rute supaya link bisa dibuat tanpa mengetik ulang URL.',
        ';': 'Menandai akhir perintah PHP. Dua baris di atas adalah satu perintah.'
    },
    'Buka routes/web.php di VS Code. Cari training.index, lalu buka app/Http/Controllers/TrainingController.php. Temukan nama tampilan di dalam index().',
    'Ketika kamu membuka /, method mana yang dijalankan?', 'index()', ['training.index()', 'name()'],
    'index adalah method controller. training.index hanya nama rute.',
    'Bagaimana browser menerima halaman utama?', 'Laravel mencocokkan GET / dengan rute, memanggil TrainingController@index, lalu mengolah learn.blade.php menjadi HTML dan mengirimnya ke browser.');

lesson('Variabel PHP', 'Bayangkan kamu ingin menampilkan harga dua bungkus beras. Simpan harga satuan, lalu hitung totalnya.',
    'Harga → Perhitungan → Hasil', 'php artisan tinker',
    '$harga = 15000;\n$total = $harga * 2;\necho $total;',
    {'$harga':'Tanda $ mengawali nama variabel PHP.', '=':'Menyimpan nilai di kanan ke variabel di kiri.', '* 2':'Mengalikan harga dengan dua.', 'echo':'Menampilkan hasil, yaitu 30000.'},
    'Jalankan php artisan tinker. Ketik tiap baris satu per satu. Ganti 2 menjadi 3, lalu ketik echo $total; lagi. Ketik exit untuk keluar.',
    'Berapa nilai $harga setelah $total dihitung?', '15000', ['30000','2'], 'Hasil perkalian disimpan di $total. Nilai $harga tetap.',
    'Apa gunanya variabel?', 'Variabel menyimpan nilai yang bisa dipakai kembali atau diubah selama program berjalan.');

lesson('Route dan URL', 'Coba buat alamat baru yang langsung membalas dengan teks sederhana.',
    'GET /halo → Fungsi → Halo, Bagus!', 'routes/web.php',
    "Route::get('/halo', function () {\n    return 'Halo, Bagus!';\n});",
    {'::':'Memanggil get lewat class Route. Laravel meneruskannya ke router.', "'/halo'":'Bagian URL setelah nama host dan port.', 'function ()':'Fungsi tanpa nama. Laravel memanggilnya saat URL cocok.', 'return':'Mengembalikan teks yang dikirim sebagai respons.', '{ }':'Membatasi isi fungsi.'},
    'Tambahkan potongan ini di akhir routes/web.php, simpan, lalu buka /halo. Ubah teks sapaannya dan muat ulang.',
    'Apa yang perlu diubah agar URL menjadi /salam?', "'/halo'", ["'Halo, Bagus!'",'return'], 'Argumen pertama get menentukan alamat.',
    'Kapan kamu memakai GET?', 'Untuk membaca halaman atau data tanpa meminta perubahan pada data tersimpan.');

lesson('Controller', 'Controller mengelompokkan kode yang menangani permintaan. Ini isi controller halaman yang sedang kamu baca.',
    'Route → index() → Tampilan', 'app/Http/Controllers/TrainingController.php',
    "namespace App\\Http\\Controllers;\n\nuse Illuminate\\View\\View;\n\nclass TrainingController extends Controller\n{\n    public function index(): View\n    {\n        return view('learn');\n    }\n}",
    {'namespace':'Menentukan ruang nama class agar tidak tertukar dengan class lain.', 'use':'Mengimpor nama class agar bisa ditulis singkat sebagai View.', 'extends':'Mewarisi class dasar Controller.', 'public function':'Mendefinisikan method yang bisa dipanggil dari luar class.', ': View':'Menentukan tipe nilai yang harus dikembalikan.', "view('learn')":'Membuat objek tampilan dari resources/views/learn.blade.php.'},
    'Cari file learn.blade.php di resources/views. Ubah judul di tag title, simpan dan cek tab browser. Kembalikan setelah mencoba.',
    'Jika ditulis view("profil"), file apa yang dicari?', 'resources/views/profil.blade.php', ['routes/profil.php','app/Models/Profil.php'], 'Nama tampilan dihitung dari folder resources/views.',
    'Apa perbedaan route dan controller?', 'Route mencocokkan metode HTTP dan alamat. Controller menjalankan logika untuk menghasilkan respons.');

lesson('Blade dan HTML', 'Blade menyisipkan data PHP ke dalam HTML. Di katalog, setiap nama produk berasal dari database.',
    'Data produk → Blade → Daftar HTML', 'resources/views/products.blade.php · contoh ringkas',
    '@foreach ($products as $product)\n    <strong>{{ $product->name }}</strong>\n@endforeach',
    {'@foreach':'Mengulang isi blok untuk setiap produk.', 'as $product':'Variabel untuk satu produk yang sedang diproses.', '->name':'Membaca properti name pada objek produk.', '{{ }}':'Menampilkan nilai dengan karakter khusus HTML yang sudah di-escape.', '@endforeach':'Mengakhiri perulangan.'},
    'Di products.blade.php, cari tag strong yang berisi nama produk. Tambahkan teks Produk sebelum namanya dan cek /produk setelah login.',
    'Jika ada tiga produk, berapa tag strong yang dibuat?', '3', ['1','0'], 'Satu tag dibuat untuk setiap produk.',
    'Apa bedanya -> dan :: dalam contoh kita?', '-> mengakses anggota suatu objek. :: mengakses anggota melalui class, misalnya Route::get atau Product::class.');

lesson('Migration', 'Migration mencatat perubahan struktur database. Ini bagian dari tabel produk.',
    'File migration → migrate → Tabel', 'database/migrations · potongan tabel products',
    "Schema::create('products', function (Blueprint $table) {\n    $table->id();\n    $table->string('name', 100);\n    $table->unsignedInteger('price');\n});",
    {'Schema::create':'Membuat tabel baru.', '$table':'Objek Blueprint untuk menyusun kolom.', 'id()':'Membuat kunci utama otomatis.', 'string':'Membuat kolom teks dengan panjang yang ditentukan.', 'unsignedInteger':'Kolom bilangan bulat tanpa tanda pada database yang mendukungnya.'},
    'Jalankan php artisan migrate:status. Temukan create_training_catalog, lalu cari kolom category_id di file migration aslinya.',
    'Angka 100 pada string di atas menyatakan apa?', 'Panjang kolom nama', ['Jumlah produk','Harga maksimum'], 'Angka itu menentukan panjang deklarasi kolom teks.',
    'Apa fungsi up dan down?', 'up menerapkan perubahan skema. down menjelaskan cara membatalkan perubahan itu.');

lesson('Model dan Eloquent', 'Model Product mewakili produk di PHP. Eloquent membantu membaca tabel tanpa menulis SQL secara langsung.',
    'Model → Query → Hasil', 'php artisan tinker',
    'use App\\Models\\Product;\nProduct::where(\'price\', \'>\', 10000)->get();',
    {'Product':'Model yang secara default memakai tabel products.', 'where':'Menambahkan syarat ke query.', "'>'":'Hanya harga yang lebih besar dari 10000.', '->get()':'Menjalankan query dan mengembalikan kumpulan model.'},
    'Coba contoh ini per baris di Tinker. Ganti get() dengan count() untuk melihat jumlah hasil.',
    'Bagian mana yang menjalankan query pada contoh ini?', 'get()', ['use','where()'], 'where menyusun syarat, lalu get mengambil data.',
    'Apa bedanya get dan first?', 'get mengembalikan koleksi. first mengembalikan satu model atau null jika tidak ditemukan.');

lesson('Validasi input', 'Sebelum data disimpan, ProductRequest memeriksa isi formulir. Contohnya, harga harus berupa bilangan bulat dan tidak boleh negatif.',
    'Form → ProductRequest → Controller', 'app/Http/Requests/ProductRequest.php · isi rules()',
    "return [\n    'name' => ['required', 'string', 'max:100'],\n    'price' => ['required', 'integer', 'between:0,1000000000'],\n    'category_id' => ['required', 'integer', 'exists:categories,id'],\n];",
    {'=>':'Memasangkan nama input dengan daftar aturan.', 'required':'Kolom wajib diisi.', 'max:100':'Nama maksimal 100 karakter.', 'integer':'Nilai harus memenuhi aturan bilangan bulat.', 'exists':'ID kategori harus ada di kolom id tabel categories.'},
    'Di formulir katalog, coba kosongkan nama. Bandingkan atribut required di Blade dengan aturan required di ProductRequest.',
    'Harga mana yang lolos aturan di atas?', '0', ['-1','1.5'], 'Rentang harga dimulai dari nol dan hanya menerima bilangan bulat.',
    'Kenapa server masih perlu memvalidasi input?', 'Permintaan bisa datang dari luar formulir browser. Server harus memeriksa data sebelum menyimpannya.');

lesson('CRUD produk', 'CRUD adalah empat operasi dasar pada data. Di bawah ini empat potongan dari proses yang berbeda.',
    'Tambah → Baca → Ubah → Hapus', 'ProductController.php · ilustrasi tiap operasi',
    '$product = Product::create($request->validated());\n$products = Product::all();\n$product->update($request->validated());\n$product->delete();',
    {'create':'Menyimpan produk baru dan mengembalikan modelnya.', 'validated()':'Mengambil data yang lolos validasi.', 'all()':'Membaca seluruh produk. Katalog asli memakai paginasi.', 'update':'Mengubah produk yang dipilih.', 'delete':'Menghapus produk setelah pemeriksaan hak akses.'},
    'Di katalog, tambahkan produk bernama Latihan, ubah harganya, lalu muat ulang. Jika kamu admin, hapus hanya produk percobaan tadi.',
    'Method mana yang mengubah produk yang sudah ada?', 'update()', ['create()','all()'], 'update dipanggil pada objek yang hendak diubah.',
    'Bagaimana Laravel memilih produk untuk diedit?', 'Route model binding mencocokkan parameter {product} dengan argumen Product $product, biasanya berdasarkan ID.');

lesson('Login dan sesi', 'Setelah email dan kata sandi cocok, Laravel mencatat identitas pengguna dalam sesi.',
    'Form login → Auth → Sesi → Katalog', 'SessionController.php · bagian login',
    "if (! Auth::attempt($credentials)) {\n    return back()->withErrors(['email' => 'Login gagal.']);\n}\n$request->session()->regenerate();",
    {'$credentials':'Email dan kata sandi dari formulir yang telah divalidasi.', 'Auth::attempt':'Memeriksa kredensial dan memasukkan pengguna jika cocok.', '!':'Membalik nilai benar atau salah. Blok if dijalankan jika login gagal.', 'back()':'Kembali ke halaman sebelumnya.', 'regenerate()':'Mengganti ID sesi setelah login berhasil.'},
    'Buka /produk di jendela privat. Perhatikan alamat sebelum dan sesudah kamu masuk dengan akun latihan.',
    'Apa yang terjadi saat attempt mengembalikan false?', 'Kembali dengan pesan kesalahan', ['Membuat akun baru','Masuk sebagai admin'], 'Tanda ! membuat kondisi if bernilai benar saat login gagal.',
    'Apa tugas middleware auth?', 'Memastikan permintaan berasal dari pengguna yang sudah masuk sebelum controller dijalankan.');

lesson('Hak akses admin', 'Pengguna yang sudah login belum tentu boleh menghapus produk. Controller memeriksa perannya terlebih dahulu.',
    'Login → Cek admin → Hapus atau tolak', 'ProductController.php · destroy()',
    'abort_unless($request->user()->is_admin, 403);\n$product->delete();\nreturn response()->noContent();',
    {'user()':'Mengambil pengguna yang sedang masuk.', 'is_admin':'Penanda apakah pengguna adalah admin.', 'abort_unless':'Menghentikan proses bila syarat tidak terpenuhi.', '403':'Akses ditolak.', 'noContent()':'Mengirim status 204 tanpa isi setelah berhasil.'},
    'Bandingkan tombol pada katalog akun anggota dan admin. Cari pemeriksaan is_admin di Blade dan di controller.',
    'Siapa yang berhak menghapus produk?', 'Admin yang sudah masuk', ['Semua anggota','Semua pengunjung'], 'Controller menolak pengguna yang tidak memiliki hak admin.',
    'Apa bedanya authentication dan authorization?', 'Authentication memeriksa identitas. Authorization menentukan tindakan yang boleh dilakukan oleh identitas itu.');

lesson('Relasi data', 'Satu kategori bisa memiliki banyak produk. Setiap produk katalog terhubung ke satu kategori melalui category_id.',
    'Kategori → Banyak produk', 'app/Models/Product.php',
    'public function category()\n{\n    return $this->belongsTo(Category::class);\n}',
    {'category()':'Nama method relasi pada Product.', '$this':'Objek Product yang sedang menjalankan method.', 'belongsTo':'Menghubungkan produk dengan kategori induknya.', 'Category::class':'Nama class model tujuan.'},
    'Buka Category.php dan cari hasMany. Tambahkan dua produk dengan kategori sama, lalu lihat nama kategori di daftar.',
    'Di tabel mana category_id disimpan?', 'products', ['categories','users'], 'Setiap produk menyimpan ID kategori induknya.',
    'Apa pasangan belongsTo pada contoh ini?', 'Category memiliki relasi hasMany ke Product, dan Product memiliki relasi belongsTo ke Category.');

lesson('REST API', 'Katalog mengirim dan menerima JSON. Satu deklarasi route menghubungkan beberapa metode HTTP ke controller.',
    'Browser → API → Controller → JSON', 'routes/web.php · di dalam grup auth',
    "Route::apiResource('api/products', ProductController::class);",
    {'GET':'Baca daftar di /api/products atau satu produk di /api/products/5.', 'POST':'Kirim data baru ke /api/products untuk disimpan.', 'PUT':'Kirim seluruh data formulir untuk memperbarui /api/products/5.', 'DELETE':'Hapus /api/products/5 jika pengguna berhak.', '5':'Contoh ID produk. Gunakan ID yang tersedia di katalogmu.'},
    'Masuk ke katalog. Buka DevTools → Network, tekan Ubah, lalu Simpan. Cari permintaan GET dan PUT untuk ID yang sama.',
    'Metode apa yang dipakai untuk menambahkan produk?', 'POST', ['GET','DELETE'], 'POST ke alamat koleksi ditangani oleh method store().',
    'Mengapa API ini membutuhkan sesi?', 'Endpoint didaftarkan dalam grup auth di web.php. Katalog memakai sesi login browser dan token CSRF untuk permintaan yang mengubah data.');

lesson('Query N+1', 'Jika tiga produk dibaca dalam satu query lalu kategori diambil satu per satu, totalnya bisa menjadi empat query. Eager loading mengambil semua kategori yang diperlukan sekaligus.',
    '1 query produk → 1 query kategori → Daftar', 'ProductController.php · index()',
    "$products = Product::with('category')\n    ->latest('id')\n    ->simplePaginate(10);",
    {"with('category')":'Memuat relasi kategori untuk kumpulan produk sekaligus.', "latest('id')":'Mengurutkan ID terbesar terlebih dahulu.', 'simplePaginate(10)':'Menampilkan hingga sepuluh produk per halaman tanpa query total baris.'},
    'Buka tests/Feature/CatalogTest.php dan cari assertCount. Jalankan php artisan test --filter=CatalogTest untuk membandingkan query daftar API dengan dan tanpa eager loading.',
    'Berapa query untuk tiga produk beserta kategori dalam contoh eager loading ini?', '2', ['4','6'], 'Satu query produk dan satu query kategori. Pilihan kategori formulir Blade dihitung terpisah.',
    'Bagaimana kamu mengenali dan memperbaiki N+1?', 'Cari query relasi yang berulang ketika data diiterasi. Gunakan with untuk memuat relasi, lalu bandingkan jumlah query sebelum dan sesudah.');

lesson('Testing Laravel', 'Feature test meniru permintaan pengguna dan membandingkan respons aplikasi dengan hasil yang diharapkan.',
    'Kirim permintaan → Periksa respons → Hasil tes', 'tests/Feature/CatalogTest.php · contoh',
    "$this->get('/produk')->assertRedirect('/login');\n$this->getJson('/api/products')->assertUnauthorized();",
    {'$this':'Objek test case Laravel yang sedang dijalankan.', 'get':'Mengirim permintaan GET seperti membuka halaman.', 'assertRedirect':'Memastikan respons mengarahkan tamu ke halaman login.', 'getJson':'Meminta respons JSON.', 'assertUnauthorized':'Memastikan status HTTP 401 untuk tamu.'},
    'Jalankan php artisan test --filter=TrainingPageTest. Buka file tesnya dan cari teks yang harus muncul pada halaman utama.',
    'Apa respons yang diharapkan saat tamu meminta daftar produk sebagai JSON?', '401', ['200','204'], 'Pengguna belum terautentikasi sehingga endpoint menolak permintaan JSON dengan 401.',
    'Tes apa yang membuktikan hanya admin boleh menghapus?', 'Uji akun anggota dan harapkan 403. Ulangi sebagai admin, harapkan 204, lalu pastikan produk sudah tidak ditemukan.');
