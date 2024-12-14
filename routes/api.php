<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\api\AdminController;
use App\Http\Controllers\api\LoginController;
use App\Http\Controllers\api\PlaceController;
use App\Http\Controllers\api\ClientController;
use App\Http\Controllers\api\GammeController;
use App\Http\Controllers\api\MarqueController;
use App\Http\Controllers\api\VoitureController;
use App\Http\Controllers\api\RegisterController;
use App\Http\Controllers\api\ResirvationController;
use App\Http\Controllers\api\OptionSupplementaireController;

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
    Route::get('/', [MarqueController::class, 'index'])->name('index')->middleware('auth:sanctum');
    Route::get('/{marque}', [MarqueController::class, 'show'])->name('show')->middleware('auth:sanctum');
    Route::post('/', [MarqueController::class, 'store'])->name('store')->middleware('auth:sanctum');
    Route::put('/{marque}', [MarqueController::class, 'update'])->name('update')->middleware('auth:sanctum');
    Route::delete('/{marque}', [MarqueController::class, 'destroy'])->name('delete')->middleware('auth:sanctum');
});


Route::prefix('voitures')->name('voitures.')->group(function() {
    Route::get('/filters',[VoitureController::class,'getFilters'])->name('getFilters');
    Route::get('/all', [VoitureController::class, 'index'])->name('index');
    Route::get('/all/{marque}', [VoitureController::class, 'getVoituresByMarque'])->name('getVoituresByMarque')->middleware('auth:sanctum');
    Route::get('/{voiture}',[VoitureController::class, 'show'])->name('show')->middleware('auth:sanctum');
    Route::post('/', [VoitureController::class, 'store'])->name('store')->middleware('auth:sanctum');
    Route::put('/{voiture}',[VoitureController::class, 'update'])->name('update')->middleware('auth:sanctum');
    Route::delete('{voiture}',[VoitureController::class, 'destroy'])->name('destroy')->middleware('auth:sanctum');
});
Route::prefix('options_supplementaire')->name('options_supplementaire.')->group(function() {
    Route::get('/', [OptionSupplementaireController::class, 'index'])->name('index')->middleware('auth:sanctum');
    Route::get('/{options_supplementaire}',[OptionSupplementaireController::class, 'show'])->name('show')->middleware('auth:sanctum');
    Route::post('/', [OptionSupplementaireController::class, 'store'])->name('store')->middleware('auth:sanctum');
    Route::put('/{options_supplementaire}',[OptionSupplementaireController::class, 'update'])->name('update')->middleware('auth:sanctum');
    Route::delete('/{options_supplementaire}',[OptionSupplementaireController::class, 'destroy'])->name('destroy')->middleware('auth:sanctum');
});
 

Route::post('/login/admin',[LoginController::class,'loginAdmin'])->name('loginAdmin');
Route::post('/logout/admin',[LoginController::class,'logoutAdmin'])->name('logoutAdmin');
Route::post('/logout',[LoginController::class,'logoutClient'])->name('logoutClient');
Route::post('/login',[LoginController::class,'loginClient'])->name('loginClient');
Route::put('/admin/update',[AdminController::class,'update'])->name('admin.update')->middleware('auth:sanctum');

Route::post('/register',[RegisterController::class,'registerClient'])->name('registerClient');

Route::prefix('resirvations')->name('resirvations')->group(function(){
    Route::get('/client',[ResirvationController::class , 'getResirvationsClients'])->name('getResirvationsClients')->middleware('auth:sanctum');
    Route::put('/change_statut/{resirvation}',[ResirvationController::class,'changeStatut'])->name('changeStatut')->middleware('auth:sanctum');
    Route::get('/',[ResirvationController::class,'index'])->name('index')->middleware('auth:sanctum');
    Route::get('/{resirvation}',[ResirvationController::class,'show'])->name('show')->middleware('auth:sanctum');
    Route::post('/',[ResirvationController::class,'store'])->name('store')->middleware('auth:sanctum');

});

Route::prefix('clients')->name('clients')->group(function(){
    Route::get('/auth',[ClientController::class,'userClient'])->name('userClient')->middleware('auth:sanctum');
    Route::get('/',[ClientController::class,'index'])->name('index')->middleware('auth:sanctum');
    Route::get('/{client}',[ClientController::class,'show'])->name('show')->middleware('auth:sanctum');
    Route::put('/',[ClientController::class,'update'])->name('update')->middleware('auth:sanctum');
    Route::delete('/by_admin/{client}',[ClientController::class,'deleteByAdmin'])->name('deleteByAdmin')->middleware('auth:sanctum');
    Route::delete('/',[ClientController::class,'destroy'])->name('destroy')->middleware('auth:sanctum');
    Route::post('/contact',[ClientController::class,'sendMessage'])->name('sendMessage');
   
});


Route::prefix('places')->name('places')->group(function(){
    Route::get('/',[PlaceController::class,'index'])->name('index');
    Route::get('/{place}',[PlaceController::class,'show'])->name('show');
    Route::post('/',[PlaceController::class,'store'])->name('store')->middleware('auth:sanctum');
    Route::put('/{place}',[PlaceController::class,'update'])->name('update')->middleware('auth:sanctum');
});

Route::prefix('gammes')->name('gammes')->group(function(){
    Route::get('/',[GammeController::class,'index'])->name('index')->middleware('auth:sanctum');
    Route::post('/',[GammeController::class,'store'])->name('store')->middleware('auth:sanctum');
    Route::put('/{gamme}',[GammeController::class,'update'])->name('update')->middleware('auth:sanctum');
    Route::delete('/{gamme}',[GammeController::class,'destroy'])->name('destroy')->middleware('auth:sanctum');
});


Route::post('/search-email',[LoginController::class,'resetPassword'])->name('resetPassword');

