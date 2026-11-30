import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthStore } from '../../stores/auth.store';
import { Alert } from '../../components/shared/alert/alert';

@Component({
  selector: 'app-superadmin',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Alert],
  template: `
    <app-alert></app-alert>
    <div class="d-flex min-vh-100">
      <aside class="d-flex flex-column p-3 text-white bg-dark" style="width: 240px;">
        <h2 class="h5 mb-4">Super Admin</h2>
        <nav class="nav nav-pills flex-column gap-1 flex-grow-1">
          <a class="nav-link text-white" routerLink="dashboard" routerLinkActive="active">
            <i class="bi bi-speedometer2 me-2"></i>Resumen
          </a>
          <a class="nav-link text-white" routerLink="accounts" routerLinkActive="active">
            <i class="bi bi-people me-2"></i>Cuentas
          </a>
        </nav>
        <div class="small text-secondary mb-2">{{ auth.user()?.username }}</div>
        <button class="btn btn-outline-light btn-sm" (click)="logout()">Cerrar sesión</button>
      </aside>
      <main class="flex-grow-1 p-4 bg-light">
        <router-outlet />
      </main>
    </div>
  `,
})
export class Superadmin {
  auth = inject(AuthStore);
  private router = inject(Router);

  logout() {
    this.auth.logOut();
    this.router.navigateByUrl('/login');
  }
}
