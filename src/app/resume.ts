import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { profile } from './profile';
@Component({
  selector: 'app-resume',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <section class="container resume-section">
    <p class="eyebrow">02 / BAGGRUND</p>
    <div class="d-flex flex-wrap align-items-end justify-content-between gap-4 mb-5">
      <div>
        <h1>Mit resumé<span class="accent-text">.</span></h1>
        <p class="bio mt-4 mb-0">{{ profile.resume.summary }}</p>
      </div>
      <button class="btn btn-outline-dark rounded-pill px-4 py-3 print-hide" (click)="print()">
        <i class="bi bi-printer me-2" aria-hidden="true"></i> Print resumé
      </button>
    </div>
    <div class="resume-block row g-4">
      <div class="col-md-4">
        <h2><i class="bi bi-briefcase me-2" aria-hidden="true"></i> Erfaring</h2>
      </div>
      <div class="col-md-8">
        @for (job of profile.resume.experience; track $index) {
          <article class="resume-entry">
            <p class="eyebrow">{{ job.period }}</p>
            <h3>{{ job.role }}</h3>
            <p class="fw-semibold">{{ job.company }}</p>
            <p>{{ job.description }}</p>
          </article>
        } @empty {
          <p class="empty-state">Erfaring vil blive tilføjet her.</p>
        }
      </div>
    </div>
    <div class="resume-block row g-4">
      <div class="col-md-4">
        <h2><i class="bi bi-mortarboard me-2" aria-hidden="true"></i> Uddannelse</h2>
      </div>
      <div class="col-md-8">
        @for (item of profile.resume.education; track $index) {
          <article class="resume-entry">
            <p class="eyebrow">{{ item.period }}</p>
            <h3>{{ item.qualification }}</h3>
            <p>{{ item.institution }}</p>
          </article>
        } @empty {
          <p class="empty-state">Uddannelse og kvalifikationer vil blive tilføjet her.</p>
        }
      </div>
    </div>
    <div class="resume-block row g-4">
      <div class="col-md-4">
        <h2><i class="bi bi-stars me-2" aria-hidden="true"></i> Færdigheder</h2>
      </div>
      <div class="col-md-8">
        @if (profile.resume.skills.length) {
          <label class="form-label print-hide" for="skill-search">Filtrer færdigheder</label
          ><input
            class="form-control mb-3 print-hide"
            id="skill-search"
            type="search"
            placeholder="Søg færdigheder"
            [value]="query()"
            (input)="query.set($any($event.target).value)"
          />
          <div class="d-flex flex-wrap gap-2">
            @for (skill of filteredSkills(); track skill) {
              <span class="skill-badge">{{ skill }}</span>
            } @empty {
              <p role="status">Ingen matchende færdigheder.</p>
            }
          </div>
        } @else {
          <p class="empty-state">Færdigheder og ekspertiseområder.</p>
        }
      </div>
    </div>
  </section>`,
})
export class Resume {
  readonly profile = profile;
  readonly query = signal('');
  readonly filteredSkills = computed(() =>
    profile.resume.skills.filter((skill) =>
      skill.toLowerCase().includes(this.query().toLowerCase()),
    ),
  );
  print() {
    window.print();
  }
}
