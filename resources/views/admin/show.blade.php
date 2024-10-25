@extends('layouts.dashboard')
@section('content')
<div class="modal fade" id="deleteModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
    <div class="modal-dialog" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="exampleModalLabel">Ready to Delete acoount?</h5>
                <button class="close" type="button" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">×</span>
                </button>
            </div>
            <div class="modal-body">Select "Delete" below if you are ready to end your current session and delete your account.</div>
            <div class="modal-footer">
                <button class="btn btn-secondary" type="button" data-dismiss="modal">Cancel</button>
                <form class="ml-3" method="POST" action="{{ route('admin.destroyCurrentAdmin', Auth::user()->id) }}" style="display:inline;">
                    @method('delete')
                    @csrf
                    <input class="btn btn-danger" type="submit" value="delete">
                </form>
            </div>
        </div>
    </div>
</div>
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
