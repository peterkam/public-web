import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from './profile';
@Component({
  selector: 'app-home',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <section class="home-hero" aria-labelledby="home-title">
    <div class="hero-portrait" aria-hidden="true">
      <img [src]="profile.portrait" alt="" width="490" height="331" fetchpriority="high" />
    </div>
    <div class="hero-content">
      <div class="hero-bottom">
        <div class="hero-identity">
          <h1 id="home-title">{{ profile.name }}</h1>
          <p class="hero-caption">{{ profile.heroCaption }}</p>
        </div>
        <aside class="hero-contact" aria-label="Kontaktoplysninger">
          @if (profile.email) {
            <a [href]="'mailto:' + profile.email">
              <i class="bi bi-envelope" aria-hidden="true"></i>{{ profile.email }}
            </a>
          }
          <a routerLink="/resume">
            <i class="bi bi-file-earmark-person" aria-hidden="true"></i>Læs mit resumé
          </a>
        </aside>
      </div>
    </div>
    <span class="hero-index" aria-hidden="true">01</span>
  </section>`,
})
export class Home {
  readonly profile = profile;
}
