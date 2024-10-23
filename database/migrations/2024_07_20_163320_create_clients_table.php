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
        Schema::create('clients', function (Blueprint $table) {
            $table->id();
            $table->string('telephone',30)->nullable();
            $table->string('adresse',100)->nullable();
            $table->string('type',10);
            $table->string('permis')->nullable();
            $table->string('ice')->nullable();
            $table->string('passeport')->nullable();
            $table->string('societe',30)->nullable();
            $table->string('cin',30)->nullable();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('clients');
    }
};
