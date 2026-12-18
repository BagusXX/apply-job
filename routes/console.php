<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('latihan:akun {email} {--admin}', function () {
    $email = $this->argument('email');
    $password = $this->secret('Kata sandi baru (minimal 12 karakter)');
    validator(compact('email', 'password'), [
        'email' => 'required|email|max:255|unique:users,email',
        'password' => 'required|string|min:12',
    ])->validate();

    $user = new \App\Models\User(['name' => $email, 'email' => $email]);
    $user->password = \Illuminate\Support\Facades\Hash::make($password);
    $user->is_admin = $this->option('admin');
    $user->save();
    $this->info('Akun latihan dibuat.');
})->purpose('Buat akun baru untuk katalog latihan');
