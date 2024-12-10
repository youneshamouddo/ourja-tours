<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirmation de réservation</title>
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
        ul {
            margin-top: 10px;
        }
        li {
            margin-bottom: 8px;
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
            <p>Bonjour {{ $clientName }},</p>
            <p>Nous sommes heureux de vous informer que votre réservation est confirmée.</p>
            <p>Voici les détails de votre réservation :</p>
            <ul>
                <li><strong>Numéro de réservation :</strong> {{ $reservationDetails->id }}</li>
                <li><strong>Date de début :</strong> {{ $reservationDetails->date_debut }}</li>
                <li><strong>Date de fin :</strong> {{ $reservationDetails->date_fin }}</li>
                <li><strong>Voiture :</strong> {{ $reservationDetails->voiture->marque->nom }} {{ $reservationDetails->voiture->modele }}</li>
            </ul>
            <p>Merci d'avoir choisi notre service.</p>
            <p>Cordialement,</p>
            <p>L'équipe de réservation</p>
        </div>
    </div>
</body>

</html>
