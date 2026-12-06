/*
* File: app.ts
* Author: Márton Róbert Hetény
* Copyright: 2026, Márton Róbert Hetény
* Group: II-E
* Date: 2026-12-06
* Github: https://github.com/MRHETENY/zeneialbum
* Licenc: MIT
*/

import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'zeneialbum';
}