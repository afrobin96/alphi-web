import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../enviroments/enviroment.develop';
import { Observable } from 'rxjs';
import { SuperadminStats } from '../interfaces/superadminStats';
import { AccountRow } from '../interfaces/accountRow';

export type Plan = 'free' | 'starter' | 'pro';


@Injectable({
  providedIn: 'root'
})
export class SuperadminService {
  private http = inject(HttpClient);
  private api = environment.apiUrl;

  getStats(): Observable<SuperadminStats> {
    return this.http.get<SuperadminStats>(`${this.api}/superadmin/stats`);
  }

  getUsers(): Observable<AccountRow[]> {
    return this.http.get<AccountRow[]>(`${this.api}/superadmin/users`);
  }

  createAdmin(username: string, password: string) {
    return this.http.post(`${this.api}/auth/admin`, { username, password });
  }

  createLearner(username: string, password: string, plan: Plan) {
    return this.http.post(`${this.api}/auth/learner`, { username, password, plan });
  }

}
