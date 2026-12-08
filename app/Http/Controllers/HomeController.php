<?php

namespace App\Http\Controllers;

use App\Models\Property;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        // On récupère les 6 dernières annonces approuvées
        $featuredProperties = Property::with('images')
            ->where('status', 'approved')
            ->latest()
            ->take(6)
            ->get();

        return Inertia::render('welcome', [
            'featuredProperties' => $featuredProperties,
        ]);
    }
}