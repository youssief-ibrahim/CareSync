import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Departmentservice {
  private readonly httpClient = inject(HttpClient);

  getAllDepartments(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/Department`);
  }

  getDepartmentById(id: number): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/Department/${id}`);
  }

  addDepartment(data: object): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}/Department`, data);
  }

  updateDepartment(id: number, data: object): Observable<any> {
    return this.httpClient.put(`${environment.baseUrl}/Department/${id}`, data);
  }

  deleteDepartment(id: number): Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}/Department/${id}`);
  }
}