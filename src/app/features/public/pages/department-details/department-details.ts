import { Component, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Department } from '../../../../core/services/department/department';
import { Language } from '../../../../core/services/language/language';
import { IDepartment } from '../../../../core/interfaces/idepartment';
import { ImageUrlPipe } from '../../../../shared/pipes/image-url/image-url-pipe';
import { ISpecialty } from '../../../../core/interfaces/ispecialty';
import { Specialty } from '../../../../core/services/specialty/specialty';

@Component({
  selector: 'app-department-details',
  imports: [RouterLink, TranslatePipe, ImageUrlPipe],
  templateUrl: './department-details.html',
  styleUrl: './department-details.css',
})
export class DepartmentDetails {
  private readonly departmentService = inject(Department);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly languageService = inject(Language);
  private readonly specialtyService = inject(Specialty);

  private readonly params = toSignal(this.activatedRoute.paramMap);
  readonly department = signal<IDepartment | null>(null);
  readonly specialties = signal<ISpecialty[]>([]);

  constructor() {
    effect(() => {
      this.languageService.lang();
      const id = Number(this.params()?.get('id'));
      if (id > 0) {
        this.getDepartment(id);
        this.getSpecialties(id);
      }
    });
  }

  getDepartment(id: number): void {
    this.departmentService.getById(id).subscribe({
      next: (res) => this.department.set(res)
    });
  }


getSpecialties(id: number): void {
  this.specialtyService.getAll().subscribe({
    next: (res: ISpecialty[]) => {
      this.specialties.set(res.filter(s => s.departmentId === id));
    }
  });
}
}