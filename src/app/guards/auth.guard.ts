import { inject } from "@angular/core"
import { CanActivateFn, Router } from "@angular/router"
import { AuthStore } from "../stores/auth.store"
import { roleHome } from "./role-home";


export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthStore);
  const router = inject(Router);

  if (!auth.isAuthenticated()) return router.parseUrl('/login');
  if (auth.user()?.role === 'admin') return true;

  // Autenticado pero con otro rol: a su zona
  return router.parseUrl(roleHome(auth.user()?.role));
}
