<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PropertyController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\HomeController;

use App\Http\Controllers\Tenant\FavoriteController;
use App\Http\Controllers\Tenant\MessageController as TenantMessageController;
use App\Http\Controllers\Tenant\DashboardController as TenantDashboard;

use App\Http\Controllers\Admin\DashboardController as AdminDashboard;

use App\Http\Controllers\Owner\DashboardController as OwnerDashboard;
use App\Http\Controllers\Owner\MessageController as OwnerMessageController;
use App\Http\Controllers\Owner\PropertyController as OwnerPropertyController;

// Routes publiques
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/properties', [PropertyController::class, 'index'])->name('properties.index');
Route::get('/properties/{property}', [PropertyController::class, 'show'])->name('properties.show');

// Routes protégées
Route::middleware(['auth', 'verified'])->group(function () {
    
    // Route dashboard "générique" qui redirige selon le rôle
    Route::get('/dashboard', function () {
        return match (auth()->user()->role) {
            'owner' => redirect()->route('owner.dashboard'),
            'admin' => redirect()->route('admin.dashboard'),
            default => redirect()->route('tenant.dashboard'),
        };
    })->name('dashboard');

    // Espace Locataire
    Route::middleware(['role:tenant'])->prefix('tenant')->name('tenant.')->group(function () {
        Route::get('/dashboard', [TenantDashboard::class, 'index'])->name('dashboard');
        Route::get('/favorites', [FavoriteController::class, 'index'])->name('favorites');
        Route::get('/messages', [TenantMessageController::class, 'index'])->name('messages');
        Route::post('/properties/{property}/favorite', [FavoriteController::class, 'toggle'])->name('properties.favorite');
        Route::get('/messages', [TenantMessageController::class, 'index'])->name('messages.index');
        Route::get('/messages/{user}', [TenantMessageController::class, 'show'])->name('messages.show');
        Route::post('/messages/{user}', [TenantMessageController::class, 'store'])->name('messages.store');
    });

    // Espace Propriétaire
    Route::middleware(['role:owner'])->prefix('owner')->name('owner.')->group(function () {
        Route::get('/dashboard', [OwnerDashboard::class, 'index'])->name('dashboard');

        Route::get('/messages', [OwnerMessageController::class, 'index'])->name('messages.index');
        Route::get('/messages/{user}', [OwnerMessageController::class, 'show'])->name('messages.show');
        Route::post('/messages/{user}', [OwnerMessageController::class, 'store'])->name('messages.store');

        Route::get('/properties/create', [OwnerPropertyController::class, 'create'])->name('properties.create');
        Route::get('/properties/{property}/edit', [OwnerPropertyController::class, 'edit'])->name('properties.edit');
        Route::put('/properties/{property}', [OwnerPropertyController::class, 'update'])->name('properties.update');
        Route::post('/properties', [OwnerPropertyController::class, 'store'])->name('properties.store');
    });

    // Espace Admin
    Route::middleware(['role:admin'])->prefix('admin')->name('admin.')->group(function () {
        Route::get('/dashboard', [AdminDashboard::class, 'index'])->name('dashboard');
        Route::get('/dashboard', [AdminDashboard::class, 'index'])->name('dashboard');
        Route::post('/properties/{property}/approve', [AdminDashboard::class, 'approve'])->name('properties.approve');
        Route::post('/properties/{property}/reject', [AdminDashboard::class, 'reject'])->name('properties.reject');
        Route::get('/users', [AdminDashboard::class, 'users'])->name('users.index');
        Route::post('/users/{user}/toggle-block', [AdminDashboard::class, 'toggleBlock'])->name('users.toggleBlock');
    });

    // Envoi de message depuis la page publique (Locataire -> Propriétaire)
    Route::post('/properties/{property}/message', [MessageController::class, 'store'])->name('properties.message');
});

require __DIR__.'/settings.php';