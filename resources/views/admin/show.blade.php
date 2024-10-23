@extends('layouts.dashboard')
@section('content')
<div class="container mt-4 ">
    <div>
        <h3 class="d-inline text-dark">nom:</h3>
        <p class="d-inline font-weight-bold ml-3">{{Auth::user()->nom}}</p>

    </div>
   <div class="mt-3">
        <h3 class="text-dark d-inline">prenom:</h3>
        <p class=" d-inline font-weight-bold ml-3">{{Auth::user()->prenom}}</p>
   </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">email:</h3>
        <p class="d-inline font-weight-bold ml-3">{{Auth::user()->email}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">created at:</h3>
        <p class="d-inline font-weight-bold ml-3">{{Auth::user()->created_at->format('d/m/Y')}}</p>
    </div>
    <div class="mt-3">
        <h3 class="d-inline text-dark">updated at:</h3>
        <p class="d-inline font-weight-bold ml-3">{{Auth::user()->updated_at->format('d/m/Y')}}</p>
    </div>

    <div class="container mt-4 d-flex">
   
        <a href="{{route('admin.edit')}}" class="btn btn-warning">Update Your Profile</a>
       
       
            
        <button  href="#" data-toggle="modal" data-target="#deleteModal" class="ml-3 btn btn-danger">Delete Your Profile</button>
       
    </div>
</div>

@endsection
@section('title')
Profile : {{ Auth::user()->prenom  }} {{ Auth::user()->nom  }}
@endsection
