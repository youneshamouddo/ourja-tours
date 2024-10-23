@extends('layouts.dashboard')
@section('content')
<div class="mx-0 d-flex justify-content-around">
    @if (count($options)>0)
        @foreach ($options as $option)
        <div class="card shadow mb-4 w-25  ">
        
            <div
                class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
                <h6 class="m-0 font-weight-bold text-primary">{{$option->name}}</h6>
                <div class="dropdown no-arrow">
                    <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink"
                        data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                        <i class="fas fa-ellipsis-v fa-sm fa-fw text-gray-400"></i>
                    </a>
                    <div class="dropdown-menu dropdown-menu-right shadow animated--fade-in"
                        aria-labelledby="dropdownMenuLink">
                        <div class="dropdown-header">Actions:</div>
                        <a class="dropdown-item" href="{{route('options.edit',$option)}}">Update</a>
                        <form method="POST" action="{{route('options.delete',$option)}}">
                            @method('delete')
                            @csrf
                            <input type="submit" value="Delete" class="dropdown-item">
                        </form>
                        {{-- <div class="dropdown-divider"></div>
                        <a class="dropdown-item" href="#">Something else here</a> --}}
                    </div>
                </div>
            </div>
            
            <div class="card-body">
                <img class="img-fluid rounded border  border-3" src="{{asset("storage/".$option->img)}}" alt="voiture pic">
                <p class="text-center mt-2 ">{{$option->prix}}</p>
            </div>
        </div>
        @endforeach
    @else 
        <a href="{{route('options.create')}}" class="mt-3 btn btn-success">Add options supplementaires</a>
    @endif
   
    
</div>
@endsection

@section('title')
    All options supplementaires
@endsection