<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\SessionController;
use App\Http\Controllers\TrainingController;
use Illuminate\Support\Facades\Route;

Route::get('/', [TrainingController::class, 'index'])->name('training.index');
Route::view('/latihan-lengkap', 'training')->name('training.full');

Route::middleware('guest')->group(function () {
    Route::view('/login', 'login')->name('login');
    Route::post('/login', [SessionController::class, 'store'])->middleware('throttle:5,1');
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [SessionController::class, 'destroy'])->name('logout');
    Route::get('/produk', [ProductController::class, 'index'])->name('products');
    // Same-origin JSON endpoints share the browser session and CSRF protection.
    Route::apiResource('api/products', ProductController::class);
});
