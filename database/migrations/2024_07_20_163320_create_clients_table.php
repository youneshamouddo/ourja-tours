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
            $table->string('permis_image')->nullable();
            $table->string('ice')->nullable();
            $table->string('passeport')->nullable();
            $table->string('passeport_image')->nullable();
            $table->string('societe',30)->nullable();
            $table->string('cin')->nullable();
            $table->string('cin_image')->nullable();
            $table->string('marocain')->nullable();
            $table->string('genre');
            $table->date('date_naissance');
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
