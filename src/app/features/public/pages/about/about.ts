import { Component, inject, OnInit, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Statistics } from '../../../../core/services/statistics/statistics';
import { IStatistics } from '../../../../core/interfaces/istatistics';

@Component({
  selector: 'app-about',
  imports: [TranslatePipe],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  private readonly statisticsService = inject(Statistics);

  readonly statistics = signal<IStatistics | null>(null);

ngOnInit(): void {
    this.getStatistics();
  }

  readonly values = [
    { key: 'mission', icon: 'fa-bullseye' },
    { key: 'vision', icon: 'fa-eye' },
    { key: 'values', icon: 'fa-hand-holding-heart' }
  ];

  readonly statisticsItems = [
    { key: 'doctors', icon: 'fa-user-doctor', field: 'doctorsCount' },
    { key: 'departments', icon: 'fa-hospital', field: 'departmentsCount' },
    { key: 'patients', icon: 'fa-users', field: 'patientsCount' },
    { key: 'appointments', icon: 'fa-calendar-check', field: 'appointmentsCount' }
  ] as const;

  getStatistics(): void {
    this.statisticsService.getStatistics().subscribe({
      next: (res) => this.statistics.set(res)
    });
  }
}