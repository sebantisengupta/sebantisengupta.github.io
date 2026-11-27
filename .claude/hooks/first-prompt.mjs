// UserPromptSubmit: on the user's FIRST message in a new thread, make Claude open its reply with a
// briefing of everything decided for this thread in the previous one (from docs/HANDOVER.md).
// A marker file per session id makes it fire only once per thread.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { readHandover, briefingText } from "./lib/handover.mjs";

const input = JSON.parse((await new Response(process.stdin).text()) || "{}");
const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const id = String(input.session_id ?? "").replace(/[^\w.-]/g, "");
if (!id) process.exit(0);

const dir = path.join(os.tmpdir(), "claude-website-briefed");
mkdirSync(dir, { recursive: true });
const marker = path.join(dir, id);
if (existsSync(marker)) process.exit(0);
writeFileSync(marker, new Date().toISOString());

// Tidy markers older than 30 days.
const cutoff = Date.now() - 30 * 24 * 3600 * 1000;
for (const f of readdirSync(dir)) {
  const p = path.join(dir, f);
  try {
    if (statSync(p).mtimeMs < cutoff) rmSync(p, { force: true });
  } catch {}
}

const h = readHandover(root);
if (!h) process.exit(0);

console.log(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "UserPromptSubmit",
      additionalContext:
        "This is the user's first message in a new thread. BEFORE responding to it, open your reply " +
        "with a briefing titled 'From our last thread' that tells her everything decided for this " +
        "thread: every open item, every next step, all the questions for her (numbered, in full), the " +
        "idea for this thread, and every reference site with its URL and what to look at. Use these " +
        "exact sections from docs/HANDOVER.md, shown below. Keep it scannable. Then add your new idea " +
        "for this thread (CLAUDE.md rule), then respond to her message.\n\n" +
        briefingText(h),
    },
  }),
);
