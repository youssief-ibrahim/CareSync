import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class Language {

  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);

  private readonly storageKey = 'caresync-language';

  currentLanguage = signal<'en' | 'ar'>('en');

  constructor() {
    const savedLanguage = localStorage.getItem(this.storageKey);

    this.setLanguage(savedLanguage === 'ar' ? 'ar' : 'en');
  }

  setLanguage(lang: 'en' | 'ar'): void {

    this.currentLanguage.set(lang);

    this.translate.use(lang);

    localStorage.setItem(this.storageKey, lang);

    this.document.documentElement.lang = lang;
    this.document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  toggleLanguage(): void {
    this.setLanguage(
      this.currentLanguage() === 'en' ? 'ar' : 'en'
    );
  }
}