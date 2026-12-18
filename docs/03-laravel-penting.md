# Laravel Paling Penting untuk Latihan dan Interview

Dokumen ini merangkum sebagian besar hal penting di Laravel untuk Junior Full Stack Developer. Fokusnya bukan menghafal semua fitur, tetapi memahami alur request, keamanan, database, REST API, dan cara menjelaskan keputusan teknis saat interview.

Prioritas belajar Bagus:

1. Auth dan keamanan
2. REST API
3. Eloquent, query lambat, dan N+1
4. Routing, controller, validation, dan Blade
5. Migration, seeder, testing, queue, cache, dan deployment dasar

## 1. Alur Request Laravel

Alur dasar yang harus bisa dijelaskan tanpa membaca:

```text
Browser/API client
  -> public/index.php
  -> bootstrap/app.php
  -> middleware
  -> routes/web.php atau routes/api.php
  -> controller
  -> Form Request / validation
  -> service atau model
  -> database
  -> Blade view atau JSON response
```

Poin interview:

- `public/index.php` adalah pintu masuk aplikasi.
- Middleware berjalan sebelum atau sesudah request mencapai controller.
- Route menentukan controller dan method yang menangani request.
- Controller sebaiknya tipis: menerima request, memanggil logika, lalu mengembalikan response.
- Logika bisnis yang besar lebih baik dipisah ke service class agar mudah dites.

## 2. Routing

Contoh route web:

```php
Route::get('/jobs', [JobController::class, 'index'])->name('jobs.index');
Route::post('/jobs', [JobController::class, 'store'])->name('jobs.store');
Route::get('/jobs/{job}', [JobController::class, 'show'])->name('jobs.show');
```

Resource route membuat route CRUD standar:

```php
Route::resource('jobs', JobController::class);
```

Route model binding:

```php
public function show(Job $job)
{
    return view('jobs.show', compact('job'));
}
```

Laravel otomatis mencari `Job` berdasarkan ID di URL. Jika tidak ditemukan, hasilnya 404.

Hal penting:

- Gunakan nama route agar URL tidak ditulis manual di banyak tempat.
- Kelompokkan route dengan middleware, prefix, dan name prefix.
- Pisahkan route web dan API.
- Jangan menaruh logika bisnis panjang langsung di file route.

Perintah penting:

```bash
php artisan route:list
php artisan route:clear
php artisan route:cache
```

## 3. Controller dan Form Request

Controller menerima request dan mengembalikan response.

```php
public function store(StoreJobRequest $request)
{
    $job = Job::create($request->validated());

    return redirect()
        ->route('jobs.show', $job)
        ->with('success', 'Lowongan berhasil dibuat.');
}
```

Form Request memisahkan validation dan authorization:

```php
public function authorize(): bool
{
    return $this->user()->can('create', Job::class);
}

public function rules(): array
{
    return [
        'title' => ['required', 'string', 'max:255'],
        'company' => ['required', 'string', 'max:255'],
        'salary' => ['nullable', 'integer', 'min:0'],
    ];
}
```

Gunakan `$request->validated()`, bukan semua `$request->all()`, agar field yang tidak diizinkan tidak ikut tersimpan.

## 4. Blade

Blade adalah template engine Laravel.

```blade
@extends('layouts.app')

@section('content')
    <h1>{{ $job->title }}</h1>
    <p>{{ $job->company }}</p>
@endsection
```

Hal penting:

- `{{ $value }}` melakukan escaping sehingga membantu mencegah XSS.
- `{!! $value !!}` menampilkan HTML mentah. Gunakan hanya untuk konten yang benar-benar aman.
- `@csrf` wajib pada form web yang mengubah data.
- `@method('PUT')` atau `@method('DELETE')` digunakan karena form HTML hanya mendukung GET dan POST.
- Component membantu memakai ulang tampilan.

## 5. Migration, Model, Factory, dan Seeder

Migration adalah riwayat perubahan struktur database.

```php
Schema::create('jobs', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained()->cascadeOnDelete();
    $table->string('title');
    $table->string('company');
    $table->unsignedBigInteger('salary')->nullable();
    $table->timestamps();
});
```

Perintah penting:

```bash
php artisan make:migration create_jobs_table
php artisan migrate
php artisan migrate:rollback
php artisan migrate:fresh --seed
php artisan make:model Job -mfs
```

Arti `-mfs`:

- `m`: migration
- `f`: factory
- `s`: seeder

Jangan menjalankan `migrate:fresh` di production karena menghapus semua tabel dan data.

## 6. Eloquent dan Relasi

Model mewakili tabel dan relasinya.

```php
class Job extends Model
{
    protected $fillable = [
        'user_id',
        'title',
        'company',
        'salary',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function applications(): HasMany
    {
        return $this->hasMany(Application::class);
    }
}
```

Relasi yang wajib dipahami:

- `hasOne`: satu ke satu
- `belongsTo`: milik satu model lain
- `hasMany`: satu ke banyak
- `belongsToMany`: banyak ke banyak melalui tabel pivot
- `hasManyThrough`: relasi melalui model perantara
- Polymorphic relation: satu model dapat dimiliki beberapa jenis model

Mass assignment:

- `$fillable` menentukan field yang boleh diisi melalui `create()` dan `update()`.
- Jangan memasukkan field sensitif seperti `is_admin` ke `$fillable` tanpa perlindungan.
- `$guarded = []` membuka semua field dan berisiko jika input tidak divalidasi.

Accessor, mutator, dan cast:

```php
protected function casts(): array
{
    return [
        'published_at' => 'datetime',
        'is_active' => 'boolean',
        'metadata' => 'array',
    ];
}
```

## 7. Query dan N+1

Contoh masalah N+1:

```php
$jobs = Job::all();

foreach ($jobs as $job) {
    echo $job->user->name;
}
```

Query pertama mengambil semua job. Setelah itu Laravel menjalankan satu query user untuk setiap job. Jika ada 100 job, bisa terjadi 101 query.

Solusi eager loading:

```php
$jobs = Job::with('user')->get();
```

Eager loading beberapa relasi:

```php
$jobs = Job::with(['user', 'applications.user'])->get();
```

Menghitung relasi tanpa memuat semua datanya:

```php
$jobs = Job::withCount('applications')->get();
```

Teknik query penting:

- `select()` untuk mengambil kolom yang dibutuhkan
- `where()`, `whereIn()`, `whereHas()`
- `orderBy()`, `latest()`, `oldest()`
- `paginate()` untuk data besar
- `chunk()` atau `lazy()` untuk memproses banyak data
- index database pada kolom yang sering dicari atau diurutkan
- `DB::transaction()` untuk operasi yang harus berhasil atau gagal bersama

Contoh transaction:

```php
DB::transaction(function () {
    $job = Job::create([...]);
    $job->applications()->create([...]);
});
```

Cara menjawab pertanyaan query lambat saat interview:

1. Reproduksi masalah dan ukur query-nya.
2. Periksa N+1 dengan query log atau Laravel Debugbar.
3. Tambahkan eager loading.
4. Periksa index dan kolom yang diambil.
5. Gunakan pagination, cache, atau queue bila memang diperlukan.
6. Ukur lagi setelah perubahan.

## 8. Auth dan Keamanan

Ini prioritas pertama karena masih menjadi titik lemah.

Konsep utama:

- Authentication: membuktikan siapa pengguna.
- Authorization: menentukan apa yang boleh dilakukan pengguna.
- Session auth cocok untuk aplikasi web Blade.
- Token auth seperti Sanctum cocok untuk API dan aplikasi mobile/SPA tertentu.
- Password harus di-hash, tidak pernah disimpan sebagai teks biasa.
- CSRF melindungi form web dari request palsu lintas situs.
- Policy dan Gate mengatur authorization.
- Middleware `auth` memastikan pengguna sudah login.

Contoh policy:

```php
public function update(User $user, Job $job): bool
{
    return $user->id === $job->user_id;
}
```

Penggunaan:

```php
$this->authorize('update', $job);
```

Keamanan yang wajib diingat:

- Validasi semua input.
- Gunakan Eloquent atau query binding untuk mencegah SQL injection.
- Escape output Blade untuk mencegah XSS.
- Gunakan `@csrf` pada form web.
- Jangan percaya ID dari pengguna tanpa authorization. Ini mencegah IDOR.
- Batasi upload berdasarkan jenis file, ukuran, dan lokasi penyimpanan.
- Jangan menaruh secret di kode atau Git. Gunakan `.env`.
- `APP_DEBUG=false` di production.
- Gunakan HTTPS di production.
- Hash password dengan mekanisme Laravel.
- Beri rate limit pada login dan endpoint sensitif.

Contoh rate limit:

```php
Route::post('/login', LoginController::class)
    ->middleware('throttle:5,1');
```

Sanctum secara sederhana:

1. Pengguna login.
2. Server membuat personal access token.
3. Client mengirim token pada header `Authorization: Bearer TOKEN`.
4. Middleware `auth:sanctum` memeriksa token.
5. Token dapat dicabut saat logout.

## 9. REST API

REST API memakai resource dan method HTTP.

| Method | Tujuan | Contoh |
| --- | --- | --- |
| GET | Membaca data | `GET /api/jobs` |
| POST | Membuat data | `POST /api/jobs` |
| PUT/PATCH | Mengubah data | `PATCH /api/jobs/1` |
| DELETE | Menghapus data | `DELETE /api/jobs/1` |

Status code penting:

- `200 OK`: berhasil
- `201 Created`: data berhasil dibuat
- `204 No Content`: berhasil tanpa body, sering untuk delete
- `400 Bad Request`: request tidak valid secara umum
- `401 Unauthorized`: belum login atau token tidak valid
- `403 Forbidden`: sudah login tetapi tidak punya izin
- `404 Not Found`: data tidak ditemukan
- `422 Unprocessable Entity`: validation gagal
- `500 Internal Server Error`: kesalahan server

Contoh response:

```php
return response()->json([
    'message' => 'Lowongan berhasil dibuat.',
    'data' => new JobResource($job),
], 201);
```

API Resource mengontrol format output:

```php
class JobResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'company' => $this->company,
            'created_at' => $this->created_at,
        ];
    }
}
```

Hal penting:

- Jangan mengembalikan semua kolom model tanpa disaring.
- Gunakan pagination untuk daftar data.
- Format error harus konsisten.
- Versioning dapat memakai prefix seperti `/api/v1`.
- Dokumentasikan endpoint, request, response, dan status code.

## 10. Middleware

Middleware menyaring request sebelum atau sesudah controller.

Contoh kegunaan:

- memastikan pengguna login
- memeriksa role
- rate limiting
- logging
- menambahkan header keamanan
- memeriksa token

Contoh:

```php
Route::middleware(['auth', 'throttle:60,1'])->group(function () {
    Route::apiResource('jobs', JobController::class);
});
```

## 11. File Upload dan Storage

Simpan file melalui Storage:

```php
$path = $request->file('cv')->store('cv', 'public');
```

Validation upload:

```php
'cv' => ['required', 'file', 'mimes:pdf', 'max:2048'],
```

Perintah membuat symbolic link storage publik:

```bash
php artisan storage:link
```

Jangan percaya nama dan ekstensi file dari pengguna. Validasi MIME type dan ukuran, lalu biarkan Laravel membuat nama file yang aman.

## 12. Queue, Job, Event, dan Notification

Queue dipakai untuk pekerjaan lambat agar request pengguna tidak menunggu.

Contoh pekerjaan queue:

- mengirim email
- membuat laporan PDF besar
- memproses gambar
- sinkronisasi data ke layanan lain

```php
SendApplicationEmail::dispatch($application);
```

Konsep terkait:

- Job: pekerjaan yang dijalankan.
- Queue: antrean pekerjaan.
- Worker: proses yang mengambil dan menjalankan job.
- Event: sesuatu yang terjadi.
- Listener: kode yang bereaksi terhadap event.
- Notification: email, database notification, atau saluran lain.

Perintah:

```bash
php artisan queue:work
php artisan queue:failed
php artisan queue:retry all
```

## 13. Cache

Cache menyimpan hasil yang sering dibaca agar tidak selalu mengambil dari database.

```php
$jobs = Cache::remember('jobs.latest', now()->addMinutes(10), function () {
    return Job::latest()->take(10)->get();
});
```

Hal penting:

- Cache harus punya strategi invalidasi saat data berubah.
- Jangan cache data pribadi tanpa kunci yang membedakan pengguna.
- Redis sering dipakai untuk cache, queue, dan session di production.

## 14. Testing

Jenis test:

- Unit test: menguji bagian kecil secara terpisah.
- Feature test: menguji alur HTTP dan aplikasi.

Contoh feature test:

```php
public function test_user_can_create_job(): void
{
    $user = User::factory()->create();

    $response = $this->actingAs($user)->postJson('/api/jobs', [
        'title' => 'Backend Developer',
        'company' => 'PT Contoh',
    ]);

    $response->assertCreated();
    $this->assertDatabaseHas('jobs', [
        'title' => 'Backend Developer',
    ]);
}
```

Perintah:

```bash
php artisan test
php artisan test --filter=JobTest
```

Test yang penting untuk CRUD:

- pengguna login dapat membuat data
- tamu ditolak
- pengguna lain tidak dapat mengubah data yang bukan miliknya
- validation gagal menghasilkan 422
- data tersimpan atau terhapus di database

## 15. Service, Repository, dan Struktur Kode

Controller tipis lebih mudah dibaca dan dites.

```text
Controller -> Form Request -> Service -> Model -> Database
```

Service cocok untuk logika bisnis yang dipakai beberapa tempat. Repository tidak selalu wajib; Eloquent sendiri sudah menjadi lapisan akses data. Gunakan repository hanya jika memang memberi manfaat nyata, bukan sekadar mengikuti pola.

Prinsip sederhana:

- Controller menangani HTTP.
- Form Request menangani validation dan authorization awal.
- Policy menangani izin terhadap resource.
- Service menangani proses bisnis.
- Model menangani data dan relasi.
- Resource menangani format response API.

## 16. Konfigurasi dan Environment

File penting:

- `.env`: konfigurasi lokal dan secret, tidak di-commit.
- `.env.example`: contoh nama konfigurasi tanpa secret.
- `config/*.php`: membaca konfigurasi aplikasi.
- `bootstrap/app.php`: konfigurasi routing, middleware, dan exception pada Laravel modern.

Di production:

```dotenv
APP_ENV=production
APP_DEBUG=false
```

Setelah mengubah konfigurasi:

```bash
php artisan config:clear
php artisan config:cache
```

Jangan memakai `env()` sembarangan di seluruh kode setelah config di-cache. Simpan nilai di file config, lalu baca melalui `config()`.

## 17. Deployment Dasar

Checklist deployment Laravel:

1. Pull kode terbaru.
2. Jalankan `composer install --no-dev --optimize-autoloader`.
3. Siapkan `.env` production.
4. Jalankan `php artisan migrate --force`.
5. Jalankan `php artisan storage:link` bila diperlukan.
6. Cache config, route, dan view.
7. Pastikan folder `storage` dan `bootstrap/cache` dapat ditulis web server.
8. Jalankan queue worker melalui supervisor atau layanan sejenis.
9. Aktifkan HTTPS.
10. Periksa log setelah deployment.

Perintah optimasi:

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan optimize
```

## 18. Debugging

Urutan debugging yang sehat:

1. Baca pesan error dan stack trace dari atas.
2. Tentukan file dan baris pertama dari kode sendiri.
3. Reproduksi masalah dengan langkah terkecil.
4. Periksa request, validation, query, dan data.
5. Gunakan `dd()`, `dump()`, log, atau breakpoint secukupnya.
6. Perbaiki penyebab, bukan hanya gejalanya.
7. Tambahkan test agar masalah tidak kembali.

Perintah berguna:

```bash
php artisan about
php artisan route:list
php artisan migrate:status
php artisan queue:failed
tail -f storage/logs/laravel.log
```

## 19. Pertanyaan Interview yang Harus Bisa Dijawab

Latih jawaban 1 sampai 2 menit untuk pertanyaan berikut:

1. Jelaskan alur request di Laravel.
2. Apa perbedaan route web dan API?
3. Apa fungsi middleware?
4. Apa perbedaan authentication dan authorization?
5. Bagaimana Laravel mencegah CSRF, XSS, dan SQL injection?
6. Apa itu policy dan kapan digunakan?
7. Bagaimana cara kerja Sanctum?
8. Apa perbedaan `hasMany` dan `belongsToMany`?
9. Apa itu N+1 dan bagaimana memperbaikinya?
10. Kapan memakai eager loading dan `withCount`?
11. Apa fungsi migration, factory, dan seeder?
12. Apa perbedaan `$fillable` dan `$guarded`?
13. Bagaimana membuat REST API CRUD yang aman?
14. Apa perbedaan status 401, 403, dan 422?
15. Kapan memakai queue?
16. Kapan memakai cache dan bagaimana invalidasinya?
17. Bagaimana menguji endpoint API?
18. Apa yang dilakukan saat query terasa lambat?
19. Bagaimana struktur controller yang baik?
20. Bagaimana deployment Laravel ke production?

## 20. Latihan Praktis 7 Hari

Setiap hari cukup 30 sampai 60 menit. Kecil, tetapi selesai.

### Hari 1: Routing dan Controller

- Buat resource route `jobs`.
- Buat halaman daftar dan detail.
- Gunakan route model binding.

### Hari 2: Validation dan CRUD

- Buat Form Request.
- Selesaikan create, update, dan delete.
- Tampilkan error validation di Blade.

### Hari 3: Auth dan Policy

- Tambahkan login.
- Hanya pemilik yang dapat mengubah dan menghapus datanya.
- Uji akses pengguna lain menghasilkan 403.

### Hari 4: REST API

- Buat endpoint `GET`, `POST`, `PATCH`, dan `DELETE`.
- Gunakan API Resource.
- Kembalikan status code yang tepat.

### Hari 5: Eloquent dan N+1

- Buat relasi user, job, dan application.
- Tampilkan jumlah application dengan `withCount`.
- Buktikan eager loading mengurangi query.

### Hari 6: Testing

- Tulis feature test untuk create job.
- Tulis test tamu ditolak.
- Tulis test pengguna lain tidak dapat update.

### Hari 7: Interview

- Rekam jawaban 10 pertanyaan interview.
- Jelaskan satu proyek dengan format masalah, solusi, teknologi, hasil, dan pelajaran.
- Perbaiki jawaban yang masih berputar-putar.

## Checklist Siap Apply

- [ ] Bisa menjelaskan alur request Laravel.
- [ ] Bisa membuat CRUD tanpa melihat tutorial.
- [ ] Bisa membuat login dan policy.
- [ ] Bisa membuat REST API dengan validation dan status code benar.
- [ ] Bisa menjelaskan dan memperbaiki N+1.
- [ ] Bisa membuat migration dan relasi Eloquent.
- [ ] Bisa menulis feature test dasar.
- [ ] Bisa menjelaskan proyek sendiri dari masalah sampai hasil.
- [ ] Bisa memakai Git branch, commit, push, dan pull request.
- [ ] Bisa deployment dasar dan membaca log error.

Ingat prinsipnya: mulai dulu, tidak menunggu siap. Satu topik kecil yang selesai lebih baik daripada sepuluh topik yang hanya dibaca.
