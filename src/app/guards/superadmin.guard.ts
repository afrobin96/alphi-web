import { CanActivateFn } from "@angular/router"
import { AuthStore } from "../stores/auth.store"
import { inject } from "@angular/core";
import { Router } from '@angular/router';
import { roleHome } from "./role-home";


export const superadminGuard: CanActivateFn = () => {

  const auth = inject(AuthStore);
  const router = inject(Router);

  if(!auth.isAuthenticated()) return router.parseUrl('/login');
  if(auth.user()?.role === 'superadmin') return true;


  return router.parseUrl(roleHome(auth.user()?.role));

}
