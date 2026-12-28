import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { IStatistics } from '../../interfaces/istatistics';

@Injectable({
  providedIn: 'root',
})
export class Statistics {
  private readonly http = inject(HttpClient);

  getStatistics(): Observable<any> {
    return this.http.get<any>(`${environment.baseUrl}/Statistics`);
  }
}