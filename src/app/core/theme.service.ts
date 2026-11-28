import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const ATTR = 'data-theme';

/**
 * Light/dark theme. The initial value is applied by an inline script in index.html
 * before first paint (avoids a flash); this service reads it back and owns changes.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly _theme = signal<Theme>(this.read());

  readonly theme = this._theme.asReadonly();

  /** Re-read the theme set by the pre-paint script (call after hydration). */
  sync(): void {
    this._theme.set(this.read());
  }

  /**
   * Switch theme. When supported, animates a circular reveal from `origin`
   * (e.g. the toggle button's centre) using the View Transitions API.
   */
  toggle(origin?: { x: number; y: number }): void {
    const next: Theme = this._theme() === 'dark' ? 'light' : 'dark';
    const apply = () => this.apply(next);
    const doc = this.root.ownerDocument;
    const reduceMotion = doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!origin || reduceMotion || typeof doc.startViewTransition !== 'function') {
      apply();
      return;
    }
    const { innerWidth: w, innerHeight: h } = doc.defaultView!;
    const radius = Math.hypot(Math.max(origin.x, w - origin.x), Math.max(origin.y, h - origin.y));
    this.root.style.setProperty('--vt-x', `${origin.x}px`);
    this.root.style.setProperty('--vt-y', `${origin.y}px`);
    this.root.style.setProperty('--vt-r', `${radius}px`);
    doc.startViewTransition(apply);
  }

  private apply(theme: Theme): void {
    this._theme.set(theme);
    this.root.setAttribute(ATTR, theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage can be unavailable (private mode); the theme still applies for this visit.
    }
  }

  // getAttribute rather than dataset: the server-side DOM used for prerendering lacks dataset.
  private read(): Theme {
    return this.root.getAttribute(ATTR) === 'dark' ? 'dark' : 'light';
  }
}
