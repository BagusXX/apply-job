<?php

declare(strict_types=1);

/*
|--------------------------------------------------------------------------
| Latihan PHP 02 — Array dan Pola Collection
|--------------------------------------------------------------------------
| Jalankan: php exercises/php/02-array-dan-collection.php
|
| File ini memakai array PHP biasa agar bisa berjalan tanpa Laravel.
| Pola map/filter/reduce yang sama dipakai Collection Laravel.
*/

$applications = [
    ['company' => 'Pamapersada', 'status' => 'submitted', 'salary' => 5_000_000, 'city' => 'Job Site'],
    ['company' => 'Nesta Indo Media', 'status' => 'draft', 'salary' => 3_500_000, 'city' => 'Kab. Semarang'],
    ['company' => 'ConnecThink', 'status' => 'submitted', 'salary' => 4_000_000, 'city' => 'Semarang'],
    ['company' => 'Educa Studio', 'status' => 'interview', 'salary' => 3_500_000, 'city' => 'Salatiga'],
    ['company' => 'Ardata Digital Asia', 'status' => 'draft', 'salary' => 3_200_000, 'city' => 'Semarang'],
];

// Filter: ambil lamaran yang sudah terkirim.
$submitted = array_values(array_filter(
    $applications,
    fn (array $item): bool => $item['status'] === 'submitted'
));

echo "Lamaran terkirim:\n";
foreach ($submitted as $item) {
    echo '- ' . $item['company'] . ' (' . $item['city'] . ")\n";
}

// Map: ubah data menjadi daftar nama perusahaan.
$companies = array_map(
    fn (array $item): string => $item['company'],
    $applications
);

echo "\nSemua perusahaan: " . implode(', ', $companies) . "\n";

// Reduce: hitung total ekspektasi gaji.
$totalSalary = array_reduce(
    $applications,
    fn (int $carry, array $item): int => $carry + $item['salary'],
    0
);

echo 'Rata-rata ekspektasi gaji: Rp'
    . number_format($totalSalary / count($applications), 0, ',', '.')
    . "\n";

// Grouping manual: hitung jumlah lamaran per status.
$countByStatus = [];
foreach ($applications as $item) {
    $status = $item['status'];
    $countByStatus[$status] = ($countByStatus[$status] ?? 0) + 1;
}

echo "\nJumlah per status:\n";
foreach ($countByStatus as $status => $count) {
    echo "- {$status}: {$count}\n";
}

// Sorting: gaji terbesar lebih dulu. Salin array agar data asli tidak berubah urutannya.
$sorted = $applications;
usort($sorted, fn (array $a, array $b): int => $b['salary'] <=> $a['salary']);

echo "\nGaji terbesar: " . $sorted[0]['company']
    . ' — Rp' . number_format($sorted[0]['salary'], 0, ',', '.') . "\n";

// Latihan lanjutan:
// 1. Filter lamaran di Semarang saja.
// 2. Cari lamaran pertama dengan status interview memakai loop atau array_find (PHP 8.4).
// 3. Ubah contoh ini menjadi Collection Laravel: collect($applications)->where(...)->count().
