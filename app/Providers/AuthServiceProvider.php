<?php

namespace App\Providers;

use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * The model to policy mappings for the application.
     *
     * @var array<class-string, class-string>
     */
    protected $policies = [
        //
    ];

    /**
     * Register any authentication / authorization services.
     */
    public function boot(): void
    {
        Gate::define('access-fournisseur', function (User $admin) {
            return $admin->isSuperUser() || $admin->permissions->contains(3);
        });

        Gate::define('access-vehicules', function (User $admin) {
            return $admin->isSuperUser() || $admin->permissions->contains(2);
        });

        Gate::define('access-admins', function (User $admin) {
            return $admin->isSuperUser() || $admin->permissions->contains(4);
        });
    }
}
