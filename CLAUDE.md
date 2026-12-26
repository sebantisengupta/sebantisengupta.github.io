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

- **The site is not launched.** Until the user says it's finished, every push to `main` builds and
  tests the real site but publishes only the noindex "under construction" page from `holding/`.
  Don't launch, and don't remove the noindex measures, without her explicit go-ahead.
- `main` must always build: CI runs format check, type check and build on every push.
- Never commit `dist/`. GitHub Actions builds it. Don't switch Pages to "deploy from branch".
- Before you call work done, run `npm run check` and `npm run build`. Both must pass.
- Internal links and asset paths are root-relative (`/about`, `/images/me.jpg`). Never hardcode
  `https://sebantisengupta.github.io` in markup; use `Astro.site` when an absolute URL is needed
  (canonical tags, Open Graph).

### Locked page (`public/dishes/`)

A standalone page she wants anyone with the link to be able to open, but nobody to find: not in
search results, and protected from crawlers and scrapers (her request, 2026-12-26). It is live before
the rest of the site launches, and it stays unlisted after launch.

- The published copy is encrypted. The key is the part of the link after the `#`, which never
  reaches a server.
- **Never commit** the readable original (`dishes.html`) or the link (`private/dishes-link.txt`).
  Don't put the key, or what the page contains, in any tracked file or commit message.
- Don't link to it from the site or list it in a sitemap unless she asks.
- Read `private/dishes-notes.md` before changing the page. It holds her rules for its content.
- To update it: change `dishes.html`, run `npm run lock:dishes`, then commit
  `public/dishes/page.bin` and push. The link stays the same.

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
- **Public contact is LinkedIn only** (https://www.linkedin.com/in/sebanti-s-61b810b2), decided
  2026-11-28. No phone, no email, and no contact form unless she asks for one.
- Read the CVs there to write site content. Rewrite for the web; don't paste the CV verbatim.
- A downloadable CV on the site is a separate, redacted file that the user approves, placed in `public/`.

### Push back; don't just agree

This applies always, not only during the design phase. When an idea (hers or yours) seems weak for
_her_ site, say so plainly and explain why. Base it on what you know about her: a Learning
Experience Designer in Vilnius looking for work, whose site must win over hiring managers, plus
her CV, personality notes and past decisions. The same goes for anything that seems silly in
general. Make the case with reasons and, where possible, a better alternative. Then either convince
her or be convinced by her arguments. Resolve it explicitly; don't quietly comply, and don't dig in.
Once she has heard the concern and decides, do it her way. Record significant disagreements and
how they were resolved in the handover's "Decisions and reasons".

### Every thread: a new idea

In the first reply of every new thread, along with the handover reminder, suggest **one** interesting
thing the user could add to or do with the site. Make it specific to her skills, content or hobbies,
and say in a sentence or two why it would be good and roughly how big a job it is. Check the
"Ideas suggested" list in `docs/STATUS.md` so you don't repeat one, and add the new idea there (with
the date and whether she took it up) at the next wrap-up.

### Design phase: until she finalises a design

Everything about the site should reflect Sebanti's personality and character. Until she says a
design is final (recorded as `Design finalised: yes` in `docs/STATUS.md`), every thread:

1. **Ask personality questions.** Start with any unanswered ones from the handover, then add new
   ones that go deeper based on what she said before. Ask about her as a person (tastes, habits,
   values, humour, spaces she loves), not only about websites.
2. **Analyse her answers** and log them, near verbatim, with your analysis in
   `private/personality.md`. That file is gitignored: the repo is public, and this is personal.
3. **Suggest options grounded in that analysis:** looks, feels, features, colors, type, layout,
   motion, tone of voice. For each one, say which trait it reflects. Keep offering different options
   until she settles; don't converge early on your own. But the exploration is **time-boxed**: see
   "Target launch window" in `docs/STATUS.md` (2–3 more design threads, v1 live by 2026-12-12). From
   the third design thread on, steer toward a decision. Every option must pass **the ten-second
   test** in `docs/STATUS.md`: the first screen says what she does and why she's good at it.
4. **Show 3–4 real personal websites** from different fields and with different personalities.
   **At least one must be from her field or a related one** (learning experience/instructional
   design, eLearning, L&D, training, digital adoption, corporate communications, journalism or
   editing). Confirm each one loads before suggesting it. Say what to look at on each, never repeat
   one (check `docs/INSPIRATION.md`), and log them and her reactions there.
5. **Save what she approves.** An approved look becomes a preview template at
   `src/pages/preview/<id>.astro` (shared content from `src/data/profile.ts`), registered in
   `docs/TEMPLATES.md` with what she liked. Never delete an approved template before she finalises.

The handover must carry these over: the open personality questions, the thread's idea, and the
reference sites suggested along with her reactions.

## Launch checklist (only when she says the site is finished)

1. Delete `src/pages/preview/` (and keep the chosen design as the real layout).
2. Remove every `noindex` meta tag in `src/` (never the one in `public/dishes/`). Add a sitemap
   without `/dishes/`, and a real `public/robots.txt` that keeps the `/dishes/` rules from
   `holding/robots.txt`: search engines may open `/dishes/` only to read its `noindex`, and all
   other crawlers stay out of it.
3. Set the repo variable: `gh variable set SITE_LIVE --body true`.
4. Push, watch the deploy, and check the live site.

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
- `hooks/session-start.mjs` (SessionStart): on a new thread or `/clear`, shows the user everything
  decided for the thread (open items, next steps, questions, idea, reference sites) and gives
  Claude the full handover. After a compaction, it nudges Claude to wrap up.
- `hooks/first-prompt.mjs` (UserPromptSubmit): on the user's first message in a new thread, makes
  Claude open its reply with a "From our last thread" briefing of all those sections, before
  anything else. It fires once per session (marker files in the OS temp folder).
- `hooks/lib/handover.mjs`: shared parser for `docs/HANDOVER.md`, used by both hooks above.
- `hooks/wrap-trigger.mjs` (UserPromptSubmit): spots wrap-up phrases and points Claude at the skill.
