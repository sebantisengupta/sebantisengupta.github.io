// SessionStart: load the last handover into a new thread and remind the user of open work.
//  - startup / clear: show the user everything decided for this thread (open items, next steps,
//    questions, idea, reference sites) and give Claude the full handover.
//  - compact: same thread, just shortened. Nudge Claude to consider a wrap-up.
//  - resume: the thread already has its context; do nothing.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { readHandover, briefingText } from "./lib/handover.mjs";

const input = JSON.parse((await new Response(process.stdin).text()) || "{}");
const source = input.source ?? "startup";
const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const out = (o) => console.log(JSON.stringify(o));

if (source === "resume") process.exit(0);

if (source === "compact") {
  out({
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext:
        "This thread's context was just compacted, so it has grown long. At the next natural stopping " +
        "point, tell the user and run the wrap-up skill so a fresh thread can continue from a clean handover.",
    },
  });
  process.exit(0);
}

const IDEA =
  "Also in that first reply, suggest ONE new, interesting thing the user could add to or do with the " +
  "website, specific to her skills, content or hobbies (see private/ CVs and docs/STATUS.md). Say briefly " +
  "why it's worth doing and roughly how big a job it is. Don't repeat anything in the 'Ideas suggested' " +
  "list in docs/STATUS.md, and record the new idea there at the next wrap-up.";

// Design-phase rules apply until docs/STATUS.md records "Design finalised: yes".
const statusFile = path.join(root, "docs", "STATUS.md");
const finalised =
  existsSync(statusFile) &&
  /design finalised:\s*yes/i.test(readFileSync(statusFile, "utf8"));
const DESIGN = finalised
  ? ""
  : " The design is NOT finalised, so the 'Design phase' rules in CLAUDE.md apply this thread: ask " +
    "her personality questions (start with the handover's 'Questions for you'), analyse the answers " +
    "into private/personality.md, suggest look/feel/feature/color options grounded in them, show 3-4 " +
    "real personal websites she hasn't seen, at least one from her field or a related one (check " +
    "docs/INSPIRATION.md; confirm they load), and " +
    "save the options she approves as templates (docs/TEMPLATES.md).";

if (!existsSync(path.join(root, "docs", "HANDOVER.md"))) {
  out({
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext:
        "No handover exists yet. " +
        IDEA.replace("Also in that", "In your") +
        DESIGN,
    },
  });
  process.exit(0);
}

const h = readHandover(root);

out({
  systemMessage:
    briefingText(h) +
    "\n\n(Full handover: docs/HANDOVER.md, status: docs/STATUS.md)",
  hookSpecificOutput: {
    hookEventName: "SessionStart",
    additionalContext:
      "A handover from the previous thread follows. Treat it as your starting context. Your FIRST " +
      "reply in this thread must open with a briefing of everything decided for this thread (the " +
      "first-prompt hook repeats this instruction with the user's first message). " +
      "Read docs/STATUS.md before you do substantial work.\n\n" +
      IDEA +
      DESIGN +
      "\n\n" +
      "----- docs/HANDOVER.md -----\n" +
      h.md,
  },
});
