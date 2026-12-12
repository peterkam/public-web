import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from './profile';
@Component({
  selector: 'app-home',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <section class="container home-section">
    <div class="row align-items-center g-5 mb-5">
      <div class="col-lg-8">
        <h1>
          <span class="accent-text">{{ profile.name }}</span>
        </h1>
      </div>
      <div class="col-lg-4">
      </div>
    </div>
    <figure class="portrait-frame">
      <img
        [src]="profile.portrait"
        [alt]="profile.portraitAlt"
        width="1200"
        height="600"
        fetchpriority="high"
      />
      <figcaption><i class="bi bi-person" aria-hidden="true"></i> {{ profile.name }}</figcaption>
    </figure>
    <div class="row g-4 about-section">
      <div class="col-md-4">
        <p class="eyebrow">01 / INTRODUKTION</p>
        <h2>{{ profile.headline }}</h2>
      </div>
      <div class="col-md-8">
        <p class="bio">{{ profile.description }}</p>
        <div class="d-flex flex-wrap gap-3 mt-4">
          <a class="btn btn-dark rounded-pill px-4 py-3" routerLink="/resume"
            >Læs mit resumé
          </a>
          @if (profile.email) {
            <a
              class="btn btn-outline-dark rounded-pill px-4 py-3"
              [href]="'mailto:' + profile.email">
              Kontakt mig
              <i class="bi bi-envelope ms-2" aria-hidden="true"></i>
            </a>
          }
        </div>
      </div>
    </div>
  </section>`,
})
export class Home {
  readonly profile = profile;
}
