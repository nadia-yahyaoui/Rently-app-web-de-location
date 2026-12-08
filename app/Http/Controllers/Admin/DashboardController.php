<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Property;
use App\Mail\PropertyApproved;
use App\Mail\PropertyRejected;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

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
        
        // 👇 Envoi de l'email au propriétaire
        Mail::to($property->owner->email)->send(new PropertyApproved($property));

        return redirect()->back()->with('success', 'Annonce approuvée et propriétaire notifié par email.');
    }

    public function reject(Request $request, Property $property)
    {
        $request->validate([
            'rejection_reason' => 'required|string|max:1000',
        ]);

        $property->update([
            'status' => 'rejected',
            'rejection_reason' => $request->rejection_reason,
        ]);

        // 👇 Envoi de l'email au propriétaire
        Mail::to($property->owner->email)->send(new PropertyRejected($property));

        return redirect()->back()->with('success', 'Annonce refusée et propriétaire notifié par email.');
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