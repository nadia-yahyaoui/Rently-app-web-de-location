<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Inertia\Inertia;

class MessageController extends Controller
{
    public function index()
    {
        $userId = auth()->id();

        // On récupère les conversations (messages envoyés ou reçus)
        $conversations = Message::where('sender_id', $userId)
            ->orWhere('receiver_id', $userId)
            ->with(['sender', 'receiver', 'property'])
            ->latest()
            ->get()
            ->groupBy(function ($message) use ($userId) {
                // On groupe par l'ID de l'autre personne (propriétaire ou locataire)
                return $message->sender_id === $userId ? $message->receiver_id : $message->sender_id;
            })
            ->map(function ($messages, $otherUserId) use ($userId) {
                $lastMessage = $messages->first();
                $otherUser = $lastMessage->sender_id === $userId ? $lastMessage->receiver : $lastMessage->sender;
                
                return [
                    'user' => $otherUser,
                    'last_message' => $lastMessage->content,
                    'last_message_date' => $lastMessage->created_at->diffForHumans(),
                    'unread_count' => $messages->where('receiver_id', $userId)->where('is_read', false)->count(),
                ];
            })
            ->values();

        return Inertia::render('tenant/messages/index', [
            'conversations' => $conversations,
        ]);
    }
}