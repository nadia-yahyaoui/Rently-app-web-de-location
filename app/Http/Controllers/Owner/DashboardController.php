<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Property;
use App\Models\Message;
use Inertia\Inertia;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        // Statistiques
        $stats = [
            'total_properties' => $user->properties()->count(),
            'pending_properties' => $user->properties()->where('status', 'pending')->count(),
            'approved_properties' => $user->properties()->where('status', 'approved')->count(),
            'total_messages' => Message::where('receiver_id', $user->id)->count(),
            'unread_messages' => Message::where('receiver_id', $user->id)->where('is_read', false)->count(),
        ];

        // Liste des annonces (avec le nombre de messages reçus pour chaque annonce)
        $properties = $user->properties()
            ->withCount(['messages' => function ($query) use ($user) {
                $query->where('receiver_id', $user->id);
            }])
            ->latest()
            ->get();

        return Inertia::render('owner/dashboard', [
            'stats' => $stats,
            'properties' => $properties,
        ]);
    }
}