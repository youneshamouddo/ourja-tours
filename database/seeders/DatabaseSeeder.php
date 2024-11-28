<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\User;
use App\Models\Permission;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // \App\Models\User::factory(10)->create();

        $user = User::create([
            'nom' => 'Hamouddo',
            'prenom' => 'Younes',
            'email' => 'younessehamouddo@gmail.com',
            'password' => Hash::make('615615615'),
            'type' => 'admin',
        ]);
        // $user->permissions()->attach(1);
    }
}
