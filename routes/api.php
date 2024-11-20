<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\api\MarqueController;
use App\Http\Controllers\api\VoitureController;


/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
//     return $request->user();
// });


Route::prefix('voitures/marques')->name('marques.')->group(function() {
    Route::get('/', [MarqueController::class, 'index'])->name('index');
    Route::post('/', [MarqueController::class, 'store'])->name('store');
    Route::put('/{marque}', [MarqueController::class, 'update'])->name('update');
    Route::delete('/{marque}', [MarqueController::class, 'destroy'])->name('delete');
});


Route::prefix('voitures')->name('voitures.')->group(function() {
    Route::get('/all/{marque?}', [VoitureController::class, 'index'])->name('index');
    Route::get('/{voiture}',[VoitureController::class, 'show'])->name('show');
    Route::post('/{marque}', [VoitureController::class, 'store'])->name('store');
    Route::put('/{voiture}',[VoitureController::class, 'update'])->name('update');
    Route::delete('{voiture}',[VoitureController::class, 'destroy'])->name('destroy');
});