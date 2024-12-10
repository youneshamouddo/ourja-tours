<!DOCTYPE html>
<html lang="fr">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Informations de Contact</title>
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
      text-align: left;
      margin-bottom: 20px;
    }

    .content p {
      font-size: 16px;
      color: #333;
      margin: 8px 0;
    }

  </style>
</head>

<body>
  <div class="container">
    <div class="header">
      <!-- Title or logo -->
      <div class="title">Ourja Tours</div>
    </div>
    <div class="content">
      <h4>Bonjour,</h4>
      <p><strong>Téléphone:</strong> {{ $messageContent['phone'] }}</p>
      <p><strong>Email:</strong> {{ $messageContent['email'] }}</p>
      <p><strong>Prénom:</strong> {{ $messageContent['firstName'] }}</p>
      <p><strong>Nom de famille:</strong> {{ $messageContent['lastName'] }}</p>
      <p><strong>Message:</strong> {{ $messageContent['message'] }}</p>
    </div>
  </div>
</body>

</html>
