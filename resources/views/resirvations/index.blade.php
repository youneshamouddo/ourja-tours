@extends('layouts.dashboard')
@section('content')
<div class="container mt-4">
    

    @forelse ($voitures as $voiture)
        @if ($loop->first)
            <div class="form-group">
                <label for="clientTypeFilter">Filter by Client Type:</label>
                <select id="clientTypeFilter" class="form-control">
                    <option value="all">All</option>
                    <option value="particular">Particular</option>
                    <option value="company">Company</option>
                </select>
            </div>
            <div class="table-responsive">
                <table class="table table-bordered table-striped" id="clientTable">
                    <thead class="thead-dark">
                        <tr>
                            <th>Marque</th>
                            <th>Model</th>
                            <th>Client</th>
                            <th>Type</th>
                            <th>Date Debut</th>
                            <th>Date Fin</th>
                            <th>created at</th>
                            <th>statut</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
        @endif
        @foreach ($voiture->clients as $client)
                        <tr data-client-type="{{$client->type}}">
                            <td>{{$voiture->marque}}</td>
                            <td>{{$voiture->modele}}</td>
                            <td>{{$client->user->nom}} {{$client->user->prenom}}</td>
                            <td>{{$client->type}}</td>
                            <td>{{$client->pivot->date_debut}}</td>
                            <td>{{$client->pivot->date_fin}}</td>
                            <td>{{$client->pivot->created_at}}</td>
                            <td>{{$client->pivot->statut}}</td>
                            <td><a href="{{route('resirvations.show',$client->pivot->id)}}" class="btn btn-primary btn-sm" href="">More info</a></td>
                        </tr>
        @endforeach
        @if ($loop->last)
                    </tbody>
                </table>
            </div>
        @endif
    @empty
        <div class="row justify-content-center" style="height: 100vh;">
            <div class="col-md-6 text-center align-self-center">
                <h1 class="display-4">No Clients</h1>
                <p class="lead">No client at this time</p>
            </div>
        </div>
    @endforelse
</div>


<script>
    document.getElementById('clientTypeFilter').addEventListener('change', function() {
        var selectedType = this.value;
        var rows = document.querySelectorAll('#clientTable tbody tr');
    
        rows.forEach(function(row) {
            if (selectedType === 'all') {
                row.style.display = '';
            } else {
                if (row.getAttribute('data-client-type') === selectedType) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            }
        });
    });
</script>
@endsection

@section('title')
    resirvations
@endsection