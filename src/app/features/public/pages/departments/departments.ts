import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { IDepartment } from '../../../../core/interfaces/idepartment';
import { Departmentservice } from '../../../../core/services/departmentservice/departmentservice';

@Component({
  selector: 'app-departments',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './departments.html',
  styleUrl: './departments.css',
})
export class Departments implements OnInit {
  private readonly departmentService = inject(Departmentservice);

  departments = signal<IDepartment[]>([]);
  search = signal('');

  filteredDepartments = computed(() => {
    const search = this.search().trim().toLowerCase();

    return this.departments().filter(department =>
      department.name.toLowerCase().includes(search)
    );
  });

  ngOnInit(): void {
    this.getAllDepartments();
  }

  getAllDepartments(): void {
    this.departmentService.getAllDepartments().subscribe({
      next: (res) => {
        this.departments.set(res);
      }
    });
  }
}