<?php

namespace Database\Factories;

use App\Models\Message;

use App\Models\User;
use App\Models\Property;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Message>
 */
class MessageFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'sender_id' => User::factory(),
            'receiver_id' => User::factory(),
            'property_id' => Property::factory(),
            'content' => fake()->sentence(),
            'is_read' => fake()->boolean(),
        ];
    }
}
