import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SwiperContainer } from 'swiper/element';

@Component({
  selector: 'app-home',
  imports: [RouterLink,TranslatePipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit {
  quickActions = [
  { title: 'book', icon: 'fa-calendar-check', path: '/doctors' },
  { title: 'doctors', icon: 'fa-user-doctor', path: '/doctors' },
  { title: 'departments', icon: 'fa-hospital', path: '/departments' },
  { title: 'contact', icon: 'fa-headset', path: '/contact' }
];
 aboutFeatures = ['doctors','technology','care','services'];

 departments = [
  { name: 'cardiology', icon: 'fa-heart-pulse' },
  { name: 'neurology', icon: 'fa-brain' },
  { name: 'orthopedics', icon: 'fa-bone' },
  { name: 'pediatrics', icon: 'fa-baby' },
  { name: 'ophthalmology', icon: 'fa-eye' },
  { name: 'dentistry', icon: 'fa-tooth' }
];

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

doctorBreakpoints = {
  640: { slidesPerView: 2 },
  768: { slidesPerView: 3 },
  1024: { slidesPerView: 4 }
};

@ViewChild('doctorSwiper') doctorSwiper!: ElementRef<SwiperContainer>;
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
}
