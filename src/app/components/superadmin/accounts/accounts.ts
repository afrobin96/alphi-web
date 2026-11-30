import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Plan, SuperadminService } from '../../../services/superadmin';
import { AlertService } from '../../../services/shared/alert';
import { AccountRow } from '../../../interfaces/accountRow';

@Component({
  selector: 'app-superadmin-accounts',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './accounts.html'
})
export class SuperadminAccounts implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(SuperadminService);
  private alert = inject(AlertService);

  users = signal<AccountRow[]>([]);
  saving = signal(false);

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.pattern(/^\S+$/)]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    role: ['learner' as 'learner' | 'admin'],
    plan: ['free' as Plan],
  });

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getUsers().subscribe({ next: (u) => this.users.set(u) });
  }

  create() {
    if (this.form.invalid) return;
    const { username, password, role, plan } = this.form.getRawValue();

    this.saving.set(true);
    const request$ =
      role === 'admin'
        ? this.service.createAdmin(username, password)
        : this.service.createLearner(username, password, plan);

    request$.subscribe({
      next: () => {
        this.alert.show('success', `Cuenta ${username} creada`);
        this.form.reset({ username: '', password: '', role: 'learner', plan: 'free' });
        this.saving.set(false);
        this.load();
      },
      error: (err) => {
        const msg = err.error?.message;
        this.alert.show('danger', Array.isArray(msg) ? msg.join(', ') : msg || 'No se pudo crear la cuenta');
        this.saving.set(false);
      },
    });
  }
}
