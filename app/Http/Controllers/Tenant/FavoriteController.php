<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class FavoriteController extends Controller
{
    public function index()
    {
        // On récupère les favoris avec les images de l'annonce
        $favorites = auth()->user()->favorites()->with('images')->latest()->get();

        return Inertia::render('tenant/favorites', [
            'favorites' => $favorites,
        ]);
    }
}