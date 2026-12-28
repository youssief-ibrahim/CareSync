import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Department {
  private readonly http = inject(HttpClient);

  getAll(): Observable<any[]> {
    return this.http.get<any>(`${environment.baseUrl}/Departments`);
  }
}
