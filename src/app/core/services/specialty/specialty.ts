import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ICreateOrUpdateSpecialty } from '../../interfaces/icreateorupdatespecialty';

@Injectable({
  providedIn: 'root',
})
export class Specialty {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.baseUrl}/Specialties`;

  getAll(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  getById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  getForEdit(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}/edit`);
  }

  create(dto: ICreateOrUpdateSpecialty): Observable<any> {
    return this.http.post(this.baseUrl, dto);
  }

  update(id: number, dto: ICreateOrUpdateSpecialty): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}