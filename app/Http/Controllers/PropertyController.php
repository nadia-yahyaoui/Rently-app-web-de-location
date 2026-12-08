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
    public function index(Request $request)
    {
        // On récupère uniquement les annonces approuvées par l'admin
        // On utilise "with('images')" pour charger les photos en même temps (évite le problème N+1)
        $query = Property::with('images')->where('status', 'approved');

        // Filtre par ville
        if ($request->filled('city')) {
            $query->where('city', 'like', '%' . $request->city . '%');
            // 'like' permet une recherche partielle        
        }
        // Filtre par type
        if ($request->filled('types') && is_array($request->types)) {
            $query->whereIn('type', $request->types);
        }
        // Filtre par prix
        if ($request->filled('min_price')) {
            $query->where('price', '>=', $request->min_price);
        }
        if ($request->filled('max_price')) {
            $query->where('price', '<=', $request->max_price);
        }

        // On récupère la liste unique des villes pour l'autocomplétion
        $cities = Property::where('status', 'approved')->distinct()->pluck('city');

        // On récupère les bornes min et max des prix en BDD
        $priceLimits = Property::where('status', 'approved')
            ->selectRaw('MIN(price) as min_price, MAX(price) as max_price')
            ->first();

        // On arrondit pour avoir des valeurs propres (ex: 150.50 devient 150)
        $globalMinPrice = floor($priceLimits->min_price ?? 0);
        $globalMaxPrice = ceil($priceLimits->max_price ?? 5000);

        // On envoie les données à la page React "properties/index"
        return Inertia::render('properties/index', [
            'properties' => $query->latest()->get(),
            'cities' => $cities, // <-- On envoie les villes
            'priceLimits' => [
                'min' => (int) $globalMinPrice,
                'max' => (int) $globalMaxPrice,
            ],
            'filters' => [
                'city' => $request->input('city', ''),
                'types' => $request->input('types', []), 
                'min_price' => $request->input('min_price', $globalMinPrice),
                'max_price' => $request->input('max_price', $globalMaxPrice),
            ]
        ]);
    }

    /**
     * Affiche le détail d'une seule annonce
     */
    public function show(Property $property)
    {
        abort_if($property->status !== 'approved', 404);

        $property->load(['owner', 'images', 'comments.user']);

        // 👇 On ne calcule is_favorite que si l'utilisateur est un locataire connecté
        $isFavorite = false;
        if (auth()->check() && auth()->user()->role === 'tenant') {
            $isFavorite = auth()->user()->favorites()->where('property_id', $property->id)->exists();
        }

        return Inertia::render('properties/show', [
            'property' => $property,
            'isFavorite' => $isFavorite,
        ]);
    }
}