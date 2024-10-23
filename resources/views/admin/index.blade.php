@extends('layouts.dashboard')
@section('content')
@forelse ($admins as $admin)
    @if ($loop->first)
        <div class="table-responsive">
            <table class="table table-bordered table-striped">
                <thead class="thead-dark">
                    <tr>
                        <th>Nom</th>
                        <th>Prenom</th>
                        <th>Email</th>
                        <th>Created At</th>
                        <th>Updated At</th>
                        
                    </tr>
                </thead>
                <tbody>
    @endif
                    <tr>
                        <td>{{ $admin->nom }}</td>
                        <td>{{ $admin->prenom }}</td>
                        <td>{{ $admin->email }}</td>
                        <td>{{ $admin->created_at->format('d/m/Y') }}</td>
                        <td>{{ $admin->updated_at->format('d/m/Y') }}</td>
                        
                    </tr>
    @if ($loop->last)
                </tbody>
            </table>
        </div>
    @endif
@empty
    <div class="row justify-content-center" style="height: 100vh;">
        <div class="col-md-6 text-center align-self-center">
            <h1 class="display-4">No admins</h1>
            <p class="lead">You are the only admin in ourja tours,<a href="{{route('admin.create')}}">add admin</a></p>
        </div>
    </div>
@endforelse

    
@endsection

@section('title')
    list admins
@endsection