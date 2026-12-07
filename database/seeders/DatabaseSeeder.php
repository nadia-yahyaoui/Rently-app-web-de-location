<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Property;
use App\Models\PropertyImage;
use App\Models\Comment;
use App\Models\Message;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Admin (en utilisant la nouvelle méthode admin())
        User::factory()->admin()->create([
            'name' => 'Admin Rently',
            'email' => 'admin@rently.tn',
        ]);

        // 2. Propriétaires (en utilisant la méthode owner())
        $owners = User::factory(10)->owner()->create();

        // 3. Locataires (en utilisant la méthode tenant())
        $tenants = User::factory(30)->tenant()->create();

        // 4. Annonces (recycle assigne les propriétaires existants)
        $properties = Property::factory(50)->recycle($owners)->create();

        // 5. Pour chaque annonce, ajouter 3 images (dont une de couverture)
        $properties->each(function ($property) {
            PropertyImage::factory(2)->create([
                'property_id' => $property->id, 
                'is_cover' => false
            ]);
            PropertyImage::factory(1)->create([
                'property_id' => $property->id, 
                'is_cover' => true
            ]);
        });

        // 6. Créer 150 commentaires (les locataires commentent les annonces)
        Comment::factory(150)
            ->recycle($tenants, $properties)
            ->create();

        // 7. Créer des messages entre les locataires et les propriétaires
        // On s'assure que le sender est un locataire et le receiver un propriétaire
        foreach ($properties->random(20) as $property) {
            Message::factory(3)->create([
                'sender_id' => $tenants->random()->id,
                'receiver_id' => $property->owner_id,
                'property_id' => $property->id,
            ]);
        }

        // 8. Ajouter des favoris aux locataires
        foreach ($tenants as $tenant) {
            // Chaque locataire met 3 annonces aléatoires en favoris
            $tenant->favorites()->attach($properties->random(3)->pluck('id'));
        }
    }
}