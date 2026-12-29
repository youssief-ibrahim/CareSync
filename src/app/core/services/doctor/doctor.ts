import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { IDoctorParams } from '../../interfaces/idoctorparams';
import { ICreateDoctor } from '../../interfaces/icreatedoctor';
import { IUpdateDoctor } from '../../interfaces/iupdatedoctor';
import { IUpdateDoctorProfile } from '../../interfaces/iupdatedoctorprofile';

@Injectable({
  providedIn: 'root',
})
export class Doctor {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.baseUrl}/Doctors`;

  getAll(doctorParams?: IDoctorParams): Observable<any> {
    let params = new HttpParams();

    if (doctorParams?.name)
      params = params.set('name', doctorParams.name);

    if (doctorParams?.departmentId)
      params = params.set('departmentId', doctorParams.departmentId);

    if (doctorParams?.specialtyId)
      params = params.set('specialtyId', doctorParams.specialtyId);

    if (doctorParams?.isAvailable !== undefined)
      params = params.set('isAvailable', doctorParams.isAvailable);

    return this.http.get(this.baseUrl, { params });
  }

  getById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  getForEdit(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}/edit`);
  }

  getMyProfile(): Observable<any> {
    return this.http.get(`${this.baseUrl}/me`);
  }

  updateMyProfile(dto: IUpdateDoctorProfile): Observable<any> {
    return this.http.put(`${this.baseUrl}/me`, dto);
  }

  uploadMyImage(image: File): Observable<any> {
    const formData = new FormData();
    formData.append('Image', image);
    return this.http.post(`${this.baseUrl}/me/image`, formData);
  }

  uploadImage(id: number, image: File): Observable<any> {
    const formData = new FormData();
    formData.append('Image', image);
    return this.http.post(`${this.baseUrl}/${id}/image`, formData);
  }

  create(dto: ICreateDoctor): Observable<any> {
    return this.http.post(this.baseUrl, dto);
  }

  update(id: number, dto: IUpdateDoctor): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}