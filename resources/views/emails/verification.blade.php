<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ourja Tours - Vérification de votre e-mail</title>
    <style>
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
        .content {
            text-align: left;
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
        <div class="content">
            <h1>Bienvenue sur Ourja Tours, {{ $user->prenom }} !</h1>
            <p>Veuillez cliquer sur le lien ci-dessous pour vérifier votre adresse e-mail :</p>
            <a href="{{ route('client.verify', $user->id) }}" class="btn">Vérifier mon e-mail</a>
            <p>Merci de rejoindre Ourja Tours. Nous sommes ravis de vous avoir parmi nous !</p>
        </div>
    </div>
</body>

</html>
