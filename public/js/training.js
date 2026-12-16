"use strict";

/*
  Apply Job Training
  Data dan interaksi latihan Full Stack Developer untuk Bagus.
  Semua progress disimpan di localStorage browser.
*/

const MODULES = [
  {
    id: "php-oop",
    track: "Backend",
    title: "PHP & OOP Dasar",
    level: "Fondasi",
    priority: "Fondasi wajib",
    marketWhy: "Lowongan Laravel hampir selalu menguji PHP modern dan OOP: class, interface, dependency injection, exception, dan kemampuan membaca kode orang lain. Tanpa fondasi ini, Laravel terasa seperti hafalan.",
    goals: [
      "Menjelaskan class, object, property, method, constructor, dan visibility.",
      "Memakai interface dan dependency injection agar kode mudah diuji.",
      "Mengolah array/collection dan menangani error dengan exception."
    ],
    lessons: [
      {
        title: "Class adalah cetak biru, object adalah wujudnya",
        body: "Class mendefinisikan data dan perilaku. Object dibuat dari class. Property menyimpan state, method menjalankan perilaku. Gunakan private untuk melindungi data dan sediakan method yang jelas untuk mengubahnya.",
        code: "final class JobApplication\n{\n    public function __construct(\n        private string $company,\n        private string $status = 'draft'\n    ) {}\n\n    public function submit(): void\n    {\n        $this->status = 'submitted';\n    }\n\n    public function status(): string\n    {\n        return $this->status;\n    }\n}"
      },
      {
        title: "Interface dan dependency injection",
        body: "Interface adalah kontrak. Controller tidak perlu tahu detail implementasi, cukup tahu kontraknya. Di Laravel, container akan menyuntikkan implementasi yang terdaftar. Hasilnya kode longgar dan mudah diganti saat testing.",
        code: "interface ApplicationRepository\n{\n    public function save(array $data): int;\n}\n\nfinal class SubmitApplication\n{\n    public function __construct(\n        private ApplicationRepository $repository\n    ) {}\n}"
      },
      {
        title: "Array, collection, dan exception",
        body: "Di PHP modern, array dipakai untuk data terstruktur. Collection Laravel membantu map, filter, groupBy, dan sum. Exception dipakai untuk kondisi gagal yang harus ditangani, bukan untuk alur normal.",
        code: "$total = collect($applications)\n    ->where('status', 'submitted')\n    ->count();\n\nif ($total === 0) {\n    throw new RuntimeException('Belum ada lamaran terkirim.');\n}"
      }
    ],
    practice: [
      "Jalankan exercises/php/01-oop-dasar.php lalu ubah status lamaran dari draft menjadi submitted dan interview.",
      "Buat class SalaryCalculator dengan method monthlyToYearly dan validasi gaji tidak boleh negatif.",
      "Jelaskan dengan suara keras selama 2 menit: beda class, object, interface, dan trait."
    ],
    interview: [
      { q: "Apa beda abstract class dan interface?", hint: "Interface adalah kontrak perilaku dan class bisa mengimplementasikan banyak interface. Abstract class bisa membawa property/method bersama, tetapi pewarisan class hanya satu." },
      { q: "Kenapa dependency injection lebih baik daripada membuat object langsung di controller?", hint: "Kode lebih longgar, implementasi mudah diganti, dan unit test bisa memakai fake/mock tanpa database asli." }
    ],
    checklist: [
      "Bisa membuat class dengan constructor property promotion",
      "Bisa menjelaskan interface dan dependency injection",
      "Bisa memakai map/filter pada array atau collection",
      "Bisa melempar dan menangkap exception dengan benar"
    ]
  },
  {
    id: "laravel-inti",
    track: "Backend",
    title: "Laravel Inti",
    level: "Inti",
    priority: "Kekuatan utama",
    marketWhy: "Ini senjata utamamu. Perusahaan ingin bukti kamu paham alur request Laravel dari route sampai response, bukan hanya bisa mengikuti tutorial CRUD.",
    goals: [
      "Menjelaskan alur request: route, middleware, controller, model, view/response.",
      "Membuat CRUD dengan validation, Form Request, resource, dan pagination.",
      "Memakai Eloquent relationship, migration, seeder, dan factory dengan benar."
    ],
    lessons: [
      {
        title: "Alur request Laravel",
        body: "Request masuk melalui public/index.php, melewati HTTP kernel dan middleware, dicocokkan ke route, lalu controller memprosesnya. Controller sebaiknya tipis: validasi, panggil service/model, kembalikan response.",
        code: "Route::get('/applications', [ApplicationController::class, 'index'])\n    ->middleware('auth')\n    ->name('applications.index');"
      },
      {
        title: "Eloquent relationship",
        body: "Relasi menyatakan hubungan antar tabel di model. hasMany, belongsTo, dan belongsToMany adalah tiga yang paling sering dipakai. Selalu pikirkan foreign key dan eager loading sejak awal.",
        code: "class Company extends Model\n{\n    public function applications(): HasMany\n    {\n        return $this->hasMany(Application::class);\n    }\n}\n\n$companies = Company::with('applications')->paginate(10);"
      },
      {
        title: "Validation dan Form Request",
        body: "Jangan percaya input user. Validasi tipe, batas, format, dan keberadaan data. Form Request memisahkan aturan validasi dan authorization dari controller.",
        code: "public function rules(): array\n{\n    return [\n        'company' => ['required', 'string', 'max:120'],\n        'salary' => ['nullable', 'integer', 'min:0'],\n        'status' => ['required', Rule::in(['draft', 'submitted'])],\n    ];\n}"
      }
    ],
    practice: [
      "Buat CRUD lamaran kerja tanpa AI: migration, model, controller, validation, Blade, pagination.",
      "Tambahkan relasi Company hasMany Application dan tampilkan jumlah lamaran per perusahaan tanpa N+1.",
      "Gambar alur request Laravel di kertas lalu jelaskan dalam 90 detik."
    ],
    interview: [
      { q: "Jelaskan alur request di Laravel dari browser sampai response.", hint: "public/index.php, bootstrap, HTTP kernel, middleware, router, controller, model/service, response/view. Sebutkan route model binding bila relevan." },
      { q: "Kapan memakai query builder dan kapan Eloquent?", hint: "Eloquent untuk domain model dan relasi yang jelas. Query builder untuk query kompleks/reporting yang lebih eksplisit dan efisien." }
    ],
    checklist: [
      "Bisa membuat CRUD Laravel lengkap tanpa AI",
      "Bisa menjelaskan middleware dan route model binding",
      "Bisa memakai Form Request untuk validasi",
      "Bisa membuat relasi Eloquent dan eager loading"
    ]
  },
  {
    id: "auth-keamanan",
    track: "Backend",
    title: "Auth & Keamanan",
    level: "Prioritas drill",
    priority: "Skor drill 0 — kejar dulu",
    marketWhy: "Auth dan keamanan adalah pembeda sistem produksi. Drill terakhirmu 0 di topik ini, padahal lowongan menyebut web security, OWASP, OAuth, dan API security berulang kali.",
    goals: [
      "Membedakan authentication, authorization, session, cookie, dan token.",
      "Menjelaskan hashing password, CSRF, XSS, SQL injection, dan mass assignment.",
      "Menerapkan policy/gate dan validasi kepemilikan data."
    ],
    lessons: [
      {
        title: "Authentication vs authorization",
        body: "Authentication menjawab siapa kamu. Authorization menjawab boleh apa kamu. Login berhasil tidak berarti user boleh mengedit data milik orang lain. Di Laravel gunakan policy atau gate untuk authorization.",
        code: "public function update(User $user, Application $application): bool\n{\n    return $user->id === $application->user_id;\n}"
      },
      {
        title: "Password di-hash, bukan dienkripsi",
        body: "Password disimpan sebagai hash satu arah dengan bcrypt/argon2 melalui Hash::make. Saat login, Hash::check membandingkan input dengan hash. Jangan pernah menyimpan password asli dan jangan membuat algoritma hash sendiri.",
        code: "$user->password = Hash::make($request->password);\n\nif (! Hash::check($request->password, $user->password)) {\n    return back()->withErrors(['email' => 'Kredensial salah.']);\n}"
      },
      {
        title: "CSRF, XSS, dan SQL injection",
        body: "CSRF menyerang browser yang sedang login; Laravel memakai token CSRF pada form. XSS menyuntikkan script; Blade {{ }} melakukan escaping. SQL injection dicegah dengan parameter binding/Eloquent, bukan menggabungkan string query dari input user.",
        code: "// Aman: parameter binding\nUser::where('email', $email)->first();\n\n// Berbahaya: jangan lakukan ini\nDB::select(\"SELECT * FROM users WHERE email = '$email'\");"
      }
    ],
    practice: [
      "Buat login session Laravel dan lindungi route dengan middleware auth.",
      "Buat policy agar user hanya bisa melihat dan mengubah lamarannya sendiri; uji dengan dua user.",
      "Tulis penjelasan 5 ancaman OWASP dengan contoh pencegahan di Laravel."
    ],
    interview: [
      { q: "Apa beda session dan token untuk autentikasi API?", hint: "Session disimpan server dan browser membawa cookie session id. Token dibawa client, biasanya Authorization Bearer, dan server memverifikasi token setiap request. Bahas revocation, CSRF, dan skala." },
      { q: "Bagaimana mencegah user mengakses data user lain?", hint: "Authorization di server dengan policy/gate, query dibatasi user_id, route model binding tetap dicek, dan jangan percaya id dari client." }
    ],
    checklist: [
      "Bisa menjelaskan authentication vs authorization",
      "Bisa menjelaskan hashing password dan CSRF",
      "Bisa mencegah XSS dan SQL injection di Laravel",
      "Bisa membuat policy untuk kepemilikan data"
    ]
  },
  {
    id: "rest-api",
    track: "Backend",
    title: "REST API & Integrasi",
    level: "Prioritas drill",
    priority: "Skor drill 0 — kejar dulu",
    marketWhy: "REST API muncul di hampir semua lowongan Full Stack. Perusahaan membutuhkan API yang konsisten, aman, terdokumentasi, dan bisa diintegrasikan dengan frontend atau pihak ketiga.",
    goals: [
      "Mendesain resource, method HTTP, status code, pagination, dan format error.",
      "Membuat API Resource Laravel dan autentikasi token.",
      "Mengonsumsi API pihak ketiga dengan timeout, retry terbatas, dan penanganan error."
    ],
    lessons: [
      {
        title: "Resource dan method HTTP",
        body: "URL menamai resource, method menyatakan aksi. GET membaca, POST membuat, PUT/PATCH mengubah, DELETE menghapus. Hindari URL seperti /getApplications atau /deleteApplication/1.",
        code: "GET    /api/applications\nPOST   /api/applications\nGET    /api/applications/{id}\nPATCH  /api/applications/{id}\nDELETE /api/applications/{id}"
      },
      {
        title: "Status code dan format error",
        body: "200 berhasil, 201 dibuat, 204 tidak ada isi, 400 request buruk, 401 belum login, 403 tidak berhak, 404 tidak ditemukan, 422 validasi gagal, 500 error server. Format error harus konsisten agar frontend mudah menanganinya.",
        code: "return response()->json([\n    'message' => 'Data tidak valid.',\n    'errors' => ['company' => ['Perusahaan wajib diisi.']],\n], 422);"
      },
      {
        title: "Pagination, filtering, dan versioning",
        body: "List besar wajib pagination. Filter dan sort harus dibatasi whitelist agar aman. Versioning seperti /api/v1 memberi ruang perubahan tanpa memutus client lama.",
        code: "$applications = Application::query()\n    ->when($request->status, fn ($q, $status) => $q->where('status', $status))\n    ->latest()\n    ->paginate(15);"
      }
    ],
    practice: [
      "Buat API CRUD lamaran dengan API Resource, pagination, filter status, dan error 422 yang konsisten.",
      "Konsumsi API publik memakai Http client Laravel dengan timeout 5 detik dan fallback saat gagal.",
      "Tulis dokumentasi endpoint sederhana: method, URL, request, response sukses, response error."
    ],
    interview: [
      { q: "Apa beda 401 dan 403?", hint: "401 berarti belum terautentikasi atau kredensial tidak valid. 403 berarti sudah dikenal tetapi tidak punya izin." },
      { q: "Bagaimana mendesain API agar frontend mudah memakainya?", hint: "Resource jelas, status code tepat, format error konsisten, pagination, filter terbatas, dokumentasi, dan tidak membocorkan field internal." }
    ],
    checklist: [
      "Bisa mendesain endpoint REST yang benar",
      "Bisa memilih status code dengan tepat",
      "Bisa membuat pagination dan format error konsisten",
      "Bisa mengonsumsi API pihak ketiga dengan aman"
    ]
  },
  {
    id: "database",
    track: "Database",
    title: "Database MySQL & PostgreSQL",
    level: "Prioritas drill",
    priority: "Skor drill 0 — kejar dulu",
    marketWhy: "Pasar meminta MySQL dan PostgreSQL sekaligus, plus ERD, index, transaksi, optimasi query, dan menghindari N+1. CRUD saja tidak cukup.",
    goals: [
      "Mendesain tabel, primary key, foreign key, dan relasi yang benar.",
      "Memakai index, transaksi, dan constraint untuk integritas data.",
      "Mendeteksi N+1 dan query lambat dengan eager loading, withCount, dan EXPLAIN."
    ],
    lessons: [
      {
        title: "Relasi dan foreign key",
        body: "Satu perusahaan punya banyak lamaran: applications.company_id menunjuk companies.id. Foreign key menjaga integritas. Tentukan perilaku hapus: restrict, cascade, atau set null sesuai bisnis.",
        code: "Schema::create('applications', function (Blueprint $table) {\n    $table->id();\n    $table->foreignId('company_id')->constrained()->cascadeOnDelete();\n    $table->string('position');\n    $table->string('status')->index();\n    $table->timestamps();\n});"
      },
      {
        title: "N+1 dan eager loading",
        body: "N+1 terjadi saat satu query mengambil daftar, lalu setiap baris memicu query tambahan untuk relasi. Solusinya eager loading dengan with(), atau withCount() bila hanya butuh jumlah.",
        code: "// Buruk: query relasi berulang di loop\n$companies = Company::all();\n\n// Baik: relasi dimuat sekaligus\n$companies = Company::withCount('applications')->get();"
      },
      {
        title: "Index, transaksi, dan EXPLAIN",
        body: "Index mempercepat pencarian pada kolom yang sering difilter/diurutkan, tetapi memperlambat tulis dan memakai ruang. Transaksi memastikan rangkaian perubahan berhasil semua atau gagal semua. EXPLAIN menunjukkan rencana eksekusi query.",
        code: "DB::transaction(function () {\n    $application->update(['status' => 'submitted']);\n    ApplicationLog::create(['application_id' => $application->id]);\n});"
      }
    ],
    practice: [
      "Kerjakan exercises/sql/01-skema-lamaran.sql dan jelaskan setiap index yang dibuat.",
      "Buat halaman daftar perusahaan, aktifkan query log, buktikan N+1 lalu perbaiki dengan withCount.",
      "Latihan transaksi: ubah status lamaran dan tulis log; paksa gagal di tengah dan buktikan rollback."
    ],
    interview: [
      { q: "Apa itu N+1 dan bagaimana memperbaikinya di Laravel?", hint: "Satu query utama plus query per baris untuk relasi. Perbaiki dengan with(), withCount(), select kolom perlu, dan ukur jumlah query sebelum/sesudah." },
      { q: "Kapan index membantu dan kapan merugikan?", hint: "Membantu filter/join/order pada kolom selektif. Merugikan bila terlalu banyak, kolom jarang dipakai, atau tabel sangat sering ditulis." }
    ],
    checklist: [
      "Bisa menggambar ERD sederhana dengan foreign key",
      "Bisa mendeteksi dan memperbaiki N+1",
      "Bisa menjelaskan index dan transaksi",
      "Bisa membaca EXPLAIN dasar di MySQL/PostgreSQL"
    ]
  },
  {
    id: "react-typescript",
    track: "Frontend",
    title: "JavaScript, TypeScript & React",
    level: "Celah pasar terbesar",
    priority: "80/20 frontend",
    marketWhy: "React adalah framework frontend yang paling sering diminta, biasanya bersama TypeScript. Laravel tetap kekuatanmu; React membuka pintu lowongan Full Stack yang lebih luas.",
    goals: [
      "Menguasai JavaScript modern: arrow function, destructuring, array method, async/await.",
      "Memakai TypeScript untuk props, state, dan response API.",
      "Membuat komponen React dengan useState, useEffect, form, dan fetch API."
    ],
    lessons: [
      {
        title: "JavaScript modern yang wajib lancar",
        body: "Fokus pada let/const, arrow function, template literal, destructuring, spread, map/filter/find, promise, dan async/await. Ini fondasi React dan juga tes teknis frontend.",
        code: "const submitted = applications\n  .filter((item) => item.status === 'submitted')\n  .map((item) => item.company);"
      },
      {
        title: "TypeScript membuat kontrak jelas",
        body: "Type membantu menangkap kesalahan sebelum runtime. Definisikan bentuk data API dan props komponen. Hindari any kecuali benar-benar perlu dan bisa dijelaskan alasannya.",
        code: "type Application = {\n  id: number;\n  company: string;\n  status: 'draft' | 'submitted' | 'interview';\n};"
      },
      {
        title: "Komponen, props, dan state",
        body: "Props mengalir dari parent ke child. State adalah data yang berubah dan memicu render ulang. useEffect dipakai untuk efek samping seperti fetch, bukan untuk semua logika.",
        code: "function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}"
      }
    ],
    practice: [
      "Pelajari exercises/react-typescript/JobCard.tsx lalu tambahkan tombol ubah status.",
      "Buat halaman daftar lamaran React yang mengambil data dari API Laravel kamu sendiri.",
      "Buat form tambah lamaran dengan validasi sederhana, loading state, dan pesan error dari API."
    ],
    interview: [
      { q: "Apa beda props dan state di React?", hint: "Props diterima dari parent dan tidak diubah child. State dimiliki komponen dan berubah lewat setter sehingga UI render ulang." },
      { q: "Kenapa memakai TypeScript di frontend?", hint: "Kontrak data jelas, autocomplete lebih baik, refactor lebih aman, dan banyak error tertangkap sebelum runtime." }
    ],
    checklist: [
      "Bisa memakai map/filter/async-await tanpa melihat contoh",
      "Bisa membuat type untuk data API dan props",
      "Bisa membuat komponen dengan useState dan event handler",
      "Bisa fetch API dengan loading dan error state"
    ]
  },
  {
    id: "git-tim",
    track: "DevOps",
    title: "Git & Kerja Tim",
    level: "Wajib kerja",
    priority: "Sering ditanya",
    marketWhy: "Perusahaan meminta branch, pull request, code review, dan penyelesaian konflik. Git pribadi untuk push saja belum menunjukkan kesiapan kerja tim.",
    goals: [
      "Memakai branch fitur, commit kecil, dan pesan commit yang jelas.",
      "Membuat pull request yang mudah direview.",
      "Menyelesaikan konflik merge dan membaca riwayat dengan git log/diff."
    ],
    lessons: [
      {
        title: "Alur branch dan pull request",
        body: "Buat branch dari main untuk satu tugas, commit kecil-kecil, push, buka PR, minta review, perbaiki komentar, lalu merge. Jangan mencampur banyak perubahan tidak terkait dalam satu PR.",
        code: "git switch -c feature/application-api\ngit add .\ngit commit -m \"feat: add application list API\"\ngit push -u origin feature/application-api"
      },
      {
        title: "Commit yang bisa dibaca manusia",
        body: "Pesan commit menjelaskan apa dan kenapa, bukan hanya update. Format sederhana: feat, fix, refactor, test, docs. Reviewer harus bisa memahami perubahan tanpa menebak.",
        code: "feat: add status filter to application API\nfix: prevent duplicate application submission\ntest: cover application policy"
      },
      {
        title: "Konflik bukan bencana",
        body: "Konflik berarti dua perubahan menyentuh baris yang sama. Baca kedua versi, pilih gabungan yang benar, hapus penanda konflik, jalankan tes, lalu commit hasil merge.",
        code: "git status\ngit diff\n# perbaiki file yang konflik\ngit add file-yang-diperbaiki\ngit commit"
      }
    ],
    practice: [
      "Buat branch latihan, ubah satu file, buka PR ke repo latihanmu sendiri, lalu merge.",
      "Sengaja buat konflik kecil di dua branch dan selesaikan tanpa menghapus pekerjaan orang lain.",
      "Tulis deskripsi PR: tujuan, perubahan, cara tes, screenshot bila UI berubah."
    ],
    interview: [
      { q: "Bagaimana alur Git di tim yang sehat?", hint: "Branch fitur, commit kecil, PR, review, CI hijau, merge, hapus branch. Main selalu dalam keadaan bisa dirilis." },
      { q: "Apa yang kamu lakukan saat merge conflict?", hint: "Baca konteks, diskusi bila menyangkut logika, gabungkan dengan benar, jalankan tes, dan jangan asal memilih ours/theirs." }
    ],
    checklist: [
      "Bisa membuat branch dan pull request",
      "Bisa menulis pesan commit yang jelas",
      "Bisa menyelesaikan konflik merge sederhana",
      "Bisa mereview PR dengan komentar yang spesifik"
    ]
  },
  {
    id: "testing-deployment",
    track: "DevOps",
    title: "Testing, Debugging & Deployment",
    level: "Siap produksi",
    priority: "Pembeda junior",
    marketWhy: "Lowongan meminta debugging, unit testing, Linux, Docker, dan CI/CD dasar. Junior tidak harus ahli, tetapi tidak boleh buta server dan tidak boleh takut log.",
    goals: [
      "Menulis feature test Laravel untuk alur penting dan authorization.",
      "Men-debug dengan log, dd/dump seperlunya, dan membaca stack trace.",
      "Menjalankan aplikasi dengan Docker Compose dan memahami CI sederhana."
    ],
    lessons: [
      {
        title: "Feature test menguji perilaku user",
        body: "Feature test mengirim request HTTP dan memeriksa response serta database. Uji alur bahagia dan alur gagal: belum login, data tidak valid, dan akses data orang lain.",
        code: "public function test_user_cannot_view_other_users_application(): void\n{\n    $owner = User::factory()->create();\n    $other = User::factory()->create();\n    $application = Application::factory()->for($owner)->create();\n\n    $this->actingAs($other)\n        ->getJson(\"/api/applications/{$application->id}\")\n        ->assertForbidden();\n}"
      },
      {
        title: "Debugging yang sistematis",
        body: "Reproduksi error, baca pesan dan stack trace, periksa log, buat hipotesis, ubah satu hal, lalu verifikasi. Jangan mengubah banyak hal sekaligus karena kamu tidak tahu mana yang memperbaikinya.",
        code: "tail -f storage/logs/laravel.log\nphp artisan route:list\nphp artisan test --filter=ApplicationTest"
      },
      {
        title: "Docker Compose dan CI dasar",
        body: "Docker Compose menjalankan app, database, dan service pendukung dengan konfigurasi yang sama di semua mesin. CI menjalankan tes otomatis setiap push/PR agar kerusakan ketahuan lebih awal.",
        code: "services:\n  app:\n    build: .\n    ports:\n      - \"8000:8000\"\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_DB: apply_job"
      }
    ],
    practice: [
      "Tulis 5 feature test: index, store valid, store invalid, unauthorized, forbidden.",
      "Sengaja buat error, temukan penyebabnya dari log tanpa menebak, lalu catat langkah debuggingmu.",
      "Jalankan proyek latihan dengan Docker Compose dan buat workflow CI yang menjalankan php artisan test."
    ],
    interview: [
      { q: "Bagaimana kamu men-debug error 500 di production?", hint: "Cek log dan waktu kejadian, reproduksi, lihat perubahan terakhir, periksa database/environment, buat perbaikan kecil, tes, deploy, dan pantau." },
      { q: "Apa manfaat CI/CD untuk tim kecil?", hint: "Tes otomatis, build konsisten, deploy lebih aman, dan masalah ketahuan sebelum sampai ke user." }
    ],
    checklist: [
      "Bisa menulis feature test Laravel",
      "Bisa membaca log dan stack trace",
      "Bisa menjalankan Docker Compose dasar",
      "Bisa menjelaskan alur CI sederhana"
    ]
  },
  {
    id: "rust-dasar",
    track: "Rust",
    title: "Rust Dasar & Laravel Rust",
    level: "Diferensiasi",
    priority: "20% pembeda",
    marketWhy: "Rust bukan syarat utama lowongan Full Stack Indonesia saat ini. Nilainya untukmu adalah diferensiasi dan fondasi RustForGood. Laravel PHP tetap jalur keterima; Rust adalah pembeda portofolio.",
    goals: [
      "Menjelaskan ownership, borrowing, dan lifetime secara sederhana.",
      "Memakai struct, enum, Option, Result, Vec, dan HashMap.",
      "Menjalankan proyek Cargo dan membaca error compiler."
    ],
    lessons: [
      {
        title: "Ownership: setiap nilai punya pemilik",
        body: "Di Rust, setiap nilai punya satu owner. Saat owner keluar scope, nilai dibersihkan. Memindahkan nilai berarti kepemilikan berpindah. Aturan ini mencegah banyak bug memori tanpa garbage collector.",
        code: "let company = String::from(\"Pamapersada\");\nlet moved = company;\n// company tidak bisa dipakai lagi di sini\nprintln!(\"{moved}\");"
      },
      {
        title: "Borrowing: pinjam tanpa mengambil alih",
        body: "Reference meminjam nilai. Banyak immutable reference boleh bersamaan, tetapi mutable reference hanya satu pada satu waktu. Compiler menjaga agar tidak ada data race dan reference menggantung.",
        code: "fn print_company(company: &String) {\n    println!(\"{company}\");\n}\n\nlet company = String::from(\"Educa Studio\");\nprint_company(&company);\nprintln!(\"{company} masih bisa dipakai\");"
      },
      {
        title: "Enum, Option, dan Result",
        body: "Enum menyatakan pilihan status. Option menyatakan ada/tidak ada nilai. Result menyatakan sukses/gagal. Rust memaksa kamu menangani kasus kosong dan error secara eksplisit.",
        code: "enum Status { Draft, Submitted, Interview }\n\nfn find_salary(id: u32) -> Option<u64> {\n    if id == 1 { Some(5_000_000) } else { None }\n}"
      }
    ],
    practice: [
      "Jalankan cargo run di exercises/rust lalu tambahkan status Interview dan hitung lamaran per status.",
      "Ubah contoh borrowing menjadi mutable reference untuk memperbarui status lamaran.",
      "Jelaskan dalam 1 menit kenapa Rust kamu jadikan diferensiasi, bukan pengganti Laravel PHP."
    ],
    interview: [
      { q: "Apa itu ownership di Rust?", hint: "Setiap nilai punya satu pemilik, kepemilikan bisa berpindah, dan nilai dibersihkan saat pemilik keluar scope. Ini memberi keamanan memori tanpa garbage collector." },
      { q: "Kenapa belajar Rust kalau targetmu Laravel?", hint: "Laravel PHP adalah jalur pasar utama. Rust melatih ketelitian, performa, dan menjadi diferensiasi portofolio lewat RustForGood." }
    ],
    checklist: [
      "Bisa menjelaskan ownership dan borrowing",
      "Bisa membuat struct dan enum",
      "Bisa memakai Option dan Result",
      "Bisa menjalankan dan mengubah proyek Cargo"
    ]
  },
  {
    id: "interview-storytelling",
    track: "Interview",
    title: "Interview & Storytelling Proyek",
    level: "Siap tampil",
    priority: "Penentu akhir",
    marketWhy: "Skill tanpa cerita yang jelas sulit dijual. Perusahaan membeli manfaat: masalah apa yang kamu selesaikan, untuk siapa, dan bagaimana kamu membuktikannya.",
    goals: [
      "Memperkenalkan diri dalam 60 detik bahasa Indonesia dan Inggris.",
      "Menceritakan 3 proyek dengan format STAR dan angka/manfaat.",
      "Menjawab pertanyaan teknis dengan struktur, bukan hafalan kosong."
    ],
    lessons: [
      {
        title: "Perkenalan 60 detik",
        body: "Struktur: siapa kamu, stack utama, bukti proyek, kekuatan, dan kenapa posisi ini. Jangan membaca CV dari atas ke bawah. Akhiri dengan manfaat yang bisa kamu bawa.",
        code: "Saya Bagus, D3 Teknik Informatika Polines. Fokus saya Laravel, PHP, JavaScript, dan MySQL. Saya membangun marketplace UMKM, sistem koperasi dan dapur MBG, serta monitoring rapat organisasi. Saya terbiasa mengubah kebutuhan operasional menjadi sistem web yang bisa dipakai."
      },
      {
        title: "STAR untuk proyek",
        body: "Situation: konteks masalah. Task: tanggung jawabmu. Action: teknologi dan keputusan yang kamu ambil. Result: manfaat, pengguna, fitur, atau perbaikan proses. Bila angka pasti tidak ada, jangan mengarang; jelaskan manfaat kualitatif dan ruang lingkupnya.",
        code: "Lapakemane: marketplace UMKM Brebes.\nMasalah: produk dan operasional UMKM perlu wadah digital.\nAksi: Laravel dan JavaScript untuk inventaris, pembayaran, dashboard.\nHasil: sistem membantu operasional dan analitik UMKM."
      },
      {
        title: "Menjawab saat tidak tahu",
        body: "Jangan mengarang. Ulangi pemahaman pertanyaan, jelaskan pendekatan, sebutkan yang kamu tahu, lalu cara memverifikasi. Interviewer menilai cara berpikir dan kejujuran, terutama untuk junior.",
        code: "Saya belum pernah memakai X di produksi. Pemahaman saya X berfungsi untuk... Pendekatan saya akan membaca dokumentasi, membuat contoh kecil, lalu menguji dampaknya sebelum dipakai."
      }
    ],
    practice: [
      "Rekam perkenalan 60 detik bahasa Indonesia dan 60 detik bahasa Inggris; dengarkan dan perbaiki.",
      "Tulis STAR satu halaman untuk Lapakemane, koperasi/MBG, dan monitoring rapat.",
      "Lakukan drill 15 menit di aplikasi ini: jawab keras-keras, bukan hanya membaca."
    ],
    interview: [
      { q: "Ceritakan proyek paling menantang yang pernah kamu buat.", hint: "Pakai STAR. Tekankan masalah bisnis, keputusan teknis, kendala, cara debugging, dan manfaat akhir." },
      { q: "Kenapa kami harus memilih kamu dibanding kandidat lain?", hint: "Hubungkan bukti proyek nyata, stack yang cocok, kesiapan lokasi/roster bila relevan, kecepatan belajar, dan kemampuan menjelaskan kode sendiri." }
    ],
    checklist: [
      "Punya perkenalan 60 detik Indonesia dan Inggris",
      "Punya cerita STAR untuk 3 proyek",
      "Bisa menjelaskan celah skill dan rencana menutupnya",
      "Bisa menjawab tidak tahu tanpa mengarang"
    ]
  }
];

const QUIZ = [
  { module: "PHP & OOP", q: "Apa fungsi interface di PHP?", options: ["Menyimpan data di database", "Menjadi kontrak method yang harus diimplementasikan class", "Mengenkripsi password", "Membuat route otomatis"], answer: 1, explain: "Interface adalah kontrak perilaku. Class yang mengimplementasikannya wajib menyediakan method yang dijanjikan." },
  { module: "PHP & OOP", q: "Visibility private berarti property/method hanya bisa diakses dari...", options: ["Semua class", "Class itu sendiri", "Browser", "Database"], answer: 1, explain: "Private membatasi akses hanya dari dalam class yang sama, sehingga state lebih terlindungi." },
  { module: "Laravel", q: "Urutan alur request Laravel yang paling tepat adalah...", options: ["Controller → route → middleware → browser", "Route → middleware → controller → response", "Database → Blade → route", "Model → migration → browser"], answer: 1, explain: "Request dicocokkan ke route, melewati middleware, diproses controller, lalu response dikembalikan." },
  { module: "Laravel", q: "Form Request di Laravel terutama dipakai untuk...", options: ["Membuat tabel", "Validasi dan authorization request", "Mengirim email", "Membuat CSS"], answer: 1, explain: "Form Request memisahkan aturan validasi dan authorization dari controller." },
  { module: "Laravel", q: "Relasi satu perusahaan punya banyak lamaran ditulis sebagai...", options: ["belongsToMany", "hasMany", "hasOneThrough saja", "morphTo"], answer: 1, explain: "Company hasMany Application, sedangkan Application belongsTo Company." },
  { module: "Auth", q: "Password user sebaiknya disimpan sebagai...", options: ["Teks asli", "Base64", "Hash satu arah seperti bcrypt/argon2", "MD5 tanpa salt"], answer: 2, explain: "Hash satu arah membuat password asli tidak bisa dibaca kembali dari database." },
  { module: "Auth", q: "Status 403 berarti...", options: ["Belum login", "Sudah dikenal tetapi tidak berhak", "Server rusak", "Data berhasil dibuat"], answer: 1, explain: "401 untuk belum terautentikasi, 403 untuk tidak punya izin." },
  { module: "Auth", q: "Token CSRF di Laravel melindungi dari...", options: ["Query lambat", "Request palsu dari situs lain memakai sesi login user", "Gambar besar", "Duplikasi data"], answer: 1, explain: "CSRF memanfaatkan browser yang sedang login. Token memastikan form berasal dari aplikasi sendiri." },
  { module: "Auth", q: "Blade {{ $name }} secara default membantu mencegah...", options: ["SQL injection", "XSS melalui escaping output", "N+1", "Merge conflict"], answer: 1, explain: "Kurung kurawal ganda di Blade melakukan escaping HTML sehingga script dari user tidak dijalankan." },
  { module: "REST API", q: "Endpoint REST yang paling tepat untuk daftar lamaran adalah...", options: ["GET /getApplications", "GET /api/applications", "POST /api/deleteApplication", "GET /api/application-list-data"], answer: 1, explain: "URL menamai resource jamak dan method GET menyatakan aksi membaca." },
  { module: "REST API", q: "Status code untuk data berhasil dibuat adalah...", options: ["200", "201", "204", "422"], answer: 1, explain: "201 Created dipakai setelah resource baru berhasil dibuat, misalnya POST sukses." },
  { module: "REST API", q: "Validasi API gagal paling tepat memakai status...", options: ["401", "403", "404", "422"], answer: 3, explain: "422 Unprocessable Content umum dipakai untuk error validasi." },
  { module: "Database", q: "N+1 query terjadi ketika...", options: ["Satu query utama diikuti query tambahan untuk setiap baris relasi", "Tabel punya banyak kolom", "Index terlalu besar", "User login dua kali"], answer: 0, explain: "Contohnya mengambil 100 perusahaan lalu query lamaran satu per satu di loop." },
  { module: "Database", q: "Cara memperbaiki N+1 di Eloquent adalah...", options: ["Menambah dd()", "Eager loading dengan with() atau withCount()", "Menghapus foreign key", "Memakai GET untuk POST"], answer: 1, explain: "with() memuat relasi sekaligus, withCount() menghitung relasi tanpa memuat semua datanya." },
  { module: "Database", q: "Transaksi database memastikan...", options: ["Query selalu cepat", "Rangkaian perubahan berhasil semua atau dibatalkan semua", "Password terenkripsi", "Frontend tidak perlu validasi"], answer: 1, explain: "Transaksi menjaga konsistensi saat beberapa perubahan harus menjadi satu kesatuan." },
  { module: "Database", q: "Index paling membantu untuk...", options: ["Kolom yang sering difilter atau di-join", "Semua kolom tanpa kecuali", "Menyimpan file gambar", "Menghindari backup"], answer: 0, explain: "Index mempercepat pencarian tertentu, tetapi menambah biaya tulis dan ruang." },
  { module: "React", q: "Props di React bersifat...", options: ["Diubah langsung oleh child", "Diterima dari parent", "Disimpan di database", "Sama dengan route"], answer: 1, explain: "Props mengalir dari parent ke child. Child tidak mengubah props secara langsung." },
  { module: "React", q: "useState dipakai untuk...", options: ["Membuat tabel", "Menyimpan state komponen yang memicu render ulang", "Menghash password", "Membuat migration"], answer: 1, explain: "State berubah melalui setter dan React merender ulang UI yang terdampak." },
  { module: "TypeScript", q: "Manfaat utama TypeScript adalah...", options: ["Menghapus kebutuhan testing", "Kontrak tipe jelas dan error tertangkap lebih awal", "Membuat server lebih murah", "Mengganti HTML"], answer: 1, explain: "Type membantu editor dan compiler menemukan ketidakcocokan data sebelum runtime." },
  { module: "Git", q: "Pull request yang baik sebaiknya...", options: ["Mencampur semua perubahan", "Fokus pada satu tujuan dan mudah direview", "Tanpa deskripsi", "Langsung mengubah main"], answer: 1, explain: "PR kecil dan fokus lebih mudah direview, dites, dan dibatalkan bila bermasalah." },
  { module: "Testing", q: "Feature test Laravel menguji...", options: ["Warna tombol saja", "Perilaku aplikasi melalui request HTTP", "Kecepatan internet", "Isi file .env"], answer: 1, explain: "Feature test memeriksa route, response, authorization, validasi, dan database sebagai satu alur." },
  { module: "Deployment", q: "Docker Compose berguna untuk...", options: ["Menjalankan beberapa service dengan konfigurasi konsisten", "Mengganti Git", "Menulis CSS", "Menghindari database"], answer: 0, explain: "Compose mendefinisikan app, database, dan service lain dalam satu file konfigurasi." },
  { module: "Rust", q: "Ownership di Rust berarti...", options: ["Semua nilai disalin otomatis", "Setiap nilai punya satu pemilik dan dibersihkan saat pemilik keluar scope", "Tidak ada fungsi", "Semua variabel global"], answer: 1, explain: "Aturan ownership memberi keamanan memori tanpa garbage collector." },
  { module: "Rust", q: "Result di Rust dipakai untuk menyatakan...", options: ["Warna UI", "Operasi yang bisa sukses atau gagal", "Jumlah tabel", "Route HTTP"], answer: 1, explain: "Result<T, E> memaksa penanganan sukses dan error secara eksplisit." }
];

const FLASHCARDS = [
  { tag: "Laravel", front: "Apa alur request Laravel?", back: "public/index.php → HTTP kernel → middleware → route → controller → model/service → response atau view." },
  { tag: "Auth", front: "Authentication vs authorization?", back: "Authentication: siapa kamu. Authorization: kamu boleh melakukan apa." },
  { tag: "Auth", front: "401 vs 403?", back: "401 belum terautentikasi. 403 sudah dikenal tetapi tidak berhak." },
  { tag: "Auth", front: "Kenapa password di-hash?", back: "Hash satu arah melindungi password asli bila database bocor. Gunakan bcrypt/argon2 lewat Hash::make." },
  { tag: "Keamanan", front: "CSRF itu apa?", back: "Serangan yang memanfaatkan sesi login browser untuk mengirim request palsu. Dicegah dengan token CSRF dan SameSite cookie." },
  { tag: "Keamanan", front: "XSS dicegah bagaimana di Blade?", back: "Gunakan {{ }} agar output di-escape. Hindari {!! !!} untuk data user." },
  { tag: "Keamanan", front: "SQL injection dicegah bagaimana?", back: "Parameter binding, Eloquent, dan query builder. Jangan menggabungkan input user ke string SQL." },
  { tag: "REST API", front: "201, 204, 422 artinya apa?", back: "201 dibuat, 204 sukses tanpa isi, 422 validasi gagal." },
  { tag: "REST API", front: "Kenapa API list perlu pagination?", back: "Agar response ringan, query terkendali, dan client bisa mengambil data bertahap." },
  { tag: "Database", front: "Apa itu N+1?", back: "Satu query utama lalu query tambahan untuk setiap baris relasi. Perbaiki dengan with() atau withCount()." },
  { tag: "Database", front: "Foreign key gunanya apa?", back: "Menjaga integritas relasi antar tabel dan mencegah data yatim yang tidak konsisten." },
  { tag: "Database", front: "Index selalu baik?", back: "Tidak. Index mempercepat baca tertentu tetapi memperlambat tulis dan memakai ruang." },
  { tag: "Database", front: "Transaksi database itu apa?", back: "Rangkaian perubahan yang harus berhasil semua atau dibatalkan semua." },
  { tag: "React", front: "Props vs state?", back: "Props dari parent dan tidak diubah child. State dimiliki komponen dan berubah lewat setter." },
  { tag: "React", front: "useEffect untuk apa?", back: "Efek samping seperti fetch data, subscription, atau sinkronisasi dengan sistem eksternal." },
  { tag: "TypeScript", front: "Kenapa hindari any?", back: "any mematikan perlindungan tipe. Gunakan type spesifik atau unknown lalu persempit." },
  { tag: "Git", front: "PR yang baik seperti apa?", back: "Satu tujuan, perubahan kecil, deskripsi jelas, cara tes ditulis, CI hijau." },
  { tag: "Testing", front: "Feature test menguji apa?", back: "Perilaku aplikasi lewat HTTP: status, response, validasi, authorization, dan database." },
  { tag: "Deployment", front: "CI itu apa?", back: "Continuous Integration: tes dan build otomatis setiap push atau pull request." },
  { tag: "Rust", front: "Ownership itu apa?", back: "Setiap nilai punya satu pemilik; nilai dibersihkan saat pemilik keluar scope." },
  { tag: "Rust", front: "Borrowing itu apa?", back: "Meminjam nilai lewat reference tanpa mengambil alih kepemilikan." },
  { tag: "Rust", front: "Option vs Result?", back: "Option: ada atau tidak ada nilai. Result: sukses atau gagal dengan error." },
  { tag: "Interview", front: "Format STAR?", back: "Situation, Task, Action, Result. Ceritakan masalah, tanggung jawab, aksi, dan manfaat." },
  { tag: "Interview", front: "Kalau tidak tahu jawaban interview?", back: "Jangan mengarang. Jelaskan pendekatan, yang kamu tahu, dan cara memverifikasinya." }
];

const STORAGE_KEY = "apply-job-training-progress-v1";
const state = {
  selectedModuleId: "auth-keamanan",
  activeTrack: "Semua",
  search: "",
  checked: loadChecked(),
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  quizFinished: false,
  flashcardIndex: 0,
  flashcardFlipped: false,
  drillSeconds: 15 * 60,
  drillTimer: null,
  drillQuestion: null,
  drillHintVisible: false
};

const els = {
  progressBar: document.getElementById("progressBar"),
  progressText: document.getElementById("progressText"),
  resetProgress: document.getElementById("resetProgress"),
  searchInput: document.getElementById("searchInput"),
  trackChips: document.getElementById("trackChips"),
  moduleList: document.getElementById("moduleList"),
  moduleDetail: document.getElementById("moduleDetail"),
  quizBox: document.getElementById("quizBox"),
  flashcardBox: document.getElementById("flashcardBox"),
  drillBox: document.getElementById("drillBox"),
  statModules: document.getElementById("statModules"),
  statQuiz: document.getElementById("statQuiz"),
  statFlashcards: document.getElementById("statFlashcards")
};

function loadChecked() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    return {};
  }
}

function saveChecked() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.checked));
  } catch (error) {
    // Aplikasi tetap berjalan bila localStorage tidak tersedia.
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function moduleProgress(module) {
  const done = module.checklist.filter((_, index) => state.checked[module.id + ":" + index]).length;
  return { done, total: module.checklist.length, percent: module.checklist.length ? Math.round((done / module.checklist.length) * 100) : 0 };
}

function updateProgress() {
  const totals = MODULES.reduce((acc, module) => {
    const progress = moduleProgress(module);
    acc.done += progress.done;
    acc.total += progress.total;
    return acc;
  }, { done: 0, total: 0 });
  const percent = totals.total ? Math.round((totals.done / totals.total) * 100) : 0;
  els.progressBar.style.width = percent + "%";
  els.progressText.textContent = percent + "% selesai (" + totals.done + "/" + totals.total + " checklist)";
}

function filteredModules() {
  const query = state.search.trim().toLowerCase();
  return MODULES.filter((module) => {
    const trackMatch = state.activeTrack === "Semua" || module.track === state.activeTrack;
    if (!trackMatch) return false;
    if (!query) return true;
    const haystack = [
      module.title,
      module.track,
      module.level,
      module.marketWhy,
      ...module.goals,
      ...module.lessons.flatMap((lesson) => [lesson.title, lesson.body]),
      ...module.practice,
      ...module.checklist
    ].join(" ").toLowerCase();
    return haystack.includes(query);
  });
}

function renderChips() {
  const tracks = ["Semua", ...new Set(MODULES.map((module) => module.track))];
  els.trackChips.innerHTML = tracks.map((track) => {
    const active = track === state.activeTrack ? " active" : "";
    return '<button type="button" class="chip' + active + '" data-track="' + escapeHtml(track) + '">' + escapeHtml(track) + "</button>";
  }).join("");
  els.trackChips.querySelectorAll("[data-track]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeTrack = button.dataset.track;
      renderChips();
      renderModuleList();
    });
  });
}

function renderModuleList() {
  const modules = filteredModules();
  if (!modules.length) {
    els.moduleList.innerHTML = '<div class="empty-state">Tidak ada modul yang cocok. Coba kata kunci lain, misalnya API, database, React, atau Rust.</div>';
    els.moduleDetail.innerHTML = '<div class="empty-state">Pilih filter lain untuk melihat materi.</div>';
    return;
  }
  if (!modules.some((module) => module.id === state.selectedModuleId)) {
    state.selectedModuleId = modules[0].id;
  }
  els.moduleList.innerHTML = modules.map((module, index) => {
    const progress = moduleProgress(module);
    const active = module.id === state.selectedModuleId ? " active" : "";
    return [
      '<button type="button" class="module-card' + active + '" data-module="' + module.id + '">',
      "<small>" + escapeHtml(module.track) + " • Modul " + (index + 1) + "</small>",
      "<strong>" + escapeHtml(module.title) + "</strong>",
      "<span>" + escapeHtml(module.level) + " • " + progress.done + "/" + progress.total + " checklist</span>",
      '<span class="mini-progress"><i style="width:' + progress.percent + '%"></i></span>',
      "</button>"
    ].join("");
  }).join("");
  els.moduleList.querySelectorAll("[data-module]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedModuleId = button.dataset.module;
      renderModuleList();
    });
  });
  renderModuleDetail();
}

function renderModuleDetail() {
  const module = MODULES.find((item) => item.id === state.selectedModuleId) || MODULES[0];
  const lessons = module.lessons.map((lesson) => [
    '<section class="lesson">',
    "<h4>" + escapeHtml(lesson.title) + "</h4>",
    "<p>" + escapeHtml(lesson.body) + "</p>",
    lesson.code ? "<pre><code>" + escapeHtml(lesson.code) + "</code></pre>" : "",
    "</section>"
  ].join("")).join("");
  const goals = module.goals.map((goal) => "<li>" + escapeHtml(goal) + "</li>").join("");
  const practice = module.practice.map((item) => "<li>" + escapeHtml(item) + "</li>").join("");
  const interview = module.interview.map((item) => [
    '<div class="interview-item">',
    "<strong>" + escapeHtml(item.q) + "</strong>",
    "<p>Petunjuk jawaban: " + escapeHtml(item.hint) + "</p>",
    "</div>"
  ].join("")).join("");
  const checklist = module.checklist.map((item, index) => {
    const key = module.id + ":" + index;
    const checked = state.checked[key] ? " checked" : "";
    const done = state.checked[key] ? " done" : "";
    return [
      '<label class="check-item' + done + '">',
      '<input type="checkbox" data-check="' + key + '"' + checked + ">",
      "<span>" + escapeHtml(item) + "</span>",
      "</label>"
    ].join("");
  }).join("");

  els.moduleDetail.innerHTML = [
    '<div class="detail-kicker">',
    '<span class="badge">' + escapeHtml(module.track) + "</span>",
    '<span class="badge">' + escapeHtml(module.level) + "</span>",
    '<span class="badge priority">' + escapeHtml(module.priority) + "</span>",
    "</div>",
    "<h2>" + escapeHtml(module.title) + "</h2>",
    '<div class="market-why"><strong>Kenapa diminta pasar?</strong><br>' + escapeHtml(module.marketWhy) + "</div>",
    '<section class="detail-section"><h3>Tujuan belajar</h3><ul class="plain-list">' + goals + "</ul></section>",
    '<section class="detail-section"><h3>Materi inti</h3>' + lessons + "</section>",
    '<div class="two-col">',
    '<section class="detail-section"><h3>Latihan praktik</h3><ol class="plain-list">' + practice + "</ol></section>",
    '<section class="detail-section"><h3>Checklist bisa</h3>' + checklist + "</section>",
    "</div>",
    '<section class="detail-section"><h3>Pertanyaan interview</h3>' + interview + "</section>"
  ].join("");

  els.moduleDetail.querySelectorAll("[data-check]").forEach((input) => {
    input.addEventListener("change", () => {
      state.checked[input.dataset.check] = input.checked;
      saveChecked();
      updateProgress();
      renderModuleList();
    });
  });
}

function renderQuiz() {
  if (state.quizFinished) {
    const percent = Math.round((state.quizScore / QUIZ.length) * 100);
    let message = "Ulangi modul yang masih lemah, lalu coba lagi.";
    if (percent >= 85) message = "Kuat. Lanjut drill interview dan praktik proyek.";
    else if (percent >= 65) message = "Cukup baik. Perbaiki topik yang salah dan ulangi kuis.";
    els.quizBox.innerHTML = [
      "<h2>Hasil Kuis</h2>",
      '<div class="score-box">',
      "<p class=\"practice-meta\">Skor akhir</p>",
      "<p class=\"timer\">" + state.quizScore + "/" + QUIZ.length + "</p>",
      "<p><strong>" + percent + "%</strong> — " + escapeHtml(message) + "</p>",
      "</div>",
      '<div class="button-row"><button id="restartQuiz" class="primary-btn" type="button">Ulangi kuis</button></div>'
    ].join("");
    document.getElementById("restartQuiz").addEventListener("click", () => {
      state.quizIndex = 0;
      state.quizScore = 0;
      state.quizAnswered = false;
      state.quizFinished = false;
      renderQuiz();
    });
    return;
  }

  const item = QUIZ[state.quizIndex];
  const options = item.options.map((option, index) => {
    return '<button type="button" class="quiz-option" data-option="' + index + '">' + escapeHtml(option) + "</button>";
  }).join("");
  els.quizBox.innerHTML = [
    '<p class="practice-meta">Kuis • ' + escapeHtml(item.module) + " • Soal " + (state.quizIndex + 1) + " dari " + QUIZ.length + " • Skor " + state.quizScore + "</p>",
    "<h2>" + escapeHtml(item.q) + "</h2>",
    '<div class="quiz-options">' + options + "</div>",
    '<div id="quizExplanation"></div>',
    '<div class="button-row"><button id="nextQuiz" class="primary-btn" type="button" disabled>' + (state.quizIndex === QUIZ.length - 1 ? "Lihat hasil" : "Soal berikutnya") + "</button></div>"
  ].join("");

  const explanation = document.getElementById("quizExplanation");
  const nextButton = document.getElementById("nextQuiz");
  els.quizBox.querySelectorAll("[data-option]").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.quizAnswered) return;
      state.quizAnswered = true;
      const selected = Number(button.dataset.option);
      const correct = selected === item.answer;
      if (correct) state.quizScore += 1;
      els.quizBox.querySelectorAll("[data-option]").forEach((optionButton) => {
        optionButton.disabled = true;
        const optionIndex = Number(optionButton.dataset.option);
        if (optionIndex === item.answer) optionButton.classList.add("correct");
        if (optionIndex === selected && !correct) optionButton.classList.add("wrong");
      });
      explanation.innerHTML = '<div class="explanation"><strong>' + (correct ? "Benar." : "Belum tepat.") + "</strong> " + escapeHtml(item.explain) + "</div>";
      nextButton.disabled = false;
    });
  });
  nextButton.addEventListener("click", () => {
    if (state.quizIndex >= QUIZ.length - 1) {
      state.quizFinished = true;
    } else {
      state.quizIndex += 1;
      state.quizAnswered = false;
    }
    renderQuiz();
  });
}

function renderFlashcard() {
  const card = FLASHCARDS[state.flashcardIndex];
  const content = state.flashcardFlipped
    ? "<small>Jawaban • " + escapeHtml(card.tag) + "</small><strong>" + escapeHtml(card.back) + "</strong><p>Klik kartu untuk kembali ke pertanyaan.</p>"
    : "<small>Pertanyaan • " + escapeHtml(card.tag) + "</small><strong>" + escapeHtml(card.front) + "</strong><p>Jawab dulu di kepala atau keras-keras, lalu klik kartu untuk membuka jawaban.</p>";
  els.flashcardBox.innerHTML = [
    '<p class="practice-meta">Flashcard ' + (state.flashcardIndex + 1) + " dari " + FLASHCARDS.length + "</p>",
    "<h2>Ingat konsepnya, bukan hafal kalimatnya.</h2>",
    '<div id="flashcardCard" class="flashcard" role="button" tabindex="0" aria-label="Balik flashcard">' + content + "</div>",
    '<div class="button-row">',
    '<button id="prevFlashcard" class="secondary-btn" type="button">Sebelumnya</button>',
    '<button id="flipFlashcard" class="primary-btn" type="button">Balik kartu</button>',
    '<button id="nextFlashcard" class="secondary-btn" type="button">Berikutnya</button>',
    '<button id="shuffleFlashcard" class="secondary-btn" type="button">Acak</button>',
    "</div>"
  ].join("");

  const flip = () => {
    state.flashcardFlipped = !state.flashcardFlipped;
    renderFlashcard();
  };
  document.getElementById("flashcardCard").addEventListener("click", flip);
  document.getElementById("flashcardCard").addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flip();
    }
  });
  document.getElementById("flipFlashcard").addEventListener("click", flip);
  document.getElementById("prevFlashcard").addEventListener("click", () => {
    state.flashcardIndex = (state.flashcardIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
    state.flashcardFlipped = false;
    renderFlashcard();
  });
  document.getElementById("nextFlashcard").addEventListener("click", () => {
    state.flashcardIndex = (state.flashcardIndex + 1) % FLASHCARDS.length;
    state.flashcardFlipped = false;
    renderFlashcard();
  });
  document.getElementById("shuffleFlashcard").addEventListener("click", () => {
    state.flashcardIndex = Math.floor(Math.random() * FLASHCARDS.length);
    state.flashcardFlipped = false;
    renderFlashcard();
  });
}

function randomInterviewQuestion() {
  const pool = MODULES.flatMap((module) => module.interview.map((item) => ({
    module: module.title,
    q: item.q,
    hint: item.hint
  })));
  return pool[Math.floor(Math.random() * pool.length)];
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

function renderDrill() {
  if (!state.drillQuestion) state.drillQuestion = randomInterviewQuestion();
  const question = state.drillQuestion;
  els.drillBox.innerHTML = [
    '<p class="practice-meta">Drill interview • jawab keras-keras • struktur dulu, detail kemudian</p>',
    "<h2>15 menit, satu pertanyaan, tanpa mengarang.</h2>",
    '<div class="timer" id="drillTimer">' + formatTime(state.drillSeconds) + "</div>",
    '<div class="drill-question"><small>' + escapeHtml(question.module) + "</small><br><strong>" + escapeHtml(question.q) + "</strong></div>",
    state.drillHintVisible ? '<div class="explanation"><strong>Petunjuk:</strong> ' + escapeHtml(question.hint) + "</div>" : "",
    '<div class="button-row">',
    '<button id="startDrill" class="primary-btn" type="button">' + (state.drillTimer ? "Jeda timer" : "Mulai timer") + "</button>",
    '<button id="newDrillQuestion" class="secondary-btn" type="button">Pertanyaan acak</button>',
    '<button id="toggleDrillHint" class="secondary-btn" type="button">' + (state.drillHintVisible ? "Sembunyikan petunjuk" : "Lihat petunjuk") + "</button>",
    '<button id="resetDrill" class="secondary-btn" type="button">Reset 15 menit</button>',
    "</div>",
    "<p class=\"practice-meta\">Nilai dirimu setelah selesai: struktur jawaban, contoh proyek, ketepatan teknis, dan kejujuran saat tidak tahu.</p>"
  ].join("");

  document.getElementById("startDrill").addEventListener("click", () => {
    if (state.drillTimer) {
      clearInterval(state.drillTimer);
      state.drillTimer = null;
      renderDrill();
      return;
    }
    state.drillTimer = setInterval(() => {
      if (state.drillSeconds > 0) {
        state.drillSeconds -= 1;
        const timer = document.getElementById("drillTimer");
        if (timer) timer.textContent = formatTime(state.drillSeconds);
      }
      if (state.drillSeconds <= 0) {
        clearInterval(state.drillTimer);
        state.drillTimer = null;
        renderDrill();
      }
    }, 1000);
    renderDrill();
  });
  document.getElementById("newDrillQuestion").addEventListener("click", () => {
    state.drillQuestion = randomInterviewQuestion();
    state.drillHintVisible = false;
    renderDrill();
  });
  document.getElementById("toggleDrillHint").addEventListener("click", () => {
    state.drillHintVisible = !state.drillHintVisible;
    renderDrill();
  });
  document.getElementById("resetDrill").addEventListener("click", () => {
    clearInterval(state.drillTimer);
    state.drillTimer = null;
    state.drillSeconds = 15 * 60;
    renderDrill();
  });
}

function setMode(mode) {
  document.querySelectorAll(".mode-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
  ["modules", "quiz", "flashcard", "drill"].forEach((name) => {
    document.getElementById("view-" + name).classList.toggle("hidden", name !== mode);
  });
  if (mode === "quiz") renderQuiz();
  if (mode === "flashcard") renderFlashcard();
  if (mode === "drill") renderDrill();
}

function init() {
  els.statModules.textContent = MODULES.length;
  els.statQuiz.textContent = QUIZ.length;
  els.statFlashcards.textContent = FLASHCARDS.length;
  renderChips();
  renderModuleList();
  updateProgress();
  renderQuiz();
  renderFlashcard();
  renderDrill();

  els.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderModuleList();
  });
  els.resetProgress.addEventListener("click", () => {
    const confirmed = window.confirm("Reset semua checklist latihan?");
    if (!confirmed) return;
    state.checked = {};
    saveChecked();
    updateProgress();
    renderModuleList();
  });
  document.querySelectorAll(".mode-btn").forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });
}

document.addEventListener("DOMContentLoaded", init);
