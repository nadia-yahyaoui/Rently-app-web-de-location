<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    // Liste des conversations (regroupées par locataire)
    public function index()
    {
        $ownerId = auth()->id();

        // On récupère les derniers messages reçus, groupés par expéditeur
        $conversations = Message::where('receiver_id', $ownerId)
            ->with('sender')
            ->latest()
            ->get()
            ->groupBy('sender_id')
            ->map(function ($messages) {
                $lastMessage = $messages->first();
                return [
                    'user' => $lastMessage->sender,
                    'last_message' => $lastMessage->content,
                    'last_message_date' => $lastMessage->created_at->diffForHumans(),
                    'unread_count' => $messages->where('is_read', false)->count(),
                ];
            })
            ->values();

        return Inertia::render('owner/messages/index', [
            'conversations' => $conversations,
        ]);
    }

    // Affiche la conversation avec un locataire spécifique
    public function show(User $user)
    {
        $ownerId = auth()->id();

        // On marque les messages reçus de cet utilisateur comme lus
        Message::where('sender_id', $user->id)
            ->where('receiver_id', $ownerId)
            ->update(['is_read' => true]);

        // On récupère toute la conversation (envoyés et reçus)
        $messages = Message::where(function ($query) use ($user, $ownerId) {
            $query->where('sender_id', $ownerId)->where('receiver_id', $user->id);
        })->orWhere(function ($query) use ($user, $ownerId) {
            $query->where('sender_id', $user->id)->where('receiver_id', $ownerId);
        })
        ->with(['property', 'sender'])
        ->orderBy('created_at', 'asc')
        ->get();

        return Inertia::render('owner/messages/show', [
            'contact' => $user,
            'messages' => $messages,
        ]);
    }

    // Envoyer une réponse
    public function store(Request $request, User $user)
    {
        $validated = $request->validate([
            'content' => 'required|string|max:2000',
        ]);

        Message::create([
            'sender_id' => auth()->id(),
            'receiver_id' => $user->id,
            'content' => $validated['content'],
            'is_read' => false,
        ]);

        return redirect()->back();
    }
}