# Project status

## Goal

Personal website for Sebanti Sengupta at https://sebantisengupta.github.io, built with Astro.

- **Main purpose:** a showcase of her professional skills.
- **Plus:** separate pages for things she creates, both work related to her profession and hobbies.
  These grow over time, so they are content collections (one file per item).
- **How we work:** Claude guides her through the build, step by step. Everything about the site
  should reflect her personality and character.

**Design finalised:** no (design-phase rules in CLAUDE.md apply until this says yes)
**Launched:** no (pushes publish only the noindex holding page; see the launch checklist in CLAUDE.md)

## Target launch window (agreed 2026-11-28)

The site is a job-hunting tool **now**: she is available immediately and looking for work. A clean,
professional v1 that is live soon does more for her than a perfect site in three months, and design
exploration with no deadline would expand to fill the time.

- **Design exploration: two to three more threads at most** (design threads 2–4; thread 1 was
  2026-11-28). In those threads, personality questions, reference sites and options continue as
  normal.
- **Then decide and build v1** from her favourite template, and launch it. **Target: v1 live by
  2026-12-12.**
- **That date has passed (noted 2026-12-26).** She needs to agree a new one; ask at the start of the
  next design thread.
- **After launch, keep refining.** Personality deepens through new pages, hobby projects and the
  playable scenario, without holding back what employers need to see.
- **Design threads used: 1 of 4.** Increment this at every wrap-up of a thread that did design work.
  From the third design thread on, start steering toward a decision. (The thread of 2026-12-26 went
  to the locked page, so it doesn't count.)

## Design principle: the ten-second test

A busy hiring manager decides within about ten seconds whether to keep reading. The first screen
must say **what she does and why she's good at it**, at a glance: role, the core offer, and a proof
point or two. Personality shapes **how** that's said (tone, color, type, voice), never crowds it
out. Every design option and template gets checked against this test.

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

- [x] 1. Base CVs added (in `master/`, gitignored; `base-cv-v3` is the source of truth) and read
- [ ] 1b. User answers: hobbies, shareable work samples. (Contact decided: LinkedIn only.)
- [ ] 2. Find a design that reflects her personality: personality questions, reference sites and
      options each thread; approved looks saved as templates (`docs/TEMPLATES.md`). A and B are
      both kept open. Previews at `/preview/`; shared content in `src/data/profile.ts`.
- [ ] 3. Site structure: home, about/experience, skills, professional work, hobbies, contact
- [ ] 4. Base layout: header/nav, footer, design tokens, dark mode
- [ ] 5. Home page: hero + skill highlights
- [ ] 6. Experience/skills page from the CV content
- [ ] 7. Content collections for professional work and hobbies, with index + detail pages
- [ ] 8. Contact and a downloadable, redacted CV (user-approved)
- [ ] 9. SEO and polish: titles, descriptions, Open Graph images, favicon, sitemap, 404 page
- [ ] 10. Accessibility and performance pass (Lighthouse)

## Current focus

Agree a new launch date, then design discovery, time-boxed (see "Target launch window"): personality
questions (in the handover), reference sites (`docs/INSPIRATION.md`) and template options A and B
(`docs/TEMPLATES.md`).

The locked page at `/dishes/` is live and up to date. She is looking through it again.

## Known issues

- CI warns that `actions/checkout@v4`, `setup-node@v4`, `upload-pages-artifact@v3` and
  `deploy-pages@v4` were made for Node 20, which is deprecated. They still work. Current majors on
  2026-12-26: checkout v7, setup-node v7, upload-pages-artifact v5, deploy-pages v5. Bump them in a
  commit of their own and watch the deploy.
- The locked page is tested in Edge and Chrome only, not in Safari or Firefox.

## Ideas suggested

<!-- One idea per new thread (see CLAUDE.md). Format: - YYYY-MM-DD: idea (taken up? yes/no/later) -->

- 2026-11-28: A playable branching scenario built in Storyline/Rise, published as HTML5 and hosted on
  the Work page (5–10 min, new content so no NDA issues). (Pending)
- 2026-12-26: A short "How I designed this" case study to go with the standalone page. (Pending)

## Changelog

### 2026-12-26

- Published a locked (encrypted) standalone page at `/dishes/`, next to the holding page. It opens
  only with its full link and stays out of search results. The rest of the site is still not
  launched. How it works and the rules for it: "Locked page" in CLAUDE.md.
- Updated the locked page twice after testing; its link stays the same. The details are in her private
  notes, not here.
- Updated it a third time, with text corrections she approved. Same link, same look, all tests passed.

### 2026-11-28

- Scaffolded the Astro site with a placeholder home page.
- Added Claude Code hooks, Husky git hooks, the GitHub Pages deploy workflow and the CLAUDE.md rules.
- Added the wrap-up procedure and the session handover.
- Set the git identity, created the GitHub repo and enabled Pages via Actions.
- Added the gitignored `private/` folder for CVs and the "new idea every thread" rule.
- Built template previews A (Warm editorial) and B (Navy & slate) with shared content in
  `src/data/profile.ts`. Public contact: LinkedIn only.
- Launch postponed until the site is finished: CI now publishes a noindex holding page instead.
- Added the design-phase rules (personality questions, 3–4 reference sites, options, saving approved
  templates), `docs/TEMPLATES.md`, `docs/INSPIRATION.md` and the private `private/personality.md`.
- Added the first-prompt briefing hook: a new thread's first reply opens with everything decided for it.
- New rules: at least one reference site from her field each thread, and push back on weak ideas.
- Agreed a target launch window (v1 live by 2026-12-12, design exploration capped at 2–3 more
  threads) and the ten-second test as a design principle.
