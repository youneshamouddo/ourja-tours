@extends('layouts.dashboard')
@section('content')
<div class="modal fade" id="deleteMarque" tabindex="-1" role="dialog" aria-labelledby="deleteMarqueLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content border-0 shadow">
            <div class="modal-header bg-danger text-white">
                <h5 class="modal-title font-weight-bold" id="deleteMarqueLabel">Supprimer cette marque ?</h5>
                <button type="button" class="close text-white" data-dismiss="modal" aria-label="Fermer">
                    <span aria-hidden="true">×</span>
                </button>
            </div>
            <div class="modal-body">
                Êtes-vous sûr de vouloir supprimer cette marque ? Cette action est irréversible.
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-dismiss="modal">Annuler</button>
                <form class="delete-marque" method="POST">
                    @method('delete')
                    @csrf
                    <input type="submit" class="btn btn-danger" value="Supprimer">
                </form>
            </div>
        </div>
    </div>
</div>

<div class="mx-0 d-flex justify-content-around mb-5" > 
    <a href="{{route('marques.create')}}" class="mt-3 btn btn-success">Ajouter une marque</a>
</div>
<div class="mx-0 d-flex flex-wrap justify-content-around"> <!-- Use flex-wrap to allow wrapping -->
    @if (count($marques) > 0)
        @foreach ($marques as $marque)
            <div class="card shadow mb-4 w-25 m-2"> <!-- Add margin to the card for spacing -->
                <div class="card-header py-3 d-flex flex-row align-items-center justify-content-between">
                    <h6 class="m-0 font-weight-bold text-primary">
                        {{ $marque->nom }}
                    </h6>
                    <div class="dropdown no-arrow">
                        <a class="dropdown-toggle" href="#" role="button" id="dropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                            <i class="fas fa-ellipsis-v fa-sm fa-fw text-gray-400"></i>
                        </a>
                        <div class="dropdown-menu dropdown-menu-right shadow animated--fade-in" aria-labelledby="dropdownMenuLink">
                            <div class="dropdown-header">Options:</div>
                            <a class="dropdown-item" href="{{route('marques.edit', $marque)}}">Mettre à jour les informations du marque</a>
                            <a class="dropdown-item text-danger" data-base-url="{{ route('marques.delete', $marque->id ) }}"  href="#" data-toggle="modal" data-target="#deleteMarque">Supprimer la marque</a>
                            <div class="dropdown-divider"></div>
                            <a class="dropdown-item" href="{{route('voitures.index',$marque)}}">Afficher les voitures de cette marque.</a> 
                        </div>
                    </div>
                </div>

                <div class="card-body">
                    <img class="img-fluid rounded  custom-img-voiture" src="{{ asset('storage/' . $marque->image) }}" alt="l'image de la marque {{$marque->nom}}">
                </div>
            </div>
        @endforeach
    @endif
    
</div>

@endsection



@section('title')
    Parc de voiture
@endsection

@section('scripts')
    <script>
            
            let elements = document.querySelectorAll(".dropdown-item.text-danger");
            let form = document.querySelector(".delete-marque");
            elements.forEach((element) => {
                element.addEventListener("click", (e) => {
                    form.setAttribute("action", e.currentTarget.dataset.baseUrl);
                });
            });
            
    </script>
@endsection