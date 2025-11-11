<?php

use App\Http\Controllers\Management\SchoolsController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth'])->group(function () {

    Route::prefix('management')->group(function () {
       Route::get('schools', [SchoolsController::class, 'index'])
            ->name('management.schools.index');
    });

});
