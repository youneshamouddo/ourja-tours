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
            <h1 class="display-4">No admins</h1>
            <p class="lead">You are the only admin in ourja tours,<a href="{{route('admin.create')}}">add admin</a></p>
        </div>
    </div>
@endforelse

    
@endsection

@section('title')
    Espace Admin
@endsection