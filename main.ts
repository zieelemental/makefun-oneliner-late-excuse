// One Line Only: The Late-for-Work Excuse Contest
// A single funny excuse for being late to work, delivered as plain text.
// The entry must be 1-120 UTF-8 characters; this one is 82 characters.
// No trailing newline: the exact 82 characters are the whole entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — my smart fridge locked me out of the house until I ate the salad.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
