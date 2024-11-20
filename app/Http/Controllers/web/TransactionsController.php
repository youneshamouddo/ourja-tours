<?php

namespace App\Http\Controllers\web;

use App\Models\Fournisseur;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use App\Http\Requests\TransactionRequest;

class TransactionsController extends Controller
{
    public function __construct()
    {
        $this->middleware(['auth', 'admin','can:access-fournisseur']);
    }
    public function index(Request $request){
        $transactions = Fournisseur::select('fournisseurs.*', DB::raw('COUNT(f2.id) AS count'), DB::raw('SUM(f2.price) AS total'))
            ->Join('transactions AS f2', 'fournisseurs.id', '=', 'f2.fournisseur_id')
            ->groupBy('fournisseurs.id')
            ->get();
           
        return view('transactions.index',compact('transactions'));
    }
    public function create($id = null){
        if($id){
            $fournisseurs = Fournisseur::findOrFail($id);
            $fournisseurs = [$fournisseurs];
        }
        else {
            $fournisseurs = Fournisseur::all();
        }
        if(!count($fournisseurs)>0){
            return redirect()->route('fournisseurs.create');
        }
        return view('transactions.create',compact('fournisseurs','id'));
    }
    public function store(TransactionRequest $request){
        $transaction = Transaction::create($request->validated());
        return redirect()->route('transactions.index')->with('succes',"La transaction a été ajoutée avec succès au fournisseur"." ".$transaction->fournisseur->name);
    }
    public function edit(Transaction $transaction){
        return view('transactions.edit',compact('transaction'));
    }
    public function update(Transaction $transaction,TransactionRequest $request){
        $transaction->fill($request->validated())->save();
        return redirect()->route('fournisseurs.show',$transaction->fournisseur->id)->with('succes','Transaction mise à jour avec succès');
    }
    public function destroy(Transaction $transaction){
        $transaction->delete();
        return redirect()->route('fournisseurs.show',$transaction->fournisseur->id)->with('succes','Transaction supprimée avec succès du fournisseur'.' '.$transaction->fournisseur->name);
    }


}
