@extends('layouts.dashboard')
@section('content')
<div class="container mt-4">
    

    @forelse ($clients as $client)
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
                            <th>Nom</th>
                            <th>Prenom</th>
                            <th>Email</th>
                            <th>Created At</th>
                            <th>Updated At</th>
                            <th>Client Type</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
        @endif
                        <tr data-client-type="{{ $client->client->type }}">
                            <td>{{ $client->nom }}</td>
                            <td>{{ $client->prenom }}</td>
                            <td><a href="{{route('clients.client',$client)}}">{{ $client->email }}</a></td>
                            <td>{{ $client->created_at->format('d/m/Y') }}</td>
                            <td>{{ $client->updated_at->format('d/m/Y') }}</td>
                            <td>{{ $client->client->type }}</td>
                            <td class="d-flex justify-content-center align-items-center">
                                <form method="POST" action="{{ route('clients.delete', $client) }}" style="display:inline;">
                                    @method('delete')
                                    @csrf
                                    <button class="btn btn-danger btn-sm">Delete</button>
                                </form>
                            </td>
                        </tr>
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



@endsection

@section('title')
    list clients
@endsection

@section('scripts')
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