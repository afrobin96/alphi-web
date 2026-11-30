import { Component, inject, OnInit, signal } from '@angular/core';
import { SuperadminService } from '../../../services/superadmin';
import { SuperadminStats } from '../../../interfaces/superadminStats';

@Component({
  selector: 'app-superadmin-dashboard',
  templateUrl: './dashboard.html',
})
export class SuperadminDashboard implements OnInit {
  private service = inject(SuperadminService);
  stats = signal<SuperadminStats | null>(null);

  ngOnInit() {
    this.service.getStats().subscribe({ next: (s) => this.stats.set(s) });
  }
}
