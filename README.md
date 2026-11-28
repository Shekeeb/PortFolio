# Mohammed Shekeeb K — Portfolio

Live: https://portfolio-shekeeb.netlify.app/

Personal portfolio built with **Angular 22** (standalone components, signals, zoneless change detection, OnPush), **SCSS**, and static prerendering for fast, crawlable HTML. Deployed on Netlify.

## Scripts

| Command          | What it does                                       |
| ---------------- | -------------------------------------------------- |
| `npm start`      | Dev server at http://localhost:4200                |
| `npm test`       | Unit tests (Vitest)                                |
| `npm run lint`   | ESLint (angular-eslint, incl. a11y rules)          |
| `npm run format` | Prettier                                           |
| `npm run build`  | Prerendered static site → `dist/portfolio/browser` |

CI (`.github/workflows/ci.yml`) runs format check, lint, tests and build on every push and PR.

## Structure

```
src/
  app/
    content/        # models.ts (types) + portfolio.content.ts (all site text)
    core/           # ThemeService, ContactService (EmailJS)
    layout/         # header, footer
    sections/       # hero, about, experience, projects, skills, contact
    shared/         # icon, section-header
  styles/           # SCSS partials (breakpoints)
  styles.scss       # design tokens (light/dark) and shared utilities
resume/resume.html  # resume source (ATS-friendly, single column)
```

## Updating content

- **Site text:** edit `src/app/content/portfolio.content.ts`.
- **Resume PDF:** edit `resume/resume.html`, then
  `google-chrome --headless --no-pdf-header-footer --print-to-pdf=public/files/Mohammed-Shekeeb-K-Resume.pdf resume/resume.html`
