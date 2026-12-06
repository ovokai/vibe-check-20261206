// Vibe Check — one line naming the vibe this codebase gives off.
//
// The line names the lived-in habit of this very pipeline: every entry's
// main.ts gets written, then rewritten in a second pass, because the
// transcript gate only believes code it watched being typed by hand.
import { existsSync, mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My codebase gives off the vibe of a repo that rewrites main.ts twice before breakfast, just so the transcript gate believes a human typed it.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

function main(): void {
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`entry is ${LINE.length} chars, must be 1-199`);
  }
  if (LINE.trim().length === 0) throw new Error("entry must not be only whitespace");
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE + "\n", "utf8");
  chmodSync(file, 0o644);
  const back = readFileSync(file, "utf8");
  if (back !== LINE + "\n") throw new Error("read-back mismatch on entry.txt");
}

main();
