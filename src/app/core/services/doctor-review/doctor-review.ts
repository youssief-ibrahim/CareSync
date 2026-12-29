import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ICreateOrUpdateDoctorReview } from '../../interfaces/icreateorupdatedoctorreview';

@Injectable({
  providedIn: 'root',
})
export class DoctorReview {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.baseUrl}/DoctorReviews`;

  getByDoctorId(doctorId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/doctor/${doctorId}`);
  }

  getMyReviews(): Observable<any> {
    return this.http.get(`${this.baseUrl}/my-reviews`);
  }

  create(dto: ICreateOrUpdateDoctorReview): Observable<any> {
    return this.http.post(this.baseUrl, dto);
  }

  update(id: number, dto: ICreateOrUpdateDoctorReview): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}