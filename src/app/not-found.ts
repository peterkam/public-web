import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `<section class="container resume-section">
    <p class="eyebrow">404 / PAGE NOT FOUND</p>
    <h1>A wrong turn<span class="accent-text">.</span></h1>
    <p class="bio my-4">Siden findes ikke.</p>
    <a class="btn btn-dark rounded-pill px-4 py-3" routerLink="/">Tilbage til hjemmesiden</a>
  </section>`,
})
export class NotFound {}
