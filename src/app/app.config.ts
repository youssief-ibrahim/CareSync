import { provideToastr } from 'ngx-toastr';
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes,withViewTransitions(),withInMemoryScrolling({scrollPositionRestoration:"top",anchorScrolling:"enabled"})),
    provideHttpClient(withFetch()),
    provideToastr(), // for toster
  ]
};
