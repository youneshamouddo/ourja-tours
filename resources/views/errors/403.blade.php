<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Accès Refusé</title>
    <link href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="bg-light">
    <div class="container text-center d-flex justify-content-center align-items-center min-vh-100">
        <div class="row justify-content-center">
            <div class="col-md-11">
                <div class="card shadow-lg p-4">
                    <!-- Centered image -->
                    <div class="d-flex justify-content-center mb-4">
                        <img src="{{ asset('assets/img/logow PNG.png') }}" alt="logo location" class="img-fluid" style="max-width: 150px;">
                    </div>
                    <!-- Error message -->
                    <h3 class="text-danger">403 | Accès Refusé</h3>
                    <p class="lead">Vous n'avez pas la permission d'accéder à cette page.</p>
                    <p>Veuillez contacter l'administrateur pour obtenir les permissions nécessaires.</p>
                    <a href="javascript:history.back()" class="btn btn-primary mt-3">Retour à la page précédente</a>
                </div>
            </div>
        </div>
    </div>

    <!-- Optional Bootstrap JS (not required for the current functionality) -->
    <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.5.2/dist/umd/popper.min.js"></script>
    <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>
</body>
</html>
