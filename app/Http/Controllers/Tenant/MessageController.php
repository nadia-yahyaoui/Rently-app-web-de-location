<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    // Liste des conversations
    public function index()
    {
        $userId = auth()->id();

        $conversations = Message::where('sender_id', $userId)
            ->orWhere('receiver_id', $userId)
            ->with(['sender', 'receiver', 'property'])
            ->latest()
            ->get()
            ->groupBy(function ($message) use ($userId) {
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

    // Affiche une conversation spécifique
    public function show(User $user)
    {
        $userId = auth()->id();

        // Marquer les messages reçus de cet utilisateur comme lus
        Message::where('sender_id', $user->id)
            ->where('receiver_id', $userId)
            ->update(['is_read' => true]);

        $messages = Message::where(function ($query) use ($user, $userId) {
            $query->where('sender_id', $userId)->where('receiver_id', $user->id);
        })->orWhere(function ($query) use ($user, $userId) {
            $query->where('sender_id', $user->id)->where('receiver_id', $userId);
        })
        ->with(['property', 'sender'])
        ->orderBy('created_at', 'asc')
        ->get();

        return Inertia::render('tenant/messages/show', [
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