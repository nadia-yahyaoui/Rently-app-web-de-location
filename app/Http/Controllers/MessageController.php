<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\Property;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class MessageController extends Controller
{
    public function store(Request $request, Property $property)
    {
        // 1. Validation des données
        $validated = $request->validate([
            'content' => 'required|string|min:10|max:2000',
        ]);

        // 2. Création du message
        Message::create([
            'sender_id' => Auth::id(),           // L'utilisateur connecté
            'receiver_id' => $property->owner_id, // Le propriétaire de l'annonce
            'property_id' => $property->id,       // L'annonce concernée
            'content' => $validated['content'],
            'is_read' => false,
        ]);

        // 3. Redirection avec un message de succès
        return redirect()->back()->with('success', 'Votre message a bien été envoyé au propriétaire !');
    }
}