import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../../content/portfolio.content';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container inner">
      <p>© {{ year }} {{ profile.name }}</p>
      <ul class="links">
        @for (link of profile.links; track link.label) {
          <li>
            <a
              class="icon-btn"
              [href]="link.href"
              target="_blank"
              rel="noopener"
              [attr.aria-label]="link.label"
            >
              <app-icon [name]="link.icon" />
            </a>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    :host {
      display: block;
      border-top: 1px solid var(--border);
    }
    .inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding-block: 1.5rem;
    }
    p {
      color: var(--text-muted);
      font-size: 0.875rem;
    }
    .links {
      display: flex;
      gap: 0.25rem;
    }
  `,
})
export class Footer {
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
}
