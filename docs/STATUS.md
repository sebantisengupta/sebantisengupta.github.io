# Project status

## Goal

Personal website for Sebanti Sengupta at https://sebantisengupta.github.io, built with Astro.

- **Main purpose:** a showcase of her professional skills.
- **Plus:** separate pages for things she creates, both work related to her profession and hobbies.
  These grow over time, so they are content collections (one file per item).
- **How we work:** Claude guides her through the build, step by step.

## Milestones

### Setup

- [x] Repo scaffold: Astro, Prettier, TypeScript check
- [x] Claude Code hooks: protect files, auto-format, session handover, wrap-up trigger
- [x] Git hooks: pre-commit format, pre-push check + build
- [x] CI/CD workflow: `.github/workflows/deploy.yml`
- [x] Wrap-up procedure: `/wrap-up` skill, `scripts/cleanup.mjs`, `docs/HANDOVER.md`, `docs/STATUS.md`
- [x] Git identity set (GitHub noreply email)
- [x] GitHub repo created, Pages source set to GitHub Actions, first push

### Build (guided)

- [ ] 1. Add CVs to `private/`; Claude reads them and drafts a content inventory (skills,
      experience, projects, hobbies)
- [ ] 2. Choose the site's tone and look (direction, colors, type) from a few concrete options
- [ ] 3. Site structure: home, about/experience, skills, professional work, hobbies, contact
- [ ] 4. Base layout: header/nav, footer, design tokens, dark mode
- [ ] 5. Home page: hero + skill highlights
- [ ] 6. Experience/skills page from the CV content
- [ ] 7. Content collections for professional work and hobbies, with index + detail pages
- [ ] 8. Contact and a downloadable, redacted CV (user-approved)
- [ ] 9. SEO and polish: titles, descriptions, Open Graph images, favicon, sitemap, 404 page
- [ ] 10. Accessibility and performance pass (Lighthouse)

## Current focus

Step 1: waiting for the CVs in `private/`.

## Known issues

- None.

## Ideas suggested

<!-- One idea per new thread (see CLAUDE.md). Format: - YYYY-MM-DD: idea (taken up? yes/no/later) -->

## Changelog

### 2026-11-28

- Scaffolded the Astro site with a placeholder home page.
- Added Claude Code hooks, Husky git hooks, the GitHub Pages deploy workflow and the CLAUDE.md rules.
- Added the wrap-up procedure and the session handover.
- Set the git identity, created the GitHub repo and enabled Pages via Actions.
- Added the gitignored `private/` folder for CVs and the "new idea every thread" rule.
