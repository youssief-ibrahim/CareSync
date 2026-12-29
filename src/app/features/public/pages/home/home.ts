import { afterNextRender, Component, CUSTOM_ELEMENTS_SCHEMA, effect, ElementRef, inject, signal, viewChild } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { Language } from '../../../../core/services/language/language';
import { Department } from '../../../../core/services/department/department';
import { IDepartment } from '../../../../core/interfaces/idepartment';
import { ImageUrlPipe } from '../../../../shared/pipes/image-url/image-url-pipe';
import { Doctor } from '../../../../core/services/doctor/doctor';
import { IDoctor } from '../../../../core/interfaces/idoctor';
import { Statistics } from '../../../../core/services/statistics/statistics';
import { IStatistics } from '../../../../core/interfaces/istatistics';
import { SwiperContainer } from 'swiper/element';
import { SwiperOptions } from 'swiper/types';

@Component({
  selector: 'app-home',
  imports: [TranslatePipe, RouterLink, ImageUrlPipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly departmentService = inject(Department);
   readonly languageService = inject(Language);
  private readonly doctorService = inject(Doctor);
  private readonly statisticsService = inject(Statistics);



  readonly departments = signal<IDepartment[]>([]);
  readonly doctors = signal<IDoctor[]>([]);
  readonly statistics = signal<IStatistics | null>(null);
  constructor() {
    effect(() => {
      this.languageService.lang();
      this.getDepartments();
      this.getDoctors();
     
    });
     this.getStatistics();
    afterNextRender(() => {
    const swiper = this.testimonialSwiper().nativeElement;
    Object.assign(swiper, this.testimonialOptions);
    swiper.initialize();
  });
  }

  getDepartments(): void {
    this.departmentService.getAll().subscribe({
      next: (res) => this.departments.set(res)
    });
  }

  getDoctors(): void {
    this.doctorService.getAll().subscribe({
      next: (res) => this.doctors.set(res)
    });
  }

  getStatistics(): void {
  this.statisticsService.getStatistics().subscribe({
    next: (res) => this.statistics.set(res)
  });
}

  readonly quickActions = [
    { key: 'book', icon: 'fa-calendar-check', path: '/doctors' },
    { key: 'doctors', icon: 'fa-user-doctor', path: '/doctors' },
    { key: 'departments', icon: 'fa-hospital', path: '/departments' },
    { key: 'contact', icon: 'fa-phone', path: '/contact' }
  ];

  readonly whyChooseUs = [
    { name: 'team', icon: 'fa-user-doctor' },
    { name: 'equipment', icon: 'fa-microscope' },
    { name: 'safety', icon: 'fa-shield-heart' },
    { name: 'support', icon: 'fa-headset' }
  ];
  readonly statisticsItems = [
  { key: 'doctors', icon: 'fa-user-doctor', field: 'doctorsCount' },
  { key: 'departments', icon: 'fa-hospital', field: 'departmentsCount' },
  { key: 'patients', icon: 'fa-users', field: 'patientsCount' },
  { key: 'appointments', icon: 'fa-calendar-check', field: 'appointmentsCount' }
] as const;

readonly testimonials = [
  { id: 1, rating: 4 },
  { id: 2, rating: 4 },
  { id: 3, rating: 3 },
  { id: 4, rating: 5 },
  { id: 5, rating: 2 },
  { id: 6, rating: 3 },
  { id: 7, rating: 4},
  { id: 8, rating: 4 },
  { id: 9, rating: 5 },
  { id: 10, rating: 4 }
];

readonly stars = [1, 2, 3, 4, 5];

readonly testimonialSwiper = viewChild.required<ElementRef<SwiperContainer>>('testimonialSwiper');

readonly testimonialOptions: SwiperOptions = {
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: 'auto',
  initialSlide: 2,
  speed: 600,
  loop: true,
  coverflowEffect: {
    rotate: 15,
    stretch: 60,
    depth: 150,
    modifier: 1,
    slideShadows: false
  }
};

nextTestimonial(): void {
  this.testimonialSwiper().nativeElement.swiper.slideNext();
}

prevTestimonial(): void {
  this.testimonialSwiper().nativeElement.swiper.slidePrev();
}
}