# Design templates

Templates the user has approved as potential starting points. Each one is a live preview page that
uses the shared content in `src/data/profile.ts`. Keep every approved template until the user
finalises a design. New options she approves get added here, with the date and what she liked.

Preview locally: `npm run dev`, then http://localhost:4321/preview/

| ID  | Name           | File                        | Status                 |
| --- | -------------- | --------------------------- | ---------------------- |
| A   | Warm editorial | `src/pages/preview/a.astro` | Kept open (2026-11-28) |
| B   | Navy & slate   | `src/pages/preview/b.astro` | Kept open (2026-11-28) |

## A: Warm editorial

- **Colors:** warm paper `#faf7f2`, ink `#22201c`, terracotta accent `#a84a24`, forest green `#2f4a3a`.
- **Type:** Fraunces (expressive serif, italic accents) and Inter.
- **Feel:** confident and personal. A large headline with an italic accent phrase, a wide layout
  (1080px), rounded cards that lift on hover, large stat numerals and pill buttons.
- **User feedback:** none yet.

## B: Navy & slate

- **Colors:** cool grey `#f5f6f7`, white surfaces, navy accent `#1c3a5e`, link blue `#2c5282`,
  hairline borders `#dde1e4`.
- **Type:** Source Serif 4 and IBM Plex Sans.
- **Feel:** classy, restrained and elevated. A narrow 880px column, no shadows, 4px corners, small
  uppercase accent labels, a timeline with navy dots, and an initials badge (could become a photo).
- **Origin:** based on the color scheme and feel of a reference site the user likes. The CSS was
  written from scratch, not copied.
- **User feedback:** likes the color scheme and the "classy, elevated" feel of the reference.
