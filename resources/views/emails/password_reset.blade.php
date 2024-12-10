<!DOCTYPE html>
<html lang="fr">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Réinitialiser le mot de passe</title>
  <style>
    /* Simple inline CSS for email compatibility */
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
      background-color: #f4f4f4;
    }

    .container {
      width: 100%;
      max-width: 600px;
      margin: 0 auto;
      background-color: #fff;
      padding: 20px;
    }

    .header {
      text-align: center;
      margin-bottom: 20px;
    }

    .title {
      font-size: 24px;
      font-weight: bold;
      color: #e53935; /* Red color */
    }

    .content {
      text-align: center;
      margin-bottom: 20px;
    }

    .content p {
      font-size: 16px;
      color: #333;
    }

    .btn {
      background-color: #e53935;
      color: #fff;
      padding: 12px 20px;
      text-decoration: none;
      font-size: 18px;
      border-radius: 4px;
      display: inline-block;
    }

    .btn:hover {
      background-color: #d32f2f;
      color: white;
    }
  </style>
</head>

<body>
  <div class="container">
    <div class="header">
      <!-- Replace image with title -->
      <div class="title">Ourja Tours</div>
    </div>
    <div class="content">
      <h4>Bonjour,</h4>
      <p>Vous avez demandé à réinitialiser votre mot de passe. Cliquez sur le lien ci-dessous pour réinitialiser votre mot de passe :</p>
      <a href="{{ route('editPassword', $token) }}" class="btn">Réinitialiser mon mot de passe</a>
    </div>
  </div>
</body>

</html>
