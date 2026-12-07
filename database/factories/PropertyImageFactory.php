<?php

namespace Database\Factories;

use App\Models\PropertyImage;
use App\Models\Property;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PropertyImage>
 */
class PropertyImageFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'property_id' => Property::factory(),
            // Utilisation d'un service d'images aléatoires pour simuler de vraies photos
            'image_path' => 'https://picsum.photos/seed/' . fake()->unique()->numberBetween(1, 1000) . '/800/600',
            'is_cover' => fake()->boolean(20),
        ];
    }
}
