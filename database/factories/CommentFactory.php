<?php

namespace Database\Factories;

use App\Models\Comment;

use App\Models\User;
use App\Models\Property;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Comment>
 */
class CommentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory()->state(['role' => 'tenant']),
            'property_id' => Property::factory(),
            'content' => fake()->paragraph(),
            'is_flagged' => fake()->boolean(10), // 10% de chance d'être signalé
        ];
    }
}
