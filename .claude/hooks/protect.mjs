// PreToolUse (Edit|Write): block edits to secrets, generated output, and lockfiles.
import path from "node:path";

const input = JSON.parse(await new Response(process.stdin).text());
const file = input.tool_input?.file_path;
if (!file) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const rel = path
  .relative(root, path.resolve(root, file))
  .split(path.sep)
  .join("/");
const base = path.posix.basename(rel);

const rules = [
  [
    /^\.env(\..*)?$/.test(base) && base !== ".env.example",
    "Secrets files (.env*) must not be edited by Claude.",
  ],
  [
    /^(dist|\.astro|node_modules)\//.test(rel),
    "This is generated output; change the source in src/ or public/ instead.",
  ],
  [rel.startsWith(".git/"), "Do not edit the .git directory directly."],
  [
    base === "package-lock.json",
    "Do not hand-edit package-lock.json; use npm install/uninstall.",
  ],
];

const hit = rules.find(([match]) => match);
if (hit) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: hit[1],
      },
    }),
  );
}
