import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { finalize } from 'rxjs';
import { environment } from '../../../../environments/environment';

let activeRequests = 0;

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  
  if (!req.url.startsWith(`${environment.baseUrl}/`)) {
    return next(req);
  }

  const spinner = inject(NgxSpinnerService);

  activeRequests++;
  if (activeRequests === 1) {
    spinner.show();
  }

  return next(req).pipe(
    finalize(() => {
      activeRequests--;
      if (activeRequests === 0) {
        spinner.hide();
      }
    }),
  );
};