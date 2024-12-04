<h1>Welcome to Our Platform, {{ $user->prenom }}!</h1>
<p>Please click the link below to verify your email address:</p>
<a href="{{ route('client.verify',$user->id) }}">Verify Email</a>
