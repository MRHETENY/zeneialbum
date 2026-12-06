/*
* File: app.config.ts
* Author: Márton Róbert Hetény
* Copyright: 2026, Márton Róbert Hetény
* Group: II-E
* Date: 2026-12-06
* Github: https://github.com/MRHETENY/zeneialbum
* Licenc: MIT
*/

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};