<?php

use App\Http\Controllers\api\LoginController;
use App\Http\Controllers\api\RegisterController;
use Illuminate\Support\Facades\Route;
// use App\Http\Controllers\web\AdminController;
// use App\Http\Controllers\web\ClientController;
// use App\Http\Controllers\web\OptionsController;
// use App\Http\Controllers\web\VoituresController;
// use App\Http\Controllers\web\FournisseursController;
// use App\Http\Controllers\web\MarquesController;
// use App\Http\Controllers\web\TransactionsController;
// use App\Http\Controllers\web\VoitureResirvationsController;

// Route::get('/dashboard', fn() => redirect()->route('marques.index'));
// Route::view('/about', 'pages.about');
// Route::view('/contact', 'pages.contact');
// Route::get('/',[ClientController::class,'index'])->name('client.index');



// Route::prefix('fournisseurs')->name('fournisseurs.')->group(function() {
//     Route::get('show/{fournisseur}', [FournisseursController::class, 'show'])->name('show');
//     Route::get('create', [FournisseursController::class, 'create'])->name('create');
//     Route::post('store', [FournisseursController::class, 'store'])->name('store');
//     Route::get('{fournisseur}/edit', [FournisseursController::class, 'edit'])->name('edit');
//     Route::put('update/{fournisseur}', [FournisseursController::class, 'update'])->name('update');
//     Route::delete('delete/{fournisseur}', [FournisseursController::class, 'destroy'])->name('delete');
// });


// Route::prefix('fournisseurs/transactions')->name('transactions.')->group(function() {
//     Route::get('/', [TransactionsController::class, 'index'])->name('index')->can('access-fournisseur');;
//     Route::get('create/{id?}', [TransactionsController::class, 'create'])->name('create');
//     Route::post('store', [TransactionsController::class, 'store'])->name('store');
//     Route::get('{transaction}/edit', [TransactionsController::class, 'edit'])->name('edit');
//     Route::put('update/{transaction}', [TransactionsController::class, 'update'])->name('update');
//     Route::delete('delete/{transaction}', [TransactionsController::class, 'destroy'])->name('delete');
// });


// Route::prefix('voitures/marques')->name('marques.')->group(function() {
//     Route::get('/', [MarquesController::class, 'index'])->name('index');
//     Route::get('creer', [MarquesController::class, 'create'])->name('create');
//     Route::post('enregistrer', [MarquesController::class, 'store'])->name('store');
//     Route::get('{marque}/modifier', [MarquesController::class, 'edit'])->name('edit');
//     Route::put('mise_a_jour/{marque}', [MarquesController::class, 'update'])->name('update');
//     Route::delete('supprimer/{marque}', [MarquesController::class, 'destroy'])->name('delete');
// });


// Route::prefix('voitures')->name('voitures.')->group(function() {
//     Route::get('{marque}', [VoituresController::class, 'index'])->name('index');
//     Route::get('{marque}/creer', [VoituresController::class, 'create'])->name('create');
//     Route::get('afficher/{marque}/{voiture}', [VoituresController::class, 'show'])->name('show');
//     Route::post('{marque}/enregistrer', [VoituresController::class, 'store'])->name('store');
//     Route::get('{marque}/{voiture}/modifier', [VoituresController::class, 'edit'])->name('edit');
//     Route::put('mise_a_jour/{marque}/{voiture}', [VoituresController::class, 'update'])->name('update');
//     Route::delete('supprimer/{marque}/{voiture}', [VoituresController::class, 'destroy'])->name('delete');
// });


// Route::prefix('option_supplementaires')->name('options.')->group(function() {
//     Route::get('/', [OptionsController::class, 'index'])->name('index');
//     Route::get('create', [OptionsController::class, 'create'])->name('create');
//     Route::post('store', [OptionsController::class, 'store'])->name('store');
//     Route::get('{option}/edit', [OptionsController::class, 'edit'])->name('edit');
//     Route::put('update/{option}', [OptionsController::class, 'update'])->name('update');
//     Route::delete('delete/{option}', [OptionsController::class, 'destroy'])->name('delete');
// });


// Route::prefix('admins')->name('admin.')->group(function() {
//     Route::get('create', [AdminController::class, 'create'])->name('create');
//     Route::post('store', [AdminController::class, 'store'])->name('store');
//     Route::get('login', [AdminController::class, 'showLogin'])->name('showLogin');
//     Route::post('login', [AdminController::class, 'login'])->name('login');
//     Route::post('logout', [AdminController::class, 'logout'])->name('logout');
//     Route::get('/', [AdminController::class, 'showAdmins'])->name('showAdmins');
//     Route::get('profile', [AdminController::class, 'showAdmin'])->name('show');
//     Route::get('{admin}', [AdminController::class, 'showOtherAdmin'])->name('showOtherAdmin');
//     Route::delete('profile/delete/{admin}', [AdminController::class, 'destroy'])->name('deleteAdmin');
//     Route::get('{admin}/edit', [AdminController::class, 'edit'])->name('edit');
//     Route::put('update/{admin}', [AdminController::class, 'update'])->name('update');
// });


// Route::prefix('clients')->name('clients.')->group(function() {
//     Route::get('/', [AdminController::class, 'showClients'])->name('showClients');
//     Route::delete('delete/{client}', [AdminController::class, 'destroy'])->name('delete');
//     Route::get('{user}', [AdminController::class, 'showClient'])->name('client');
// });


// Route::prefix('client')->name('client.')->group(function() {
//     Route::get('/', [ClientController::class, 'index'])->name('index');
//     Route::get('login', [ClientController::class, 'showLogin'])->name('showLogin');
//     Route::post('login', [ClientController::class, 'login'])->name('login');
//     Route::get('register', [ClientController::class, 'showRegister'])->name('showRegister');
//     Route::post('register', [ClientController::class, 'register'])->name('register');
//     Route::post('logout', [ClientController::class, 'logout'])->name('logout');
//     Route::get('voiture/{voiture}', [ClientController::class, 'showVoiture'])->name('showVoiture');
//     Route::get('profile', [ClientController::class, 'profile'])->name('profile');
//     Route::get('{user}/edit', [ClientController::class, 'edit'])->name('edit');
//     Route::put('update/{user}', [ClientController::class, 'update'])->name('update');
//     Route::delete('delete/{user}', [ClientController::class, 'destroy'])->name('delete');
//     Route::get('rent/{voiture}', [ClientController::class, 'rentShow'])->name('rentShow');
//     Route::post('rent/{voiture}', [ClientController::class, 'rent'])->name('rent');
// });


// Route::prefix('resirvations')->name('resirvations.')->group(function() {
//     Route::get('/', [VoitureResirvationsController::class, 'index'])->name('index');
//     Route::get('show/{id}', [VoitureResirvationsController::class, 'show'])->name('show');
//     Route::patch('statut/{resirvation}', [VoitureResirvationsController::class, 'chageStatut'])->name('statut');
// });


Route::get('verify-email/{user}',[RegisterController::class,'verify'])->name('client.verify');
Route::get('reset-password/{token}',[LoginController::class,'editPassword'])->name('editPassword');
Route::post('reset-password',[LoginController::class,'updatePassword'])->name('updatePassword');