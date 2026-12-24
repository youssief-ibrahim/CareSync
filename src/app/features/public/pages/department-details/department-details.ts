import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { IDepartment } from '../../../../core/interfaces/idepartment';
import { Departmentservice } from '../../../../core/services/departmentservice/departmentservice';

@Component({
  selector: 'app-department-details',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './department-details.html',
  styleUrl: './department-details.css',
})
export class DepartmentDetails implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly departmentService = inject(Departmentservice);

  department = signal<IDepartment | null>(null);

  ngOnInit(): void {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));

    if (id > 0) {
      this.getDepartmentById(id);
    }
  }

  getDepartmentById(id: number): void {
    this.departmentService.getDepartmentById(id).subscribe({
      next: (res) => {
        this.department.set(res);
      }
    });
  }
}