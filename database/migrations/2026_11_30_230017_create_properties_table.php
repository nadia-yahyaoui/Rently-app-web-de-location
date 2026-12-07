<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('properties', function (Blueprint $table) {
            $table->id();
            $table->foreignId('owner_id')->constrained('users')->cascadeOnDelete();
            $table->string('title');
            $table->text('description')->nullable();
            $table->enum('type', ['studio', 'appartement', 'chambre', 'colocation']);
            $table->decimal('price', 10, 2);
            $table->decimal('surface', 6, 2)->nullable();
            
            // Caractéristiques
            $table->boolean('is_furnished')->default(false);
            $table->integer('max_tenants')->default(1);
            
            // Charges
            $table->boolean('charges_water_included')->default(false);
            $table->boolean('charges_electricity_included')->default(false);
            $table->boolean('charges_wifi_included')->default(false);
            
            // Adresse textuelle
            $table->string('street_address');
            $table->string('neighborhood')->nullable();
            $table->string('city');
            $table->string('postal_code')->nullable();
            $table->string('governorate')->nullable();
            
            // Coordonnées GPS
            $table->decimal('latitude', 10, 8);
            $table->decimal('longitude', 11, 8);
            
            // Validation
            $table->enum('status', ['pending', 'approved', 'rejected', 'rented'])->default('pending');
            $table->text('rejection_reason')->nullable();
            
            $table->timestamps();

            // Index
            $table->index('city');
            $table->index('price');
            $table->index('type');
            $table->index('status');
            $table->index('is_furnished');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('properties');
    }
};
