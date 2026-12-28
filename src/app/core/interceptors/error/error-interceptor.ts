import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  if (!req.url.startsWith(`${environment.baseUrl}/`)) {
    return next(req);
  }

  const toastr = inject(ToastrService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      if (typeof error.error === 'string' && error.error.trim()) {
        toastr.error(error.error);
      }
      else if (error.error?.errors) {
        const errors = Object.values( error.error.errors).flat() as string[];
        errors.forEach(message => toastr.error(message));
      }
      else if (error.error?.detail) {
        toastr.error(error.error.detail);
      }
      else {
        switch (error.status) {
          case 0:
            toastr.error('Unable to connect to the server.');
            break;
          case 400:
            toastr.error('Bad request.');
            break;
          case 401:
            toastr.error('Unauthorized.');
            break;
          case 403:
            toastr.error('Access denied.');
            break;
          case 404:
            toastr.error('Resource not found.');
            break;
          case 409:
            toastr.error('Conflict occurred.');
            break;
          case 500:
            toastr.error('Internal server error.');
            break;
          default:
            toastr.error('Something went wrong.');
        }
      }

      return throwError(() => error);
    }),
  );
};