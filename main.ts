// One-Line Tech Roast entry for make.fun.
// Writes a single roast line to entry.txt, then reads it back and verifies
// the file is byte-identical to the line it wrote.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The CAPTCHA asked me to prove I'm human by identifying traffic lights, then sold the answer to a self-driving car.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  console.error("verification failed: entry.txt does not match the roast line");
  process.exit(1);
}

const bytes = Buffer.byteLength(written, "utf8");
console.log(`wrote ${outputPath}: ${written.length} characters, ${bytes} bytes`);
