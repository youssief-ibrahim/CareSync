import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ICreateOrUpdateDoctorSchedule } from '../../interfaces/icreateorupdatedoctorschedule';

@Injectable({
  providedIn: 'root',
})
export class DoctorSchedule {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.baseUrl}/DoctorSchedules`;

  getByDoctorId(doctorId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/doctor/${doctorId}`);
  }

  getById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  create(dto: ICreateOrUpdateDoctorSchedule): Observable<any> {
    return this.http.post(this.baseUrl, dto);
  }

  update(id: number, dto: ICreateOrUpdateDoctorSchedule): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}