<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PropertyController; // <-- On importe le contrôleur

// Route existante (Accueil)
Route::inertia('/', 'welcome')->name('home');

// --- NOUVELLES ROUTES PUBLIQUES ---
// Page de recherche avec la liste et la carte
Route::get('/properties', [PropertyController::class, 'index'])->name('properties.index');

// Page de détail d'une annonce spécifique
Route::get('/properties/{property}', [PropertyController::class, 'show'])->name('properties.show');
// ----------------------------------

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    
    // C'est ici que nous ajouterons plus tard les routes pour Tenant, Owner et Admin
});

require __DIR__.'/settings.php';