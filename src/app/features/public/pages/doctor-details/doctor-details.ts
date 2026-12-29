import { Component, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Doctor } from '../../../../core/services/doctor/doctor';
import { Language } from '../../../../core/services/language/language';
import { IDoctor } from '../../../../core/interfaces/idoctor';
import { ImageUrlPipe } from '../../../../shared/pipes/image-url/image-url-pipe';
import { DoctorReview } from '../../../../core/services/doctor-review/doctor-review';
import { IDoctorReviews } from '../../../../core/interfaces/idoctorreviews';
import { DatePipe } from '@angular/common';
import { IDoctorSchedule } from '../../../../core/interfaces/idoctorschedule';
import { DoctorSchedule } from '../../../../core/services/doctor-schedule/doctor-schedule';
import { DayOfWeek } from '../../../../core/enums/day-of-week.enum';

@Component({
  selector: 'app-doctor-details',
  imports: [RouterLink, TranslatePipe, ImageUrlPipe,DatePipe],
  templateUrl: './doctor-details.html',
  styleUrl: './doctor-details.css',
})
export class DoctorDetails {
  private readonly doctorService = inject(Doctor);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly languageService = inject(Language);
  private readonly doctorReviewService = inject(DoctorReview);
  private readonly doctorScheduleService = inject(DoctorSchedule);

  readonly schedules = signal<IDoctorSchedule[]>([]);
  readonly doctor = signal<IDoctor | null>(null);
  readonly doctorReviews = signal<IDoctorReviews | null>(null);

  private readonly params = toSignal(this.activatedRoute.paramMap);
  readonly days = DayOfWeek;
  readonly stars = [1, 2, 3, 4, 5];

  constructor() {
    effect(() => {
      this.languageService.lang();
      const id = Number(this.params()?.get('id'));
      if (id > 0) {
        this.getDoctor(id);
        this.getDoctorReviews(id);
      }
    });

    effect(() => {
    const id = Number(this.params()?.get('id'));
    if (id > 0) {
      this.getDoctorSchedules(id);
    }
  });
    
  }

  getDoctor(id: number): void {
    this.doctorService.getById(id).subscribe({
      next: (res) => this.doctor.set(res)
    });
  }

  getDoctorReviews(id: number): void {
  this.doctorReviewService.getByDoctorId(id).subscribe({
    next: (res) => this.doctorReviews.set(res)
  });
}

getDoctorSchedules(id: number): void {
  this.doctorScheduleService.getByDoctorId(id).subscribe({
    next: (res) => this.schedules.set(res)
  });
}

}