# Handover: 2026-11-28 (end of design thread 1 of 4)

## Open items

- **Deadline: v1 live by 2026-12-12.** Design exploration is capped at 2–3 more threads (this next
  thread is design thread 2 of 4). See "Target launch window" in `docs/STATUS.md`.
- Templates A (Warm editorial) and B (Navy & slate) are both kept open; no choice yet. Previews:
  `npm run dev`, then http://localhost:4321/preview/
- Still unanswered: her hobbies and what she'll create, shareable work samples, and whether to use a
  photo in place of the initials badge (template B).
- Her reactions to the four reference sites below are still pending.

## Next steps

1. Go through "Questions for you". Log her answers (near verbatim) and your analysis in
   `private/personality.md`, then suggest look/feel/feature/color options grounded in them, each
   one checked against the ten-second test (`docs/STATUS.md`).
2. Get her reactions to the reference sites below and record them in `docs/INSPIRATION.md`. Then
   suggest 3–4 new ones, at least one from her field or a related one.
3. Turn any look she approves into a new preview template, registered in `docs/TEMPLATES.md`.
4. Ask the content questions: hobbies, work samples, photo.
5. At wrap-up, increment "Design threads used" in `docs/STATUS.md` (to 2 of 4).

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

**A playable sample of your work.** Storyline and Rise courses publish to HTML5, and GitHub Pages
can host that output as-is. Build a short branching scenario of 5–10 minutes. It could be a topic
you know well, like a workplace ethics dilemma, or something fun like ordering coffee in Lithuanian.
Visitors play it right on your Work page. It proves your skill far better than a description, and
building it new avoids NDA problems. About a weekend in Storyline; about an hour to add to the site.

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

- Set up the repo: Astro, Claude Code hooks, Husky git hooks, CI, CLAUDE.md rules, and the wrap-up
  and handover procedure (including the first-prompt briefing hook).
- Set her git identity (noreply email) and created the public repo
  `sebantisengupta/sebantisengupta.github.io`.
- Read her base CV (`master/base-cv-v3.pdf`) and wrote the site content into `src/data/profile.ts`.
- Built template previews A and B (`src/pages/preview/`), registered in `docs/TEMPLATES.md`.
- Switched publishing to a noindex holding page (`holding/`) until launch.
- Added these rules to CLAUDE.md:
  - design phase: personality questions, 3–4 reference sites each thread (at least one from her
    field), options grounded in her personality, approved looks saved as templates;
  - one new idea every thread;
  - push back on weak ideas;
  - the time-boxed launch window and the ten-second test.

## Current state

- Branch / last commit: `main` / see `git log -1`
- Live site: https://sebantisengupta.github.io serves the noindex "under construction" holding page
  once this wrap-up's push deploys. Real deploys wait for the repo variable `SITE_LIVE=true`.
- Build: passing (`npm run check` and `npm run build`).

## Decisions and reasons

- **Astro:** fast static pages, smooth transitions and image optimisation, and room to grow into
  content collections for her work and hobby pages.
- **Public contact is LinkedIn only.** No phone or email on the site.
- **CVs stay local:** `master/` (base CVs; protected, never cleaned) and `private/` are gitignored,
  because the repo is public.
- **Holding page instead of switching Pages off:** GitHub doesn't allow switching Pages off for a
  `username.github.io` repo.
- **Personality notes in `private/`:** they're personal, and the repo and `docs/` are public.
- **Push-back resolved: time-boxing.** Claude pushed back on open-ended design exploration, since
  she's job-hunting and available immediately. She agreed: 2–3 more design threads, then launch v1
  by 2026-12-12 and keep refining after launch.
- **The ten-second test:** the first screen must say what she does and why she's good at it.
  Personality shapes how it's said, never crowds it out. She explicitly endorsed this.

## Context the next thread needs

- She wants to be guided, and wants the site to reflect her personality. She also values candour:
  she welcomed the push-back and wants a sparring partner, not agreement. Keep pushing back when
  warranted.
- She likes the color scheme and the "classy, elevated" feel of the reference site that template B
  is based on.
- Windows machine: hooks run through Git Bash, and paths in hook input are Windows-style.
- `lint-staged` runs Prettier on staged files at commit time; the pre-push hook runs check and build.
