import { inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class Language {

  private readonly translate = inject(TranslateService);

  private readonly currentLang = signal<'ar' | 'en'>('en');

  readonly lang = this.currentLang.asReadonly();

  constructor() {
    const savedLang = localStorage.getItem('language');

    this.setLanguage(savedLang === 'ar' ? 'ar' : 'en');
  }

  setLanguage(lang: 'ar' | 'en'): void {
    this.currentLang.set(lang);

    this.translate.use(lang);

    localStorage.setItem('language', lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  toggleLanguage(): void {
    this.setLanguage(this.lang() === 'en' ? 'ar' : 'en');
  }
}
