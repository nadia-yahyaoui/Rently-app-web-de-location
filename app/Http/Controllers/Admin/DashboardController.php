<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Property;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    // Affiche le dashboard avec les statistiques globales
    public function index()
    {
        $stats = [
            'total_properties' => Property::count(),
            'pending_properties' => Property::where('status', 'pending')->count(),
            'approved_properties' => Property::where('status', 'approved')->count(),
            'total_users' => \App\Models\User::where('role', '!=', 'admin')->count(),
        ];

        // Liste des annonces en attente de validation
        $pendingProperties = Property::with(['owner', 'images'])
            ->where('status', 'pending')
            ->latest()
            ->get();

        return Inertia::render('admin/dashboard', [
            'stats' => $stats,
            'pendingProperties' => $pendingProperties,
        ]);
    }

    // Approuver une annonce
    public function approve(Property $property)
    {
        $property->update(['status' => 'approved']);
        return redirect()->back()->with('success', 'Annonce approuvée avec succès.');
    }

    // Refuser une annonce (avec motif)
    public function reject(Request $request, Property $property)
    {
        $request->validate([
            'rejection_reason' => 'required|string|max:1000',
        ]);

        $property->update([
            'status' => 'rejected',
            'rejection_reason' => $request->rejection_reason,
        ]);

        return redirect()->back()->with('success', 'Annonce refusée. Le propriétaire verra le motif.');
    }

    // Affiche la liste des utilisateurs
    public function users()
    {
        $users = User::where('role', '!=', 'admin') // On ne montre pas les admins
            ->withCount('properties') // Nombre d'annonces pour les propriétaires
            ->latest()
            ->get();

        return Inertia::render('admin/users/index', [
            'users' => $users,
        ]);
    }

    // Bloquer ou débloquer un utilisateur
    public function toggleBlock(User $user)
    {
        // On inverse le statut actuel
        $user->update(['is_blocked' => !$user->is_blocked]);
        
        $message = $user->is_blocked ? 'Utilisateur bloqué.' : 'Utilisateur débloqué.';
        return redirect()->back()->with('success', $message);
    }
}