import { Component, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Department } from '../../../../core/services/department/department';
import { Language } from '../../../../core/services/language/language';
import { IDepartment } from '../../../../core/interfaces/idepartment';
import { ImageUrlPipe } from '../../../../shared/pipes/image-url/image-url-pipe';

@Component({
  selector: 'app-departments',
  imports: [RouterLink, TranslatePipe, ImageUrlPipe],
  templateUrl: './departments.html',
  styleUrl: './departments.css',
})
export class Departments {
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
      next: (res) => this.departments.set(res)
    });
  }
}