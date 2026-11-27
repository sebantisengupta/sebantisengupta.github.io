// PostToolUse (Edit|Write): run Prettier on the file Claude just changed.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const input = JSON.parse(await new Response(process.stdin).text());
const file = input.tool_response?.filePath ?? input.tool_input?.file_path;
const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const prettier = path.join(
  root,
  "node_modules",
  "prettier",
  "bin",
  "prettier.cjs",
);

if (!file || !existsSync(file) || !existsSync(prettier)) process.exit(0);
// Only format files inside this repo.
if (path.relative(root, file).startsWith("..")) process.exit(0);

const r = spawnSync(
  process.execPath,
  [prettier, "--write", "--ignore-unknown", "--log-level", "warn", file],
  {
    cwd: root,
    encoding: "utf8",
  },
);
if (r.status !== 0) {
  // Exit 2 feeds the error back to Claude (usually a syntax error it should fix).
  process.stderr.write(`Prettier failed on ${file}:\n${r.stderr || r.stdout}`);
  process.exit(2);
}
