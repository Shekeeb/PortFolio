import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AWARDS, CERTIFICATIONS, EDUCATION, PROFILE } from '../../content/portfolio.content';
import { Icon } from '../../shared/icon/icon';
import { SectionHeader } from '../../shared/section-header/section-header';

@Component({
  selector: 'app-about',
  imports: [Icon, SectionHeader],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly profile = PROFILE;
  protected readonly education = EDUCATION;
  protected readonly certifications = CERTIFICATIONS;
  protected readonly awards = AWARDS;
}
