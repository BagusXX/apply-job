-- ============================================================================
-- Latihan SQL 01 — Skema Lamaran Kerja
-- ============================================================================
-- Tujuan:
-- 1. Mendesain tabel users, companies, applications, dan application_logs.
-- 2. Memakai primary key, foreign key, unique, check, dan index.
-- 3. Berlatih JOIN, agregasi, pagination, dan transaksi.
-- 4. Memahami N+1 dari sisi SQL.
--
-- Catatan kompatibilitas:
-- - Sintaks di bawah dekat dengan MySQL 8 dan PostgreSQL.
-- - Di MySQL, ganti BIGSERIAL menjadi BIGINT AUTO_INCREMENT.
-- - Di PostgreSQL, gunakan BIGSERIAL atau GENERATED ALWAYS AS IDENTITY.
-- - Jalankan bertahap di database latihan, bukan database produksi.
-- ============================================================================

CREATE TABLE users (
    id BIGINT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(190) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE companies (
    id BIGINT PRIMARY KEY,
    name VARCHAR(160) NOT NULL,
    city VARCHAR(100) NOT NULL,
    industry VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE applications (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    company_id BIGINT NOT NULL,
    position VARCHAR(160) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'draft',
    expected_salary BIGINT,
    applied_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_applications_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_applications_company
        FOREIGN KEY (company_id) REFERENCES companies(id)
        ON DELETE RESTRICT,

    CONSTRAINT chk_applications_status
        CHECK (status IN ('draft', 'submitted', 'interview', 'rejected', 'accepted')),

    CONSTRAINT chk_applications_salary
        CHECK (expected_salary IS NULL OR expected_salary >= 0),

    -- Satu user tidak melamar posisi yang sama di perusahaan yang sama dua kali.
    CONSTRAINT uq_applications_user_company_position
        UNIQUE (user_id, company_id, position)
);

CREATE TABLE application_logs (
    id BIGINT PRIMARY KEY,
    application_id BIGINT NOT NULL,
    old_status VARCHAR(30),
    new_status VARCHAR(30) NOT NULL,
    note TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_application_logs_application
        FOREIGN KEY (application_id) REFERENCES applications(id)
        ON DELETE CASCADE
);

-- Index untuk pola query yang sering dipakai.
-- Index mempercepat baca tertentu, tetapi menambah biaya tulis dan ruang.
CREATE INDEX idx_applications_user_status
    ON applications (user_id, status);

CREATE INDEX idx_applications_company_id
    ON applications (company_id);

CREATE INDEX idx_applications_applied_at
    ON applications (applied_at);

CREATE INDEX idx_application_logs_application_id
    ON application_logs (application_id);

-- ============================================================================
-- Data contoh
-- ============================================================================

INSERT INTO users (id, name, email, password_hash)
VALUES (1, 'Bagus Surya Atmaja', 'bagus@example.test', 'hash-bukan-password-asli');

INSERT INTO companies (id, name, city, industry)
VALUES
    (1, 'PT Pamapersada Nusantara', 'Job Site', 'Mining contractor'),
    (2, 'PT Nesta Indo Media', 'Kab. Semarang', 'Software'),
    (3, 'Educa Studio', 'Salatiga', 'Education technology');

INSERT INTO applications (
    id, user_id, company_id, position, status, expected_salary, applied_at
)
VALUES
    (1, 1, 1, 'IT Service Group Leader', 'submitted', 5000000, CURRENT_TIMESTAMP),
    (2, 1, 2, 'Full Stack Developer', 'draft', 3500000, NULL),
    (3, 1, 3, 'Full Stack Developer', 'interview', 3500000, CURRENT_TIMESTAMP);

-- ============================================================================
-- Query 1: daftar lamaran dengan JOIN
-- Satu query mengambil lamaran dan nama perusahaan sekaligus.
-- ============================================================================

SELECT
    a.id,
    c.name AS company,
    c.city,
    a.position,
    a.status,
    a.expected_salary,
    a.applied_at
FROM applications AS a
INNER JOIN companies AS c
    ON c.id = a.company_id
WHERE a.user_id = 1
ORDER BY a.created_at DESC;

-- ============================================================================
-- Query 2: jumlah lamaran per perusahaan
-- Di Laravel, pola ini setara Company::withCount('applications').
-- ============================================================================

SELECT
    c.id,
    c.name,
    COUNT(a.id) AS total_applications
FROM companies AS c
LEFT JOIN applications AS a
    ON a.company_id = c.id
GROUP BY c.id, c.name
ORDER BY total_applications DESC, c.name ASC;

-- ============================================================================
-- Query 3: pagination
-- Ambil 10 data per halaman. Halaman kedua memakai OFFSET 10.
-- Untuk data sangat besar, pertimbangkan cursor pagination.
-- ============================================================================

SELECT
    a.id,
    c.name AS company,
    a.position,
    a.status,
    a.created_at
FROM applications AS a
INNER JOIN companies AS c
    ON c.id = a.company_id
WHERE a.user_id = 1
ORDER BY a.created_at DESC, a.id DESC
LIMIT 10 OFFSET 0;

-- ============================================================================
-- Query 4: filter status dan kota
-- Parameter dari aplikasi harus memakai binding, bukan digabung ke string SQL.
-- ============================================================================

SELECT
    a.id,
    c.name AS company,
    a.position,
    a.status
FROM applications AS a
INNER JOIN companies AS c
    ON c.id = a.company_id
WHERE a.user_id = 1
  AND a.status = 'submitted'
  AND c.city = 'Job Site';

-- ============================================================================
-- Transaksi: ubah status dan tulis log sebagai satu kesatuan.
-- Jika salah satu gagal, ROLLBACK membatalkan keduanya.
-- ============================================================================

BEGIN;

UPDATE applications
SET status = 'interview',
    updated_at = CURRENT_TIMESTAMP
WHERE id = 1
  AND user_id = 1;

INSERT INTO application_logs (
    id, application_id, old_status, new_status, note
)
VALUES (
    1, 1, 'submitted', 'interview', 'Dipanggil interview'
);

COMMIT;

-- ============================================================================
-- N+1: apa yang harus dihindari
-- ============================================================================
-- Pola buruk di aplikasi:
--   1 query: SELECT * FROM companies;
--   lalu untuk setiap perusahaan:
--   SELECT * FROM applications WHERE company_id = ?;
--
-- Jika ada 100 perusahaan, total query bisa menjadi 101.
--
-- Perbaikan:
-- - SQL: JOIN atau query agregasi seperti Query 2.
-- - Laravel: Company::with('applications')->get()
-- - Laravel bila hanya butuh jumlah: Company::withCount('applications')->get()
--
-- Cara membuktikan:
-- - Aktifkan query log.
-- - Hitung jumlah query sebelum dan sesudah eager loading.
-- - Gunakan EXPLAIN untuk melihat apakah index dipakai.
-- ============================================================================

-- Contoh EXPLAIN untuk query daftar lamaran user.
-- EXPLAIN
-- SELECT *
-- FROM applications
-- WHERE user_id = 1 AND status = 'submitted'
-- ORDER BY created_at DESC;

-- Latihan lanjutan:
-- 1. Tambahkan tabel skills dan application_skills (many-to-many).
-- 2. Buat query rata-rata ekspektasi gaji per kota.
-- 3. Buat query lamaran yang belum diperbarui lebih dari 14 hari.
-- 4. Bandingkan hasil EXPLAIN sebelum dan sesudah index user_id/status.
