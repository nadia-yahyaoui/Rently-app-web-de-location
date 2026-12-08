<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Property;
use App\Models\PropertyImage;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class PropertyController extends Controller
{
    // Affiche le formulaire de création
    public function create()
    {
        return Inertia::render('owner/properties/create');
    }

    // Enregistre la nouvelle annonce
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|in:studio,appartement,chambre,colocation',
            'price' => 'required|numeric|min:0',
            'surface' => 'required|numeric|min:1',
            'max_tenants' => 'required|integer|min:1',
            'is_furnished' => 'boolean',
            'charges_water_included' => 'boolean',
            'charges_electricity_included' => 'boolean',
            'charges_wifi_included' => 'boolean',
            'street_address' => 'required|string|max:255',
            'neighborhood' => 'required|string|max:100',
            'city' => 'required|string|max:100',
            'postal_code' => 'nullable|string|max:20',
            'governorate' => 'required|string|max:100',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
            'images' => 'required|array|min:1|max:10',
            'images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        $propertyData = collect($validated)->except('images')->toArray();
        $property = Auth::user()->properties()->create($propertyData);

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $index => $image) {
                $path = $image->store('properties', 'public');
                PropertyImage::create([
                    'property_id' => $property->id,
                    'image_path' => Storage::url($path),
                    'is_cover' => $index === 0,
                ]);
            }
        }

        return redirect()->route('owner.dashboard')->with('success', 'Votre annonce a été soumise avec succès.');
    }

    // 👇 NOUVELLE MÉTHODE : Affiche le formulaire d'édition
    public function edit(Property $property)
    {
        // Sécurité : on vérifie que l'annonce appartient bien au propriétaire connecté
        if ($property->owner_id !== auth()->id()) {
            abort(403);
        }

        $property->load('images');

        return Inertia::render('owner/properties/edit', [
            'property' => $property,
        ]);
    }

    // 👇 NOUVELLE MÉTHODE : Enregistre les modifications
    public function update(Request $request, Property $property)
    {
        if ($property->owner_id !== auth()->id()) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'type' => 'required|in:studio,appartement,chambre,colocation',
            'price' => 'required|numeric|min:0',
            'surface' => 'required|numeric|min:1',
            'max_tenants' => 'required|integer|min:1',
            'is_furnished' => 'boolean',
            'charges_water_included' => 'boolean',
            'charges_electricity_included' => 'boolean',
            'charges_wifi_included' => 'boolean',
            'street_address' => 'required|string|max:255',
            'neighborhood' => 'required|string|max:100',
            'city' => 'required|string|max:100',
            'postal_code' => 'nullable|string|max:20',
            'governorate' => 'required|string|max:100',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
            'images' => 'nullable|array|max:10', // Optionnel lors de la modification
            'images.*' => 'image|mimes:jpeg,png,jpg,webp|max:5120',
        ]);

        $propertyData = collect($validated)->except('images')->toArray();
        
        // ⚠️ Toute modification repasse l'annonce en "En attente"
        $propertyData['status'] = 'pending';
        
        $property->update($propertyData);

        // Gestion des nouvelles images (si ajoutées)
        if ($request->hasFile('images')) {
            // On supprime les anciennes
            foreach ($property->images as $oldImage) {
                $path = str_replace('/storage/', '', $oldImage->image_path);
                Storage::disk('public')->delete($path);
                $oldImage->delete();
            }

            // On enregistre les nouvelles
            foreach ($request->file('images') as $index => $image) {
                $path = $image->store('properties', 'public');
                PropertyImage::create([
                    'property_id' => $property->id,
                    'image_path' => Storage::url($path),
                    'is_cover' => $index === 0,
                ]);
            }
        }

        return redirect()->route('owner.dashboard')->with('success', 'Votre annonce a été modifiée et est en attente de re-validation.');
    }
}