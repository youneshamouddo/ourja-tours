<?php

use App\Http\Controllers\api\ClientController;
use App\Http\Controllers\api\LoginController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\api\MarqueController;
use App\Http\Controllers\api\OptionSupplementaireController;
use App\Http\Controllers\api\RegisterController;
use App\Http\Controllers\api\ResirvationController;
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

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});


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
Route::prefix('options_supplementaire')->name('options_supplementaire.')->group(function() {
    Route::get('/', [OptionSupplementaireController::class, 'index'])->name('index');
    Route::get('/{options_supplementaire}',[OptionSupplementaireController::class, 'show'])->name('show');
    Route::post('/', [OptionSupplementaireController::class, 'store'])->name('store');
    Route::put('/{options_supplementaire}',[OptionSupplementaireController::class, 'update'])->name('update');
    Route::delete('/{options_supplementaire}',[OptionSupplementaireController::class, 'destroy'])->name('destroy');
});


Route::post('/login/admin',[LoginController::class,'loginAdmin'])->name('loginAdmin');
Route::post('/logout/admin',[LoginController::class,'logoutAdmin'])->name('logoutAdmin');

Route::post('/register',[RegisterController::class,'registerClient'])->name('registerClient');

Route::prefix('resirvations')->name('resirvations')->group(function(){
    Route::put('/change_statut/{resirvation}',[ResirvationController::class,'changeStatut'])->name('changeStatut');
    Route::get('/',[ResirvationController::class,'index'])->name('index');
    Route::get('/{resirvation}',[ResirvationController::class,'show'])->name('show');
    Route::post('/',[ResirvationController::class,'store'])->name('store');
});

Route::prefix('clients')->name('clients')->group(function(){
    Route::get('/',[ClientController::class,'index'])->name('index');
    Route::get('/{client}',[ClientController::class,'show'])->name('show');
});
