@extends('layouts.dashboard')
@section('content')
@if (count($transactions)>0)
<div class="table-responsive">
   
        <table class="table table-bordered" id="dataTable" width="100%" cellspacing="0">
            <thead>
                <tr>
                    <th>Fournisseur</th>
                    <th>Nom</th>
                    <th>Total Prix</th>
                    <th>Transactions</th>
                
                </tr>
            </thead>
        
            <tbody>
                @foreach ($transactions as $transaction)
                    <tr>
                        <td>{{$transaction->fournisseurs}}</td>
                        <td><a href="{{route('fournisseurs.show',$transaction->id)}}">{{$transaction->name}}</a></td>
                        <td>{{$transaction->total}}</td>
                        <td>{{$transaction->count}}</td>
                        
                    </tr>
                @endforeach
            </tbody>
        </table>
</div>
    @else
    <div class="container">
        <div class="row justify-content-center" style="height: 100vh;">
            <div class="col-md-6 text-center align-self-center">
                <h1 class="display-4">No Data</h1>
                <p class="lead">No data available,<a href="{{route('transactions.create')}}">add transiction</a></p>
                
            </div>
         </div>
    </div>
    @endif

@endsection

@section('title')
    All Transactions
@endsection

@section('style')
    #007bff
@endsection