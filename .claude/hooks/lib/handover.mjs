// Shared helpers for reading docs/HANDOVER.md (used by session-start.mjs and first-prompt.mjs).
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

// The handover sections that hold what was decided for the next thread, in briefing order.
export const BRIEFING_SECTIONS = [
  ["Open items", "Open items"],
  ["Next steps", "Next steps"],
  ["Questions for you", "Questions for you"],
  ["Idea for this thread", "Idea for this thread"],
  ["Reference sites to look at", "Reference sites to look at"],
];

export function readHandover(root) {
  const file = path.join(root, "docs", "HANDOVER.md");
  if (!existsSync(file)) return null;
  const md = readFileSync(file, "utf8").replace(/\r\n/g, "\n");

  // Body of a "## <heading>" section, up to the next ## heading, without HTML comments.
  const section = (name) => {
    const lines = md.split("\n");
    const start = lines.findIndex((l) =>
      l.trim().toLowerCase().startsWith(`## ${name.toLowerCase()}`),
    );
    if (start === -1) return "";
    const rest = lines.slice(start + 1);
    const end = rest.findIndex((l) => l.startsWith("## "));
    return (end === -1 ? rest : rest.slice(0, end))
      .join("\n")
      .replace(/<!--[\s\S]*?-->/g, "")
      .trim();
  };

  const title = (md.match(/^#\s+(.+)$/m) ?? [, "Handover"])[1].trim();
  const briefing = BRIEFING_SECTIONS.map(([heading, label]) => [
    label,
    section(heading),
  ]).filter(([, body]) => body);

  return { md, title, briefing };
}

// Plain-text rundown of everything decided for this thread.
export function briefingText(h) {
  return (
    `${h.title}\n\n` +
    h.briefing.map(([label, body]) => `${label}:\n${body}`).join("\n\n")
  );
}
