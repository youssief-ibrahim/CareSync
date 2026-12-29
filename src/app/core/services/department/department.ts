import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ICreateOrUpdateDepartment } from '../../interfaces/icreateorupdatedepartment';

@Injectable({
  providedIn: 'root',
})
export class Department {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.baseUrl}/Departments`;

  getAll(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  getById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  getForEdit(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}/edit`);
  }

  create(dto: ICreateOrUpdateDepartment): Observable<any> {
    return this.http.post(this.baseUrl, dto);
  }

  update(id: number, dto: ICreateOrUpdateDepartment): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  uploadImage(id: number, image: File): Observable<any> {
    const formData = new FormData();
    formData.append('Image', image);
    return this.http.post(`${this.baseUrl}/${id}/image`, formData);
  }
}