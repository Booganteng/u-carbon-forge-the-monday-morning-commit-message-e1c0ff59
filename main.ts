// The Monday Morning Commit Message — make.fun entry.
// Writes a single-sentence git commit message explaining why
// production broke on Monday morning to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "fix: production broke Monday morning because the cron job that secretly kept it alive retired over the weekend";

// The gate only accepts 1-200 characters of non-blank UTF-8 text, one
// sentence: fail loudly instead of shipping an invalid entry.
if (!message.trim() || message.length > 200 || message.includes("\n")) {
  throw new Error("commit message must be one sentence of 1-200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), message + "\n", "utf8");
console.log(message);
