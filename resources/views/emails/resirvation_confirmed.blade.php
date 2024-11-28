<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Confirmation de réservation</title>
</head>
<body>
    <p>Bonjour {{ $clientName }},</p>
    <p>Nous sommes heureux de vous informer que votre réservation est confirmée.</p>
    <p>Voici les détails de votre réservation :</p>
    <ul>
        <li>Numéro de réservation : {{ $reservationDetails->id }}</li>
        <li>Date de début : {{ $reservationDetails->date_debut }}</li>
        <li>Date de fin : {{ $reservationDetails->date_fin }}</li>
        <li>Voiture : {{ $reservationDetails->voiture->marque->nom }} {{ $reservationDetails->voiture->modele }}</li>
    </ul>
    <p>Merci d'avoir choisi notre service.</p>
    <p>Cordialement,</p>
    <p>L'équipe de réservation</p>
</body>
</html>
