import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Consistent section heading: small label + h2. The h2 id is used for aria-labelledby. */
@Component({
  selector: 'app-section-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="label">{{ label() }}</p>
    <h2 [id]="headingId()">{{ title() }}</h2>
  `,
  styles: `
    :host {
      display: block;
      margin-bottom: 2.5rem;
    }
    .label {
      font: 600 0.78rem/1 var(--font-mono);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 0.75rem;
    }
    h2 {
      font-size: clamp(1.75rem, 3.5vw, 2.25rem);
      line-height: 1.2;
      letter-spacing: -0.02em;
    }
  `,
})
export class SectionHeader {
  readonly label = input.required<string>();
  readonly title = input.required<string>();
  readonly headingId = input.required<string>();
}
