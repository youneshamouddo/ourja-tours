@extends('layouts.dashboard')
@section('content')
<div class="container mt-4 ">
    <div>
        <h3 class="d-inline text-dark">Type:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$fournisseur->fournisseurs}}</p>

    </div>
   <div class="mt-3">
        <h3 class="text-dark d-inline">Nom:</h3>
        <p class=" d-inline font-weight-bold ml-3">{{$fournisseur->name}}</p>
   </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">Adresse:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$fournisseur->adresse}}</p>

    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">Téléphone:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$fournisseur->telephone}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">Contact:</h3>
        <p class="d-inline font-weight-bold ml-3">{{$fournisseur->contact}}</p>
    </div>
</div>

<div class="container mt-5">
    @if (count($fournisseur->transactions) > 0)
        <h3 class="text-dark">Fournisseur Transactions:</h3>
        <table class="mx-auto table table-bordered" id="dataTable" width="75%" cellspacing="0">
            <thead>
                <tr>
                    <th>Price</th>
                    <th>Created At</th>
                    <th  class="hidden-tr">Actions</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($fournisseur->transactions as $transaction)
                    <tr>
                        <td>{{$transaction->price}}</td>
                        <td>{{ \Carbon\Carbon::parse($transaction->created_at)->format('d/m/Y') }}</td>
                        <td>
                            <form action="{{route('transactions.edit', $transaction)}}" method="GET" style="display:inline;">
                                <button class="btn btn-primary btn-sm">Update</button>
                            </form>
                            <form method="POST" action="{{route('transactions.delete', $transaction)}}" style="display:inline;">
                                @method('delete')
                                @csrf
                                <button class="btn btn-danger btn-sm">Delete</button>
                            </form>
                        </td> 
                    </tr>
                @endforeach
            </tbody>
            
        </table>
    @else
        <p class="text-danger">This fournisseur has no transactions.</p>
        
    @endif
    <a href="{{route('transactions.create', $fournisseur)}}" class="mt-3 btn btn-success">Add Transaction for this Fournisseur</a>
</div>

<div class="container mt-4 d-flex">
   
    <a href="{{ route('fournisseurs.edit', $fournisseur) }}" class="btn btn-warning">Update Fournisseur</a>
   
    <form class="ml-3" method="POST" action="{{ route('fournisseurs.delete', $fournisseur) }}" style="display:inline;">
        @method('delete')
        @csrf
        <button class="btn btn-danger">Delete Fournisseur</button>
    </form>
</div>



@endsection
 
@section('title')
    Info fourniseur
@endsection

