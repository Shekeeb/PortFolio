import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE, PROJECTS } from '../../content/portfolio.content';
import { Icon } from '../../shared/icon/icon';
import { SectionHeader } from '../../shared/section-header/section-header';

@Component({
  selector: 'app-projects',
  imports: [Icon, SectionHeader],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  protected readonly projects = PROJECTS;
  protected readonly githubUrl = PROFILE.githubUrl;
}
