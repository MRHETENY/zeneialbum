/*
* File: app.routes.ts
* Author: Márton Róbert Hetény
* Copyright: 2026, Márton Róbert Hetény
* Group: II-E
* Date: 2026-12-06
* Github: https://github.com/MRHETENY/zeneialbum
* Licenc: MIT
*/

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Album } from './album/album';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'album', component: Album },
  { path: 'about', component: About }
];