import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "Car making that noise? Turn the radio up 3 clicks. Still hear it? Then it's a feature now. -Dad";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine, "utf8");
