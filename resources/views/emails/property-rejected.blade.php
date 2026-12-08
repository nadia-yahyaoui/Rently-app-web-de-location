<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: Arial, sans-serif; background-color: #f8fafc; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .header { background: #dc2626; color: white; padding: 30px; text-align: center; }
        .content { padding: 30px; color: #374151; }
        .reason-box { background: #fef2f2; border-left: 4px solid #dc2626; padding: 15px; margin: 20px 0; border-radius: 4px; }
        .button { display: inline-block; background: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 20px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 style="margin: 0;">❌ Annonce refusée</h1>
        </div>
        <div class="content">
            <p>Bonjour <strong>{{ $property->owner->name }}</strong>,</p>
            <p>Nous avons examiné votre annonce <strong>"{{ $property->title }}"</strong> et nous ne pouvons pas la publier pour le moment.</p>
            
            <div class="reason-box">
                <strong>Motif du refus :</strong><br>
                {{ $property->rejection_reason }}
            </div>
            
            <p>Vous pouvez corriger ces points et soumettre à nouveau votre annonce depuis votre tableau de bord.</p>
            <a href="{{ url('/owner/properties/' . $property->id . '/edit') }}" class="button">Modifier mon annonce</a>
            <p style="margin-top: 30px; font-size: 14px; color: #9ca3af;">L'équipe Rently</p>
        </div>
    </div>
</body>
</html>