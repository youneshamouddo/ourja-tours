<?php


use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\OptionsController;
use App\Http\Controllers\VoituresController;
use App\Http\Controllers\FournisseursController;
use App\Http\Controllers\MarquesController;
use App\Http\Controllers\TransactionsController;
use App\Http\Controllers\VoitureResirvationsController;


/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::get('/dashboard', function () {
    return redirect()->route('marques.index');
});
Route::get('/about', function () {
    return view('pages.about');
});
Route::get('/contact', function () {
    return view('pages.contact');
});

Route::get('/fournisseurs/show/{fournisseur}',[FournisseursController::class,'show'])->name('fournisseurs.show');
Route::get('/fournisseurs/create',[FournisseursController::class,'create'])->name('fournisseurs.create');
Route::post('/fournisseurs/store',[FournisseursController::class,'store'])->name('fournisseurs.store');
Route::get('/fornisseurs/{fournisseur}/edit',[FournisseursController::class,'edit'])->name('fournisseurs.edit');
Route::put('/fornisseurs/update/{fournisseur}',[FournisseursController::class,'update'])->name('fournisseurs.update');
Route::delete('/fornisseurs/delete/{fournisseur}',[FournisseursController::class,'destroy'])->name('fournisseurs.delete');

Route::get('/fournisseurs/transactions',[TransactionsController::class,'index'])->name('transactions.index');
Route::get('/fournisseurs/transactions/create/{id?}',[TransactionsController::class,'create'])->name('transactions.create');
Route::post('/fournisseurs/transactions/store',[TransactionsController::class,'store'])->name('transactions.store');
Route::get('/fournisseurs/transactions/{transaction}/edit',[TransactionsController::class,'edit'])->name('transactions.edit');
Route::put('/fournisseurs/transactions/update/{transaction}',[TransactionsController::class,'update'])->name('transactions.update');
Route::delete('/fournisseurs/transactions/delete/{transaction}',[TransactionsController::class,'destroy'])->name('transactions.delete');

Route::get('/voitures/marques',[MarquesController::class,'index'])->name('marques.index');
Route::get('/voitures/marques/creer',[MarquesController::class,'create'])->name('marques.create');
Route::post('/voitures/marques/enregistrer',[MarquesController::class,'store'])->name('marques.store');
Route::get('/voitures/marques/{marque}/modifier',[MarquesController::class,'edit'])->name('marques.edit');
Route::put('/voitures/marques/mise_a_jour/{marque}',[MarquesController::class,'update'])->name('marques.update');
Route::delete('/voitures/marques/supprimer/{marque}',[MarquesController::class,'destroy'])->name('marques.delete');

Route::get('/voitures/{marque}',[VoituresController::class,'index'])->name('voitures.index');
Route::get('/voitures/{marque}/creer',[VoituresController::class,'create'])->name('voitures.create');
Route::get('/voitures/afficher/{marque}/{voiture}',[VoituresController::class,'show'])->name('voitures.show');
Route::post('/voitures/{marque}/enregistrer',[VoituresController::class,'store'])->name('voitures.store');
Route::get('/voitures/{marque}/{voiture}/modifier',[VoituresController::class,'edit'])->name('voitures.edit');
Route::put('/voitures/mise_a_jour/{marque}/{voiture}',[VoituresController::class,'update'])->name('voitures.update');
Route::delete('/voitures/supprimer/{marque}/{voiture}',[VoituresController::class,'destroy'])->name('voitures.delete');



Route::get('/option_supplementaires',[OptionsController::class,'index'])->name('options.index');
Route::get('/option_supplementaires/create',[OptionsController::class,'create'])->name('options.create');
Route::post('/option_supplementaires/store',[OptionsController::class,'store'])->name('options.store');
Route::get('/option_supplementaires/{option}/edit',[OptionsController::class,'edit'])->name('options.edit');
Route::put('/option_supplementaires/update/{option}',[OptionsController::class,'update'])->name('options.update');
Route::delete('/option_supplementaires/delete/{option}',[OptionsController::class,'destroy'])->name('options.delete');

Route::get('/admin/create',[AdminController::class,'create'])->name('admin.create');
Route::post('/admin/store',[AdminController::class,'store'])->name('admin.store');
Route::get('/admin/login',[AdminController::class,'showLogin'])->name('admin.showLogin');
Route::post('/admin/login',[AdminController::class,'login'])->name('admin.login');
Route::post('/admin/logout',[AdminController::class,'logout'])->name('admin.logout');
Route::get('/admins',[AdminController::class,'showAdmins'])->name('admin.showAdmins');
Route::get('/admins/profile',[AdminController::class,'showAdmin'])->name('admin.show');
Route::get('/admins/{admin}',[AdminController::class,'showOtherAdmin'])->name('admin.showOtherAdmin');
Route::delete('/admins/profile/delete/{admin}',[AdminController::class,'destroyCurrentAdmin'])->name('admin.destroyCurrentAdmin');
Route::get('admin/edit',[AdminController::class,'edit'])->name('admin.edit');
Route::put('admin/update/{admin}',[AdminController::class,'update'])->name('admin.update');

Route::get('/clients',[AdminController::class,'showClients'])->name('clients.showClients');
Route::delete('/clients/delete/{client}',[AdminController::class,'destroy'])->name('clients.delete');
Route::get('/clients/{user}',[AdminController::class,'showClient'])->name('clients.client');


Route::get('/',[ClientController::class,'index'])->name('client.index');
Route::get('/login',[ClientController::class,'showLogin'])->name('client.showLogin');
Route::post('/login',[ClientController::class,'login'])->name('client.login');
Route::get('/register',[ClientController::class,'showRegister'])->name('client.showRegister');
Route::post('/register',[ClientController::class,'register'])->name('client.register');
Route::post('/logout',[ClientController::class,'logout'])->name('client.logout');
Route::get('/client/voiture/{voiture}',[ClientController::class,'showVoiture'])->name('client.showVoiture');
Route::get('/client/profile',[ClientController::class,'profile'])->name('client.profile');
Route::get('/client/{user}/edit',[ClientController::class,'edit'])->name('client.edit');
Route::put('/client/update/{user}',[ClientController::class,'update'])->name('client.update');
Route::delete('/client/delete/{user}',[ClientController::class,'destroy'])->name('client.delete');
Route::get('/client/rent/{voiture}',[ClientController::class,'rentShow'])->name('client.rentShow');
Route::post('/client/rent/{voiture}',[ClientController::class,'rent'])->name('client.rent');

Route::get('/resirvations',[VoitureResirvationsController::class,'index'])->name('resirvations.index');
Route::get('/resirvations/show/{id}', [VoitureResirvationsController::class, 'show'])->name('resirvations.show');
Route::patch('/resirvations/statut/{resirvation}', [VoitureResirvationsController::class, 'chageStatut'])->name('resirvations.statut');