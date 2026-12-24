import {
  AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, effect,
  ElementRef, inject, OnInit, signal, ViewChild
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SwiperContainer } from 'swiper/element';
import { Language } from '../../../../core/services/language/language';
import { IDepartment } from '../../../../core/interfaces/idepartment';
import { Departmentservice } from '../../../../core/services/departmentservice/departmentservice';

@Component({
  selector: 'app-home',
  imports: [RouterLink, TranslatePipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, AfterViewInit {

  private readonly language = inject(Language);
  private readonly departmentService = inject(Departmentservice);

  departments = signal<IDepartment[]>([]);

  constructor() {
    effect(() => {
      const direction = this.language.currentLanguage() === 'ar' ? 'rtl' : 'ltr';

      const doctorSwiper = this.doctorSwiper?.nativeElement.swiper;
      const testimonialSwiper = this.testimonialSwiper?.nativeElement.swiper;

      if (doctorSwiper) {
        doctorSwiper.autoplay.stop();
        doctorSwiper.changeLanguageDirection(direction);
        doctorSwiper.update();
        doctorSwiper.autoplay.start();
        doctorSwiper.autoplay.resume();
      }

      if (testimonialSwiper) {
        testimonialSwiper.autoplay.stop();
        testimonialSwiper.changeLanguageDirection(direction);
        testimonialSwiper.update();
        testimonialSwiper.autoplay.start();
        testimonialSwiper.autoplay.resume();
      }
    });
  }

  quickActions = [
    { title: 'book', icon: 'fa-calendar-check', path: '/doctors' },
    { title: 'doctors', icon: 'fa-user-doctor', path: '/doctors' },
    { title: 'departments', icon: 'fa-hospital', path: '/departments' },
    { title: 'contact', icon: 'fa-headset', path: '/contact' }
  ];

  aboutFeatures = ['doctors', 'technology', 'care', 'services'];

  whyChooseUs = [
    { name: 'team', icon: 'fa-user-doctor' },
    { name: 'equipment', icon: 'fa-microscope' },
    { name: 'safety', icon: 'fa-shield-heart' },
    { name: 'support', icon: 'fa-headset' }
  ];

  doctors = [
    { id: 1, name: 'doctor1', specialty: 'cardiology', image: 'assets/doctors/doctor-1.webp' },
    { id: 2, name: 'doctor2', specialty: 'neurology', image: 'assets/doctors/doctor-2.webp' },
    { id: 3, name: 'doctor3', specialty: 'orthopedics', image: 'assets/doctors/doctor-3.webp' },
    { id: 4, name: 'doctor4', specialty: 'pediatrics', image: 'assets/doctors/doctor-4.webp' },
    { id: 5, name: 'doctor5', specialty: 'ophthalmology', image: 'assets/doctors/doctor-5.webp' },
    { id: 6, name: 'doctor6', specialty: 'dentistry', image: 'assets/doctors/doctor-6.webp' }
  ];

  statistics = [
    { name: 'doctors', value: 50, icon: 'fa-user-doctor' },
    { name: 'departments', value: 15, icon: 'fa-hospital' },
    { name: 'patients', value: 5000, icon: 'fa-users' },
    { name: 'appointments', value: 10000, icon: 'fa-calendar-check' }
  ];

  doctorBreakpoints = {
    640: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    1024: { slidesPerView: 4 }
  };

  medicalServices = [
    { name: 'emergency', icon: 'fa-truck-medical' },
    { name: 'laboratory', icon: 'fa-flask-vial' },
    { name: 'radiology', icon: 'fa-x-ray' },
    { name: 'surgery', icon: 'fa-bed-pulse' },
    { name: 'outpatient', icon: 'fa-stethoscope' },
    { name: 'pharmacy', icon: 'fa-pills' }
  ];

  testimonials = [
    { id: 1, name: 'patient1', rating: 5 },
    { id: 2, name: 'patient2', rating: 5 },
    { id: 3, name: 'patient3', rating: 4 },
    { id: 4, name: 'patient4', rating: 5 },
    { id: 5, name: 'patient5', rating: 5 },
    { id: 6, name: 'patient6', rating: 4 }
  ];

  stars = [1, 2, 3, 4, 5];

  animatedValues = signal<number[]>(this.statistics.map(() => 0));

  @ViewChild('doctorSwiper') doctorSwiper!: ElementRef<SwiperContainer>;
  @ViewChild('testimonialSwiper') testimonialSwiper!: ElementRef<SwiperContainer>;
  @ViewChild('statisticsSection') statisticsSection!: ElementRef<HTMLElement>;

  ngOnInit(): void {
    this.getAllDepartments();
  }

  ngAfterViewInit(): void {
    const swiper = this.doctorSwiper.nativeElement;

    Object.assign(swiper, {
      slidesPerView: 1,
      spaceBetween: 20,
      breakpoints: this.doctorBreakpoints,
      navigation: false,
      loop: true,
      speed: 4000,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: false
      }
    });

    swiper.initialize();
    this.observeStatistics();
    this.initializeTestimonials();
  }

  getAllDepartments(): void {
    this.departmentService.getAllDepartments().subscribe({
      next: (res) => {
        this.departments.set(res.slice(0, 6));
      }
    });
  }

  pauseSlider(): void {
    const swiper = this.doctorSwiper.nativeElement.swiper;
    const translate = swiper.getTranslate();

    swiper.autoplay.stop();
    swiper.wrapperEl.style.transitionDuration = '0ms';
    swiper.setTranslate(translate);
  }

  resumeSlider(): void {
    const swiper = this.doctorSwiper.nativeElement.swiper;

    swiper.slideTo(swiper.activeIndex, 4000, false);
    swiper.autoplay.start();
  }

  observeStatistics(): void {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        this.animateStatistics();
        observer.disconnect();
      }
    }, { threshold: 0.3 });

    observer.observe(this.statisticsSection.nativeElement);
  }

  animateStatistics(): void {
    const duration = 2000;
    const startTime = performance.now();

    const update = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easing = 1 - Math.pow(1 - progress, 3);

      this.animatedValues.set(
        this.statistics.map(item => Math.floor(item.value * easing))
      );

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  }

  initializeTestimonials(): void {
    const swiper = this.testimonialSwiper.nativeElement;

    Object.assign(swiper, {
      effect: 'cards',
      grabCursor: true,
      loop: true,
      speed: 800,
      navigation: false,
      cardsEffect: {
        perSlideOffset: 8,
        perSlideRotate: 6,
        rotate: true,
        slideShadows: false
      },
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      }
    });

    swiper.initialize();
  }
}