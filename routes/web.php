<?php

use App\Http\Controllers\TrainingController;
use Illuminate\Support\Facades\Route;

Route::get('/', [TrainingController::class, 'index'])->name('training.index');
