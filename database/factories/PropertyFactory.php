<?php

namespace Database\Factories;

use App\Models\Property;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Property>
 */
class PropertyFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'owner_id' => User::factory()->state(['role' => 'owner']),
            'title' => fake()->sentence(4),
            'description' => fake()->paragraphs(3, true),
            'type' => fake()->randomElement(['studio', 'appartement', 'chambre', 'colocation']),
            'price' => fake()->numberBetween(300, 2000),
            'surface' => fake()->numberBetween(15, 150),
            'is_furnished' => fake()->boolean(),
            'max_tenants' => fake()->numberBetween(1, 5),
            'charges_water_included' => fake()->boolean(),
            'charges_electricity_included' => fake()->boolean(),
            'charges_wifi_included' => fake()->boolean(),
            'street_address' => fake()->streetAddress(),
            'neighborhood' => fake()->word(),
            'city' => fake()->randomElement(['Tunis', 'Ariana', 'Sousse', 'Sfax', 'Monastir']),
            'postal_code' => fake()->postcode(),
            'governorate' => fake()->randomElement(['Tunis', 'Ariana', 'Sousse', 'Sfax', 'Monastir']),
            'latitude' => fake()->latitude(33.0, 37.0), // Approx Tunisie
            'longitude' => fake()->longitude(8.0, 11.0),
            'status' => 'approved', // On approuve par défaut pour les tests
        ];
    }
}
