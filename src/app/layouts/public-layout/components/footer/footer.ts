import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { IDepartment } from '../../../../core/interfaces/idepartment';
import { Departmentservice } from '../../../../core/services/departmentservice/departmentservice';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {
  private readonly departmentService = inject(Departmentservice);

  currentYear = new Date().getFullYear();
  departments = signal<IDepartment[]>([]);

  quickLinks = [
    { name: 'home', path: '/' },
    { name: 'about', path: '/about' },
    { name: 'departments', path: '/departments' },
    { name: 'doctors', path: '/doctors' },
    { name: 'services', path: '/services' },
    { name: 'contact', path: '/contact' }
  ];

  socialLinks = [
    { name: 'Facebook', icon: 'fa-facebook-f' },
    { name: 'Instagram', icon: 'fa-instagram' },
    { name: 'LinkedIn', icon: 'fa-linkedin-in' },
    { name: 'X', icon: 'fa-x-twitter' }
  ];

  ngOnInit(): void {
    this.getAllDepartments();
  }

  getAllDepartments(): void {
    this.departmentService.getAllDepartments().subscribe({
      next: (res) => {
        this.departments.set(res.slice(0, 6));
      }
    });
  }
}