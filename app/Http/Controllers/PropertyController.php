<?php

namespace App\Http\Controllers;

use App\Models\Property;
use Inertia\Inertia;
use Illuminate\Http\Request;

class PropertyController extends Controller
{
    /**
     * Affiche la liste des annonces (Page publique)
     */
    public function index()
    {
        // On récupère uniquement les annonces approuvées par l'admin
        // On utilise "with('images')" pour charger les photos en même temps (évite le problème N+1)
        $properties = Property::with('images')
            ->where('status', 'approved')
            ->latest() // Les plus récentes en premier
            ->get();

        // On envoie les données à la page React "properties/index"
        return Inertia::render('properties/index', [
            'properties' => $properties
        ]);
    }

    /**
     * Affiche le détail d'une seule annonce
     */
    public function show(Property $property)
    {
        // On s'assure que l'annonce est approuvée (sécurité)
        abort_if($property->status !== 'approved', 404);

        // On charge les relations utiles (propriétaire, images, commentaires)
        $property->load(['owner', 'images', 'comments.user']);

        return Inertia::render('properties/show', [
            'property' => $property
        ]);
    }
}