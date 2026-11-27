---
name: wrap-up
description: End-of-thread wrap-up for this repo. It cleans junk files, writes docs/HANDOVER.md, updates docs/STATUS.md, then commits and pushes everything. Use when the user says /wrap-up, "wrap up", "done for today", "end the session" or similar; when the thread's context has been compacted or is getting long; or when the user is about to start a large unrelated task that should get a fresh thread.
---

# Wrap-up

The user has authorized this whole procedure in advance, including the commit and the push. Run it
start to finish without asking for confirmation, except in the cases listed under "Stop and ask".

## 0. Announce

Say in one line that you are starting the wrap-up and why: "you asked", or "the context was compacted",
or "we're switching to X".

## 1. Clean junk files

```
node scripts/cleanup.mjs           # dry run: lists junk and other untracked files
node scripts/cleanup.mjs --apply   # deletes the junk
```

Only files matching the junk patterns in `scripts/cleanup.mjs` are deleted. These are leftovers
from LaTeX, Office, editors, the OS and tool caches, plus `dist/`. If you find another kind of
leftover file made by a program, add its pattern to `JUNK` in that script and to `.gitignore`
instead of deleting it by hand.

The "Other untracked files" list is work that will be committed. Read through it:

- Files that are clearly scratch output from a program you or the user ran (a stray export, a
  screenshot dump, a temp folder) can be deleted. Name them in your final message.
- Anything that might be the user's work stays and gets committed.

## 2. Update docs/STATUS.md (the running record)

Create it from the template below if it is missing. Otherwise edit it in place: tick off finished
milestones, add new ones, refresh "Current focus" and "Known issues", and add one dated entry at the
top of the Changelog. Never delete changelog history.

## 3. Write docs/HANDOVER.md (overwrite it)

Write it for a fresh Claude thread that has seen none of this conversation. It must be
self-sufficient: specific file paths, commands, URLs, exact error messages, and decisions with their
reasons. A new thread reads it automatically (the SessionStart hook loads it), and the hook shows the
user five sections: `## Open items`, `## Next steps`, `## Questions for you`,
`## Idea for this thread` and `## Reference sites to look at` (with full URLs). They appear on the
new thread's opening screen, and the first-prompt hook makes Claude brief the user on all of them
before answering her first message. **Keep those headings exactly as written in the template** and
make every bullet short and actionable. Before writing it,
make sure `private/personality.md`, `docs/INSPIRATION.md` and `docs/TEMPLATES.md` are up to date
with this thread's answers, suggestions and approvals.

## 4. Commit

```
git add -A
git status --short      # check what is about to be committed
git commit -m "wrap-up: <one-line summary of the thread>"
```

The pre-commit hook runs Prettier on staged files. End the commit message with the attribution
trailer from the system reminder, if there is one.

## 5. Push

- If there is no remote (`git remote` is empty), skip the push and say so. Leave the "push" item in
  the handover's Open items.
- Otherwise run `git push` (use `git push -u origin <branch>` if there is no upstream yet). The
  pre-push hook runs `npm run check` and `npm run build`.
- If the push fails because the check or build failed, **do not** use `--no-verify`. Add the failure
  (error text and likely cause) to Open items in HANDOVER.md, commit that change, and tell the user
  the push is blocked and why. If the fix is small and obvious, fix it, commit and push again instead.

## 6. Final message

- What was cleaned (or "nothing").
- The commit hash, and whether it was pushed. A push to `main` deploys the site.
- The open items and next steps, as in the handover.
- "Start a new thread to continue. The handover loads automatically."

## Stop and ask

Stop and ask the user only if one of these happens:

- An untracked file looks like a secret: `.env`, keys, tokens, `*.pem`, credentials.
- A file over 5 MB is about to be committed.
- `git commit` fails because the git identity (`user.name` / `user.email`) isn't set.
- The push is rejected because the remote has new commits. Pull with `git pull --rebase`, but if
  that hits merge conflicts, stop and ask.

---

## Template: docs/HANDOVER.md

```markdown
# Handover: <YYYY-MM-DD HH:MM>

## Open items

- <unfinished work from this thread: what is half-done, where (file paths), what's left>

## Next steps

1. <the very next concrete action, specific enough to start without asking>
2. <...>

## Questions for you

<!-- Design phase only (see CLAUDE.md). Unanswered personality questions plus new deeper ones,
     numbered. Answered ones move to private/personality.md. -->

1. <question>

## Idea for this thread

<!-- The one idea suggested this thread (also logged in docs/STATUS.md "Ideas suggested"). -->

## Reference sites to look at

<!-- Design phase only: the 3–4 sites suggested this thread (also in docs/INSPIRATION.md), each with
     URL, field/personality and what to look at. Note her reactions if she gave any. -->

## What this thread did

- <bullets of finished work>

## Current state

- Branch / last commit: <branch> / see `git log -1`
- Live site: https://sebantisengupta.github.io (<deployed? last deploy status if known>)
- Build: <passing / failing: why>

## Decisions and reasons

- <decision>: <why; alternatives rejected>

## Context the next thread needs

- <gotchas, environment quirks, things that were tried and didn't work, user preferences learned>
```

## Template: docs/STATUS.md

```markdown
# Project status

## Goal

<what the site is for, who it's for>

## Milestones

- [x] <done>
- [ ] <todo>

## Current focus

<one or two lines>

## Known issues

- <issue>: <impact / workaround>

## Changelog

### <YYYY-MM-DD>

- <what changed>
```
