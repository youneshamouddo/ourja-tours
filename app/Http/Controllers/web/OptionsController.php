<?php

namespace App\Http\Controllers\web;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Requests\OptionsRequest;
use App\Models\Option_supplementaire;
use App\Http\Requests\OptionsUpdateRequest;

class OptionsController extends Controller
{
    public function __construct()
    {
       
    }
    public function index(){
        $options = Option_supplementaire::all();
        return view('option_supplementaires.index',compact('options'));
    }
    public function create(){
        return view('option_supplementaires.create');
    }
    public function store(OptionsRequest $request){
        $formfields = $request->validated();
        
        if ($request->hasFile('img')) {
            $formfields['img'] = $request->file('img')->store('images', 'public');
        }
        
        Option_supplementaire::create($formfields);
        return redirect()->route('options.index')->with('succes','option added succesfully');
    }
    public function edit(Option_supplementaire $option){
        return view('option_supplementaires.edit',compact('option'));
    }
    public function update(Option_supplementaire $option,OptionsUpdateRequest $request){
        $formfields = $request->validated();
        if ($request->hasFile('img')) {
            $formfields['img'] = $request->file('img')->store('images', 'public');
        }
        $option->fill($formfields)->save();
        return redirect()->route('options.index')->with('succes','option updated succesfully');;

    }
    public function destroy(Option_supplementaire $option){
        $option->delete();
        return redirect()->route('options.index')->with('succes','option deleted succesfully');
    }
}
