import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';
import { EMAILJS, EXPERIENCE, PROJECTS } from './content/portfolio.content';

describe('App', () => {
  let http: HttpTestingController;

  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  async function settle(): Promise<void> {
    await TestBed.inject(ApplicationRef).whenStable();
  }

  function fill(el: HTMLElement, id: string, value: string): void {
    const input = el.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${id}`)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('renders a single h1 and every section heading for crawlers', async () => {
    const el = await render();
    expect(el.querySelectorAll('h1')).toHaveLength(1);
    expect(el.querySelector('h1')?.textContent).toContain('Mohammed Shekeeb K');
    for (const id of ['about', 'experience', 'projects', 'skills', 'contact']) {
      expect(el.querySelector(`section#${id} h2`), id).not.toBeNull();
    }
  });

  it('renders all roles with machine-readable dates and all projects', async () => {
    const el = await render();
    expect(el.querySelectorAll('#experience article')).toHaveLength(EXPERIENCE.length);
    expect(el.querySelector('#experience time')?.getAttribute('datetime')).toBe(
      EXPERIENCE[0].start,
    );
    expect(el.querySelector('#experience .period')?.textContent).toContain('May 2026');
    expect(el.querySelectorAll('#projects article')).toHaveLength(PROJECTS.length);
  });

  it('does not send the contact form while it is invalid', async () => {
    const el = await render();
    el.querySelector<HTMLButtonElement>('#contact button[type=submit]')!.click();
    await settle();
    expect(el.querySelectorAll('#contact small')).toHaveLength(4);
    http.expectNone(EMAILJS.endpoint);
  });

  it('sends a valid contact form to EmailJS and confirms', async () => {
    const el = await render();
    fill(el, 'cf-name', 'Recruiter');
    fill(el, 'cf-email', 'recruiter@example.com');
    fill(el, 'cf-subject', 'Role');
    fill(el, 'cf-message', 'We would like to talk to you.');
    el.querySelector<HTMLButtonElement>('#contact button[type=submit]')!.click();

    const req = http.expectOne(EMAILJS.endpoint);
    expect(req.request.body.template_params).toEqual({
      from_name: 'Recruiter',
      from_email: 'recruiter@example.com',
      subject: 'Role',
      message: 'We would like to talk to you.',
    });
    req.flush('OK');
    await settle();
    expect(el.querySelector('#contact .ok')).not.toBeNull();
  });

  it('toggles and persists the theme', async () => {
    const el = await render();
    const before = document.documentElement.dataset['theme'] ?? 'light';
    el.querySelector<HTMLButtonElement>('app-header .actions .icon-btn')!.click();
    const after = document.documentElement.dataset['theme'];
    expect(after).not.toBe(before);
    expect(localStorage.getItem('theme')).toBe(after);
  });
});
