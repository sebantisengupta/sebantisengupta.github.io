# sebantisengupta.github.io

Personal website built with [Astro](https://astro.build) and deployed to GitHub Pages at
https://sebantisengupta.github.io (a user site, so it is served from the root and needs no `base`).

## Commands

- `npm run dev`: local dev server at http://localhost:4321
- `npm run build`: static build into `dist/`
- `npm run preview`: serve the built `dist/`
- `npm run check`: Astro + TypeScript type check
- `npm run format` / `npm run format:check`: Prettier

## Layout

- `src/pages/`: one file per route (`index.astro` is `/`)
- `src/layouts/`: shared page shells (head, nav, footer)
- `src/components/`: reusable `.astro` components
- `src/styles/`: global CSS and design tokens
- `public/`: files copied as-is (favicon, `CNAME`, `robots.txt`, images that need no processing)
- `.github/workflows/deploy.yml`: CI builds on every push and PR, and deploys `main` to Pages

## Rules

### Deployment

- `main` is what's live. Every push to `main` deploys, so it must always build.
- Never commit `dist/`. GitHub Actions builds it. Don't switch Pages to "deploy from branch".
- Before you call work done, run `npm run check` and `npm run build`. Both must pass.
- Internal links and asset paths are root-relative (`/about`, `/images/me.jpg`). Never hardcode
  `https://sebantisengupta.github.io` in markup; use `Astro.site` when an absolute URL is needed
  (canonical tags, Open Graph).

### Code

- Astro components first. Pages ship zero JavaScript by default; keep it that way. Add client JS
  (`<script>` or a framework island with `client:*`) only when a feature truly needs it.
- Don't add a UI framework (React, Vue, Tailwind, and so on) without asking first.
- Keep styles in scoped `<style>` blocks or `src/styles/`. Colors, spacing and fonts are CSS custom
  properties defined once, not repeated as literals.
- Use `astro:assets` `<Image />` for images under `src/`, so they are resized and converted to modern
  formats. Every image needs meaningful `alt` text (or `alt=""` if decorative).
- Prettier formats everything. A hook runs it after each edit, so don't hand-format.

### Quality bar

- Semantic HTML: one `<h1>` per page, landmarks (`header`, `nav`, `main`, `footer`), real `<button>`s
  and `<a>`s.
- Accessible: keyboard-navigable, visible focus states, WCAG AA color contrast, and
  `prefers-reduced-motion` respected for any animation.
- Responsive from 320px up. Check mobile layout, not just desktop.
- Every page has a unique `<title>` and `<meta name="description">`.
- Fast: no layout shift from images (set width/height), and self-host fonts or use `font-display: swap`.

### Git

- Line endings are LF (enforced by `.gitattributes`). Don't commit CRLF.
- The git hooks (Husky) run Prettier on staged files at pre-commit, and `check` + `build` at
  pre-push. Never bypass them with `--no-verify`; fix the failure instead.
- Never force-push `main`.
- Never commit secrets. This is a public static site, so nothing in it is private.

## What this site is

A showcase of Sebanti's professional skills, plus separate pages for things she creates: work
related to her profession, and hobbies. Expect these to grow over time, so model them as Astro
content collections (one Markdown/MDX file per item) instead of hand-built pages. The user wants to be
**guided** through building it: explain choices briefly, offer options, and keep momentum.

### Source material: `master/` and `private/`

- `master/` holds the protected base CVs (`base-cv-v3` is the source of truth; see `master/README.md`).
  It is gitignored, cleanups never touch it, and its files change only on purpose, as new versions.
  Don't edit it while building the site.
- `private/` is gitignored too, for any other personal source material.
- **Never commit either folder, never copy their files into the repo, and never put contact details
  (phone, home address, personal email, date of birth) on the site** unless the user explicitly says
  to publish that item.
- Read the CVs there to write site content. Rewrite for the web; don't paste the CV verbatim.
- A downloadable CV on the site is a separate, redacted file that the user approves, placed in `public/`.

### A new idea every thread

In the first reply of every new thread, along with the handover reminder, suggest **one** interesting
thing the user could add to or do with the site. Make it specific to her skills, content or hobbies,
and say in a sentence or two why it would be good and roughly how big a job it is. Check the
"Ideas suggested" list in `docs/STATUS.md` so you don't repeat one, and add the new idea there (with
the date and whether she took it up) at the next wrap-up.

## Wrap-up and handover

Each thread ends with the **wrap-up** procedure (`.claude/skills/wrap-up/SKILL.md`). It cleans junk
files, updates `docs/STATUS.md`, writes `docs/HANDOVER.md`, then commits and pushes. The user has
authorized the commit and push in advance as part of the wrap-up.

Start a wrap-up when:

- the user asks for one: `/wrap-up`, "wrap up", "done for today", "end the session", and so on;
- the context has been compacted, or the thread is getting long (at the next natural stopping point);
- the user is about to start a large, unrelated task that deserves a fresh thread.

When you start one yourself, say why in one line, then run it.

At the start of a new thread, the SessionStart hook loads `docs/HANDOVER.md`. Your first reply must
remind the user of its open items and next steps.

- `docs/STATUS.md` is the running project record. Update it; never wipe its changelog.
- `docs/HANDOVER.md` is rewritten at every wrap-up. Git history keeps the old ones.
- `npm run clean:dry` / `npm run clean` list or delete junk files (LaTeX, Office locks, OS files,
  logs, `dist/`). Add new junk patterns to `scripts/cleanup.mjs` and to `.gitignore`.

## Claude Code hooks (`.claude/`)

- `hooks/protect.mjs` (PreToolUse): blocks edits to `.env*`, `dist/`, `.astro/`, `node_modules/`,
  `.git/` and `package-lock.json`.
- `hooks/format.mjs` (PostToolUse): runs Prettier on each edited file. If Prettier fails (usually a
  syntax error), the error is fed back to Claude to fix.
- `hooks/session-start.mjs` (SessionStart): on a new thread or `/clear`, shows the user the
  handover's open items and next steps and gives Claude the full handover. After a compaction, it
  nudges Claude to wrap up.
- `hooks/wrap-trigger.mjs` (UserPromptSubmit): spots wrap-up phrases and points Claude at the skill.
