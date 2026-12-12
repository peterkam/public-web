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
      <p class="hero-intro">{{ profile.heroIntro }}</p>
      <div class="hero-bottom">
        <aside class="hero-contact" aria-label="Kontaktoplysninger">
          <span class="status-dot" aria-hidden="true"></span>
          @if (profile.email) {
            <a [href]="'mailto:' + profile.email">
              <i class="bi bi-envelope" aria-hidden="true"></i>{{ profile.email }}
            </a>
          }
          <a routerLink="/resume">
            <i class="bi bi-file-earmark-person" aria-hidden="true"></i>Læs mit resumé
          </a>
        </aside>
        <h1 id="home-title">
          {{ profile.heroLead }} <strong>{{ profile.heroAccent }}</strong>
        </h1>
      </div>
    </div>
    <span class="hero-index" aria-hidden="true">01</span>
  </section>`,
})
export class Home {
  readonly profile = profile;
}
