import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ThemeService } from '../../core/theme.service';
import { PROFILE } from '../../content/portfolio.content';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-header',
  imports: [Icon],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.scrolled]': 'scrolled()', '(window:scroll)': 'onScroll()' },
})
export class Header {
  protected readonly theme = inject(ThemeService);
  protected readonly resumeUrl = PROFILE.resumeUrl;
  protected readonly nav = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ] as const;
  protected readonly scrolled = signal(false);
  /** Section currently in view, highlighted in the nav. */
  protected readonly active = signal<string | null>(null);
  private readonly menu = viewChild.required<ElementRef<HTMLElement>>('menu');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.theme.sync();
      this.observeSections(destroyRef);
    });
  }

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }

  protected toggleTheme(event: MouseEvent): void {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.theme.toggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  }

  /** Close the mobile popover after navigating. No-op on desktop where it is never "open". */
  protected closeMenu(): void {
    const el = this.menu().nativeElement;
    if (el.matches(':popover-open')) el.hidePopover();
  }

  private observeSections(destroyRef: DestroyRef): void {
    if (typeof IntersectionObserver === 'undefined') return;
    // A section counts as active when it crosses a band just below the header.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // The hero (#top) clears the highlight; other sections set it.
          if (entry.isIntersecting)
            this.active.set(entry.target.id === 'top' ? null : entry.target.id);
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    for (const id of ['top', ...this.nav.map((item) => item.id)]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    destroyRef.onDestroy(() => observer.disconnect());
  }
}
