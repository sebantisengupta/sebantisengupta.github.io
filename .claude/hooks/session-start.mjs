// SessionStart: load the last handover into a new thread and remind the user of open work.
//  - startup / clear: show open items + next steps to the user and give Claude the full handover.
//  - compact: same thread, just shortened. Nudge Claude to consider a wrap-up.
//  - resume: the thread already has its context; do nothing.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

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

const file = path.join(root, "docs", "HANDOVER.md");
if (!existsSync(file)) {
  out({
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext:
        "No handover exists yet. " + IDEA.replace("Also in that", "In your"),
    },
  });
  process.exit(0);
}
const md = readFileSync(file, "utf8").replace(/\r\n/g, "\n");

// Pull the body of a "## <heading>" section (up to the next ## heading).
const section = (name) => {
  const lines = md.split("\n");
  const start = lines.findIndex((l) =>
    l.trim().toLowerCase().startsWith(`## ${name.toLowerCase()}`),
  );
  if (start === -1) return "";
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => l.startsWith("## "));
  return (end === -1 ? rest : rest.slice(0, end)).join("\n").trim();
};
const title = (md.match(/^#\s+(.+)$/m) ?? [, "Handover"])[1].trim();
const open = section("Open items") || "(none recorded)";
const next = section("Next steps") || "(none recorded)";

out({
  systemMessage: `${title}\n\nOpen items:\n${open}\n\nNext steps:\n${next}\n\n(Full handover: docs/HANDOVER.md, status: docs/STATUS.md)`,
  hookSpecificOutput: {
    hookEventName: "SessionStart",
    additionalContext:
      "A handover from the previous thread follows. Treat it as your starting context. In your FIRST " +
      "reply in this thread, whatever the user says, start with a short reminder of the open items and " +
      "the next steps from it, then ask whether to continue with the first next step or do something else. " +
      "Read docs/STATUS.md before you do substantial work.\n\n" +
      IDEA +
      "\n\n" +
      "----- docs/HANDOVER.md -----\n" +
      md,
  },
});
