<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $stats = [
            'total_favorites' => $user->favorites()->count(),
            'total_messages_sent' => Message::where('sender_id', $user->id)->count(),
            'unread_replies' => Message::where('receiver_id', $user->id)->where('is_read', false)->count(),
        ];

        return Inertia::render('tenant/dashboard', [
            'stats' => $stats,
        ]);
    }
}