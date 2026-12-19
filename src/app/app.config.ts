import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import Aura from '@primeuix/themes/aura';
import { routes } from './app.routes';
import { providePrimeNG } from 'primeng/config';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    providePrimeNG({
      license:
        'eyJpZCI6ImIyODU1ZjJmLTQ4NDUtNGM3Zi1hZWM1LWQzNmFkMGY3YTI1YiIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3ODY2MzMyMzYsImV4cCI6MTgxODE2OTIzNn0.-a4OJXAKKM9q3fC6PJ8TyCMrRDGnoivoORTbFreE1hqvA23uSZDcQn_VeC4nRB45TN0cYqUvOitnY4n_TpVSCA',
      ripple: true,
      theme: {
        preset: Aura,
        options: {
          prefix: 'p',
          darkModeSelector: '.dark',

          cssVariables: true,

        },
      },
    }),

  ]
};


