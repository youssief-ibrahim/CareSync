import { Component, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { IDepartment } from '../../../../core/interfaces/idepartment';
import { Language } from '../../../../core/services/language/language';
import { Department } from '../../../../core/services/department/department';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
private readonly departmentService = inject(Department);
private readonly languageService = inject(Language);

readonly departments = signal<IDepartment[]>([]);

constructor() {
  effect(() => {
    this.languageService.lang();
    this.getDepartments();
  });
}

getDepartments(): void {
  this.departmentService.getAll().subscribe({
    next: (res) => {
      this.departments.set(res.slice(0, 5));
    }
  });
}
  readonly quickLinks = [
    { name: 'nav.home', path: '/' },
    { name: 'nav.about', path: '/about' },
    { name: 'nav.departments', path: '/departments' },
    { name: 'nav.doctors', path: '/doctors' },
    { name: 'nav.contact', path: '/contact' }
  ];

  readonly socialLinks = [
    { name: 'Facebook', icon: 'fa-facebook-f' },
    { name: 'Instagram', icon: 'fa-instagram' },
    { name: 'LinkedIn', icon: 'fa-linkedin-in' },
    { name: 'X', icon: 'fa-x-twitter' }
  ];

  
}