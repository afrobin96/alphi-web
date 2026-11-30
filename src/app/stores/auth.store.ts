import { computed, inject, Injectable, PLATFORM_ID, signal } from "@angular/core";
import { isPlatformBrowser } from '@angular/common';
import { UserData } from "../interfaces/user.interface";


@Injectable({
  providedIn: 'root',
})
export class AuthStore {
  private platformId = inject(PLATFORM_ID);
  private tokenSig = signal<string | null>(null);
  private usersig = signal<UserData | null>(null);

  constructor(){
    // Hidratar de forma síncrona: los guards ya ven la sesión en el primer render
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      const rawUser = localStorage.getItem('user');

      let user: UserData | null = null;
      try {
        user = rawUser ? (JSON.parse(rawUser) as UserData) : null;
      } catch {
        // JSON corrupto: se descarta la sesión
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }

      this.tokenSig.set(user ? token : null);
      this.usersig.set(user);
    }
  }

  readonly isAuthenticated = computed(()=> !!this.tokenSig());
  readonly token = computed(()=> this.tokenSig());
  readonly user = computed(()=> this.usersig());


  setAuth(token: string, user: UserData){
    if(isPlatformBrowser(this.platformId)){
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    }
    this.tokenSig.set(token);
    this.usersig.set(user);
  }

  logOut(){
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    this.tokenSig.set(null);
    this.usersig.set(null);
  }
}
