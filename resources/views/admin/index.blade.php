@extends('layouts.dashboard')
@section('content')
@forelse ($admins as $admin)
    @if ($loop->first)
        <div class="table-responsive">
            <table class="table table-bordered table-striped">
                <thead class="thead-dark">
                    <tr>
                        <th class="bg-white border-0"></th>
                        @foreach ($permissions as $permission)
                            <th>{{$permission->title}}</th>
                        @endforeach
                        
                    </tr>
                </thead>
                <tbody>
    @endif
                    <tr>
                        <td>
                            <a href="{{route('admin.showOtherAdmin',$admin)}}">
                                {{ "$admin->nom $admin->prenom"}}
                            </a>
                        </td>
                        @foreach ($permissions as $permission)
                            @if ($admin->permissions->contains($permission->id))
                                <td class="bg-success" ></td>
                            @else
                                <td class="bg-danger" ></td></td>
                            @endif
                        @endforeach
                    </tr>
    @if ($loop->last)
                </tbody>
            </table>
        </div>
    @endif
@empty
    <div class="row justify-content-center" style="height: 100vh;">
        <div class="col-md-6 text-center align-self-center">
            <h1 class="display-5">Aucun administrateur</h1>
            <p class="lead">
                Vous êtes le seul administrateur de Ourja Tours. 
                <a href="{{ route('admin.create') }}">Ajouter un administrateur</a>
            </p>
        </div>
    </div>
@endforelse

    
@endsection

@section('title')
    Espace Admin
@endsection