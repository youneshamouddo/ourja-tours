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
        Schema::create('voitures', function (Blueprint $table) {
            $table->id();
            $table->string('modele');
            $table->string('immatriculation');
            $table->string('coleur');
            $table-> decimal('prix',places:2);
            $table->string('klm');
            $table->unsignedInteger('passagers');
            $table->unsignedInteger('bagages');
            $table->string('boite_vitesse');
            $table->string('carburant');
            $table->date('taxe');
            $table->date('visite_technique');
            $table->date('assurance');
            $table->string('reparation');
            $table->string('penalite');
            $table->string('img');
            $table->string('visite_technique_period');
            $table->string('assurance_period');
            $table->string('taxe_period');
            $table->foreignId('marque_id')->constrained('marques')->onDelete('cascade');
            $table->foreignId('gamme_id')->constrained('gammes')->onDelete('cascade');
            $table->foreignId('fournisseur_id')->nullable()->constrained('fournisseurs')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('voitures');
    }
};
