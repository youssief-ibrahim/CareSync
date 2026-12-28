import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Language } from '../../services/language/language';
import { environment } from '../../../../environments/environment';

export const languageInterceptor: HttpInterceptorFn = (req, next) => {

  if (!req.url.startsWith(`${environment.baseUrl}/`)) {
    return next(req);
  }

  const language = inject(Language);
  return next(
    req.clone({
      setHeaders: { 'Accept-Language': language.lang(),},
    }),
  );
};