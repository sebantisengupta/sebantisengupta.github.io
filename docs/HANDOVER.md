# Handover: 2026-12-26 16:30 (locked page updated again; design thread 2 of 4 still to come)

## Open items

- **New launch date needed.** The target of 2026-12-12 has passed. See "Target launch window" in
  `docs/STATUS.md`.
- Templates A (Warm editorial) and B (Navy & slate) are both kept open; no choice yet. Previews:
  `npm run dev`, then http://localhost:4321/preview/
- Still unanswered: her hobbies and what she'll create, shareable work samples, and whether to use a
  photo in place of the initials badge (template B).
- Her reactions to the four reference sites below are still pending.
- Locked page (`/dishes/`): the text corrections she approved are live (commit 3a76e31). **She is going
  to look through the live page again**, so she may come back with remarks. One small extra is agreed
  for later, not urgent: see "Wanted later" in `private/dishes-notes.md`.
- Backup promise: at every wrap-up, make a fresh zip in `private/` if `dishes.html`,
  `RUNNING_LOG.md`, `private/` or `master/` changed. The latest is `private/backup-2026-12-26-3.zip`.
  She copies it to her own storage herself.

## Next steps

1. If she has remarks about the locked page, handle those first: read `private/dishes-notes.md`, show
   her any text change before making it, then follow "Updating the page" there.
2. Ask her for a new launch date. Two or three design threads are left, so suggest about three weeks
   from that day.
3. Go through "Questions for you", one question per message. Log her answers (near verbatim) and your
   analysis in `private/personality.md`, then suggest look/feel/feature/color options grounded in
   them, each one checked against the ten-second test (`docs/STATUS.md`).
4. Get her reactions to the reference sites below and record them in `docs/INSPIRATION.md`. Then
   suggest 3–4 new ones, at least one from her field or a related one.
5. Turn any look she approves into a new preview template, registered in `docs/TEMPLATES.md`.
6. Ask the content questions: hobbies, work samples, photo.
7. At the wrap-up of a thread that did design work, raise "Design threads used" in `docs/STATUS.md`
   (it is still 1 of 4).

## Questions for you

1. What three words would friends or colleagues use to describe you? Is there a word you wish
   they'd use more?
2. Think of a place where you feel completely at home: a café, a room, a city, a landscape. What is
   it about that place?
3. When something is "beautiful" to you, what is it usually like? Simple and quiet, rich and
   detailed, bold and colorful, old and crafted, or modern and sleek?
4. What's something about you that never fits on a CV?
5. Which colors do you wear, or surround yourself with at home? Are there any you avoid?
6. Is your humour quiet and dry, warm and playful, or something else? Should the site have some of it?
7. A book, film, piece of music or place that feels like "you", and why?
8. When a hiring manager lands on your site, what should they feel in the first ten seconds?

## Idea for this thread

**"How I designed this": a short case study of your standalone page.** What you wanted visitors to
understand, what you tested, what you changed and why. Hiring managers in learning design look for
exactly that thinking, and the work is already done. About an hour to write together. The page itself
can stay unlisted; whether the case study mentions or links to it is your choice. (Suggested
2026-12-26, no answer yet.)

## Reference sites to look at

1. **Devlin Peck**, https://www.devlinpeck.com/ (your field): instructional design educator;
   practical and entrepreneurial. How an instructional designer presents expertise, courses and a
   portfolio, with clear calls to action.
2. **Maggie Appleton**, https://maggieappleton.com/: designer and anthropologist; curious and
   whimsical. Hand-drawn illustrations, and a "digital garden" of notes that grows over time.
3. **Austin Kleon**, https://austinkleon.com/: writer and artist; playful, handmade, prolific. A
   blog-first site where the personality comes through the writing voice and the sketches.
4. **Brittany Chiang**, https://brittanychiang.com/: software engineer; sleek and minimal. A dark
   theme, a sticky side column and subtle hover effects; a very polished one-page portfolio.

## What this thread did

- Published a locked (encrypted) standalone page at `/dishes/` (commit 45c1eea), then updated it three
  times with changes she approved (cb67d73, 37a9be3, 3a76e31). The link never changed. After each
  update the live page passed every test in Edge and Chrome. Safari and Firefox are not tested.
- Checked the whole text of that page, in two rounds. What was checked, how, and what changed:
  `private/dishes-notes.md`.
- Started `RUNNING_LOG.md` (top level, not on GitHub) and saved the page tests in
  `private/dishes-tests/`.
- No design work on the site itself, so the design questions and sites above are carried over.

## Current state

- Branch / last commit: `main` / see `git log -1`
- Live site: https://sebantisengupta.github.io serves the noindex "under construction" holding page,
  plus the locked page at `/dishes/`. Real deploys wait for the repo variable `SITE_LIVE=true`.
- Build: passing (`npm run check` and `npm run build`).

## Decisions and reasons

- **Locked page instead of a private repo or GitHub Pro:** on the free plan a private repo takes the
  site offline, and with Pro the published page is still public. Only encryption keeps it unreadable
  without the full link.
- **Astro:** fast static pages, smooth transitions and image optimisation, and room to grow into
  content collections for her work and hobby pages.
- **Public contact is LinkedIn only.** No phone or email on the site.
- **CVs and personal notes stay local:** `master/`, `private/`, `dishes.html` and `RUNNING_LOG.md` are
  gitignored, because the repo is public.
- **Holding page instead of switching Pages off:** GitHub doesn't allow switching Pages off for a
  `username.github.io` repo.
- **Time-boxing** (she agreed after push-back, 2026-11-28): two to three more design threads, then
  launch v1 and keep refining.
- **The ten-second test:** the first screen must say what she does and why she's good at it.
  Personality shapes how it's said, never crowds it out.

## Context the next thread needs

- One question per message, short messages, ideas one at a time, and nothing built before her
  go-ahead. The opening briefing may list everything, but should end with one question only.
- Log every request, decision and promise in `RUNNING_LOG.md` in the same turn.
- Before changing the locked page, read "Locked page" in `CLAUDE.md` and all of
  `private/dishes-notes.md`: her content rules, the steps and the tests. It must keep looking and
  acting the same unless she asks for a change. Keep its content, and the link, out of tracked files
  and commit messages.
- How she likes to work and what she likes: `private/personality.md`.
- Windows machine: hooks run through Git Bash, and paths in hook input are Windows-style.
- `lint-staged` runs Prettier on staged files at commit time; the pre-push hook runs check and build
  and recreates `dist/`, which is junk.
