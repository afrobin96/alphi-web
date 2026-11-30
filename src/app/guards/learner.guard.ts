import { inject } from "@angular/core"
import { CanActivateFn, Router } from "@angular/router"
import { AuthStore } from "../stores/auth.store"
import { roleHome } from "./role-home";


export const learnerGuard: CanActivateFn = () => {
  const auth = inject(AuthStore);
  const router = inject(Router);

  if (!auth.isAuthenticated()) return router.parseUrl('/login');
  if (auth.user()?.role === 'learner') return true;

  return router.parseUrl(roleHome(auth.user()?.role));
}
