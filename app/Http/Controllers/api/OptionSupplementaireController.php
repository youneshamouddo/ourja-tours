<?php

namespace App\Http\Controllers\api;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\OptionSupplementaire;
use PhpParser\Node\Scalar\MagicConst\Function_;
use App\Http\Requests\OptionSupplementaireRequest;

class OptionSupplementaireController extends Controller
{

    public function __construct()
    {
        $this->middleware('admin')->except(['index','show']);

        
    }

    public function index(){
        $options_supplementaire = OptionSupplementaire::all();
        return response()->json([
            'success' => true,
            'message' => 'Options supplémentaires récupérées avec succès.',
            'options' => $options_supplementaire
        ]);
    }

    public function show(OptionSupplementaire $options_supplementaire){
        return response()->json([
            'success' => true,
            'message' => 'option supplementaire fetched successfully',
            'option' => $options_supplementaire
        ]);
    }

    public function store(OptionSupplementaireRequest $request){
        $formfields = $request->validated();
        $options_supplementaire = OptionSupplementaire::create($formfields);
        return response()->json([
            'success' => true,
            'message' => "L'option supplementaire a été créée avec succès.",
            'option' => $options_supplementaire
        ]);
    }

    public function update(OptionSupplementaireRequest $request,OptionSupplementaire $options_supplementaire){
        $formfields = $request->validated();
        $options_supplementaire->fill($formfields)->save();
        return response()->json([
            'success' => true,
            'message' => "L'option supplementaire a été modifiée avec succès.",
            'option' => $options_supplementaire
        ], 200);
    }

    public function destroy(OptionSupplementaire $options_supplementaire){
        $options_supplementaire->delete();
        return response()->json([
            'success' => true,
            'message' => "L'option supplementaire a été supprimée avec succès.",
        ], 200);
    }


}
