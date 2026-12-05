import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My son's imaginary friend asked me for rent, so I checked my bank statement: he's been auto-debited $900 a month since March, and his credit score is better than mine.";

const chars = [...line].length;
if (chars < 1 || chars > 280) {
  throw new Error(`invalid length: ${chars}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("line must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("line must not be blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

console.log(line);
console.log(`length: ${chars}`);
