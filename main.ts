import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Restart required: I waited until your 40 unsaved tabs finally made sense to install an update that only fixes an emoji nobody has ever sent.";

// Gate: one line, at most 199 characters, no stray whitespace.
if (
  line.length === 0 ||
  line.length > 199 ||
  line !== line.trim() ||
  /[\n\r\t]/.test(line)
) {
  console.error("entry failed the one-line gate");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
