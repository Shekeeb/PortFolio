import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILLS } from '../../content/portfolio.content';
import { SectionHeader } from '../../shared/section-header/section-header';

@Component({
  selector: 'app-skills',
  imports: [SectionHeader],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="section container" aria-labelledby="skills-title">
      <app-section-header label="Skills" title="Technical skills" headingId="skills-title" />
      <dl class="grid">
        @for (group of groups; track group.name) {
          <div class="group reveal">
            <dt>{{ group.name }}</dt>
            <dd>
              <ul class="tags">
                @for (skill of group.skills; track skill) {
                  <li class="tag">{{ skill }}</li>
                }
              </ul>
            </dd>
          </div>
        }
      </dl>
    </section>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1.25rem;
    }
    .group {
      padding: 1.25rem 1.5rem;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--surface);
    }
    dt {
      font-weight: 600;
      margin-bottom: 0.85rem;
    }
  `,
})
export class Skills {
  protected readonly groups = SKILLS;
}
