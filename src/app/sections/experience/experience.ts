import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCE } from '../../content/portfolio.content';
import { SectionHeader } from '../../shared/section-header/section-header';

@Component({
  selector: 'app-experience',
  imports: [DatePipe, SectionHeader],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly roles = EXPERIENCE;
}
