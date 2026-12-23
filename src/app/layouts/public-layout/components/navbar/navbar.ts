import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Language } from '../../../../core/services/language/language';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  readonly languageService = inject(Language);

  isMenuOpen = signal(false);
  isLanguageOpen = signal(false);

  links = [
    { name: 'nav.home', path: '/' },
    { name: 'nav.about', path: '/about' },
    { name: 'nav.departments', path: '/departments' },
    { name: 'nav.doctors', path: '/doctors' },
    { name: 'nav.services', path: '/services' },
    { name: 'nav.contact', path: '/contact' }
  ];

  toggleMenu(): void {
    this.isMenuOpen.update(value => !value);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  toggleLanguage(): void {
    this.isLanguageOpen.update(value => !value);
  }

  changeLanguage(lang: 'en' | 'ar'): void {
    this.languageService.setLanguage(lang);
    this.isLanguageOpen.set(false);
  }
}