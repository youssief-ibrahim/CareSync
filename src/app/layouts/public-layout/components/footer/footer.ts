import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {

  currentYear = new Date().getFullYear();

  quickLinks = [
    { name: 'home', path: '/' },
    { name: 'about', path: '/about' },
    { name: 'departments', path: '/departments' },
    { name: 'doctors', path: '/doctors' },
    { name: 'services', path: '/services' },
    { name: 'contact', path: '/contact' }
  ];

  departments = [
    'cardiology',
    'neurology',
    'orthopedics',
    'pediatrics',
    'ophthalmology',
    'dentistry'
  ];

  socialLinks = [
    { name: 'Facebook', icon: 'fa-facebook-f' },
    { name: 'Instagram', icon: 'fa-instagram' },
    { name: 'LinkedIn', icon: 'fa-linkedin-in' },
    { name: 'X', icon: 'fa-x-twitter' }
  ];
}