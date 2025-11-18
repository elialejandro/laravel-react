<?php

use App\Http\Controllers\Management\SchoolsController as SchoolsManagementController;
use App\Http\Controllers\SchoolsController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth'])->group(function () {

    Route::get('schools', [SchoolsController::class, 'index'])
        ->name('schools.index');

    Route::post('schools', [SchoolsController::class, 'store'])
        ->name('schools.store');

    Route::get('schools/search', [SchoolsController::class, 'search'])
        ->name('schools.search');

    Route::prefix('management')->group(function () {
       Route::get('schools', [SchoolsManagementController::class, 'index'])
            ->name('management.schools.index');
    });

});
