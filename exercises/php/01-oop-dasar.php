<?php

declare(strict_types=1);

/*
|--------------------------------------------------------------------------
| Latihan PHP 01 — OOP Dasar
|--------------------------------------------------------------------------
| Jalankan: php exercises/php/01-oop-dasar.php
|
| Tujuan:
| - Memahami class, object, property, method, dan visibility.
| - Memakai enum untuk status yang terbatas.
| - Memakai interface sebagai kontrak.
| - Melempar exception untuk aturan bisnis yang dilanggar.
*/

enum ApplicationStatus: string
{
    case Draft = 'draft';
    case Submitted = 'submitted';
    case Interview = 'interview';
    case Rejected = 'rejected';
    case Accepted = 'accepted';
}

interface ApplicationRepository
{
    public function save(JobApplication $application): void;

    /** @return JobApplication[] */
    public function all(): array;
}

final class JobApplication
{
    public function __construct(
        private string $company,
        private string $position,
        private int $expectedSalary,
        private ApplicationStatus $status = ApplicationStatus::Draft,
    ) {
        if ($company === '' || $position === '') {
            throw new InvalidArgumentException('Perusahaan dan posisi wajib diisi.');
        }

        if ($expectedSalary < 0) {
            throw new InvalidArgumentException('Ekspektasi gaji tidak boleh negatif.');
        }
    }

    public function submit(): void
    {
        if ($this->status !== ApplicationStatus::Draft) {
            throw new RuntimeException('Hanya lamaran draft yang bisa dikirim.');
        }

        $this->status = ApplicationStatus::Submitted;
    }

    public function moveToInterview(): void
    {
        if ($this->status !== ApplicationStatus::Submitted) {
            throw new RuntimeException('Lamaran harus terkirim sebelum masuk interview.');
        }

        $this->status = ApplicationStatus::Interview;
    }

    public function company(): string
    {
        return $this->company;
    }

    public function position(): string
    {
        return $this->position;
    }

    public function expectedSalary(): int
    {
        return $this->expectedSalary;
    }

    public function status(): ApplicationStatus
    {
        return $this->status;
    }
}

final class InMemoryApplicationRepository implements ApplicationRepository
{
    /** @var JobApplication[] */
    private array $applications = [];

    public function save(JobApplication $application): void
    {
        $this->applications[] = $application;
    }

    public function all(): array
    {
        return $this->applications;
    }
}

$repository = new InMemoryApplicationRepository();

$application = new JobApplication(
    company: 'PT Pamapersada Nusantara',
    position: 'IT Service Group Leader',
    expectedSalary: 5_000_000,
);

$repository->save($application);
$application->submit();
$application->moveToInterview();

foreach ($repository->all() as $item) {
    echo $item->company() . ' — ' . $item->position() . PHP_EOL;
    echo 'Status: ' . $item->status()->value . PHP_EOL;
    echo 'Ekspektasi gaji: Rp' . number_format($item->expectedSalary(), 0, ',', '.') . PHP_EOL;
}

// Latihan lanjutan:
// 1. Tambahkan method reject() dan accept() dengan aturan transisi status.
// 2. Tambahkan tanggal melamar memakai DateTimeImmutable.
// 3. Buat class SalaryCalculator yang mengubah gaji bulanan menjadi tahunan.
