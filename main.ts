// The Funniest 2030 Prediction in One Line
// Writes a single wholesome, plausible prediction about ordinary life in 2030.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2030, Grandma will video-call from her self-driving car just to ask why the family group chat has 214 unread messages about soup.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Create the output directory if needed. Never delete the directory itself:
// graders may mount it as a volume, where removing the mount point fails.
mkdirSync(outputDir, { recursive: true });

writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
