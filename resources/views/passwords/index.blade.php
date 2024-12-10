<!DOCTYPE html>
<html lang="fr">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Réinitialiser le mot de passe</title>
  <!-- Bootstrap CSS CDN -->
  <link href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css" rel="stylesheet">
  <!-- Custom CSS (optional) -->
  <style>
    .alert {
      display: none;
    }
  </style>
</head>

<body>
  <div class="container my-5">
    <div class="row justify-content-center">
      <div class="col-lg-6 col-md-8">
        <div class="card shadow-lg border-0">
          <div class="card-body p-4">
            <div class="text-center">
              @if(isset($error))
                <h1 class="text-danger">{{ $error }}</h1>
              @else
                <h1 class="h4 text-gray-900 mb-4">Réinitialiser le mot de passe</h1>

                <!-- Display validation errors -->
                @if ($errors->any())
                  <div class="alert alert-danger">
                    <ul>
                      @foreach ($errors->all() as $error)
                        <li>{{ $error }}</li>
                      @endforeach
                    </ul>
                  </div>
                @endif

                <form action="{{ route('updatePassword') }}" method="POST" id="resetPasswordForm">
                  @csrf
                  <input type="hidden" name="token" value="{{ $token }}">

                  <div class="form-group">
                    <input type="password" name="password" id="password" class="form-control" required placeholder="Nouveau mot de passe" minlength="6">
                    <small id="passwordHelp" class="form-text text-muted">Le mot de passe doit contenir au moins 6 caractères.</small>
                  </div>

                  <div class="form-group">
                    <input type="password" name="password_confirmation" id="password_confirmation" class="form-control" required placeholder="Confirmer le mot de passe">
                  </div>

                  <button type="submit" class="btn btn-danger btn-block">Réinitialiser le mot de passe</button>
                </form>

                <!-- Error Messages -->
                <div id="passwordError" class="alert alert-danger mt-3" role="alert">
                  Le mot de passe doit contenir au moins 6 caractères.
                </div>

                <div id="passwordMatchError" class="alert alert-danger mt-3" role="alert">
                  Les mots de passe ne correspondent pas.
                </div>
              @endif
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Bootstrap JS and dependencies -->
  <script src="https://code.jquery.com/jquery-3.5.1.slim.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.5.4/dist/umd/popper.min.js"></script>
  <script src="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/js/bootstrap.min.js"></script>

  <!-- Custom JavaScript Validation -->
  <script>
    document.getElementById('resetPasswordForm').addEventListener('submit', function(event) {
      const password = document.getElementById('password').value;
      const password_confirmation = document.getElementById('password_confirmation').value;
      const passwordError = document.getElementById('passwordError');
      const passwordMatchError = document.getElementById('passwordMatchError');

      // Check if password is at least 6 characters long
      if (password.length < 6) {
        event.preventDefault(); // Prevent form submission
        passwordError.style.display = 'block'; // Show error message
      } else {
        passwordError.style.display = 'none'; // Hide error message
      }

      // Check if passwords match
      if (password !== password_confirmation) {
        event.preventDefault(); // Prevent form submission
        passwordMatchError.style.display = 'block'; // Show password mismatch error
      } else {
        passwordMatchError.style.display = 'none'; // Hide mismatch error if passwords match
      }
    });
  </script>
</body>

</html>
