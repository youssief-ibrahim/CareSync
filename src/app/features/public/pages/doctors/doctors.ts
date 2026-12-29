import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Doctor } from '../../../../core/services/doctor/doctor';
import { Department } from '../../../../core/services/department/department';
import { Specialty } from '../../../../core/services/specialty/specialty';
import { Language } from '../../../../core/services/language/language';
import { IDoctor } from '../../../../core/interfaces/idoctor';
import { IDepartment } from '../../../../core/interfaces/idepartment';
import { ISpecialty } from '../../../../core/interfaces/ispecialty';
import { ImageUrlPipe } from '../../../../shared/pipes/image-url/image-url-pipe';

@Component({
  selector: 'app-doctors',
  imports: [RouterLink, TranslatePipe, ImageUrlPipe],
  templateUrl: './doctors.html',
  styleUrl: './doctors.css',
})
export class Doctors {
  private readonly doctorService = inject(Doctor);
  private readonly departmentService = inject(Department);
  private readonly specialtyService = inject(Specialty);
  private readonly languageService = inject(Language);

  readonly doctors = signal<IDoctor[]>([]);
  readonly departments = signal<IDepartment[]>([]);
  readonly specialties = signal<ISpecialty[]>([]);

  readonly search = signal('');
  readonly departmentId = signal<number | undefined>(undefined);
  readonly specialtyId = signal<number | undefined>(undefined);
  readonly isAvailable = signal<boolean | undefined>(undefined);

  readonly filteredSpecialties = computed(() =>
    this.departmentId()
      ? this.specialties().filter(s => s.departmentId === this.departmentId())
      : this.specialties()
  );

  constructor() {
    effect(() => {
      this.languageService.lang();
      this.getDepartments();
      this.getSpecialties();
    });

    effect((onCleanup) => {
      this.languageService.lang();
      const request = this.getDoctors();
      onCleanup(() => request.unsubscribe());
    });
  }

  getDoctors() {
    return this.doctorService.getAll({
      name: this.search().trim(),
      departmentId: this.departmentId(),
      specialtyId: this.specialtyId(),
      isAvailable: this.isAvailable()
    }).subscribe({
      next: (res) => this.doctors.set(res)
    });
  }

  getDepartments(): void {
    this.departmentService.getAll().subscribe({
      next: (res) => this.departments.set(res)
    });
  }

  getSpecialties(): void {
    this.specialtyService.getAll().subscribe({
      next: (res) => this.specialties.set(res)
    });
  }

  changeDepartment(value: string): void {
    this.departmentId.set(value ? Number(value) : undefined);
    this.specialtyId.set(undefined);
  }

  changeSpecialty(value: string): void {
    this.specialtyId.set(value ? Number(value) : undefined);
  }

  changeAvailability(value: string): void {
    this.isAvailable.set(value === '' ? undefined : value === 'true');
  }

  resetFilters(): void {
    this.search.set('');
    this.departmentId.set(undefined);
    this.specialtyId.set(undefined);
    this.isAvailable.set(undefined);
  }
}