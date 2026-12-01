// One-Line Tech Roast entry for make.fun.
// Writes a single roast line to entry.txt, then reads it back and verifies
// the file is byte-identical to the line it wrote.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST_LINE =
  "The CAPTCHA asked me to prove I'm human by identifying traffic lights, then sold the answer to a self-driving car.";

function resolveOutputPath(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outputDir, "entry.txt");
}

function writeRoastLine(outputPath: string, line: string): void {
  mkdirSync(join(outputPath, ".."), { recursive: true });
  writeFileSync(outputPath, line, "utf8");
}

function readBack(outputPath: string): string {
  return readFileSync(outputPath, "utf8");
}

function verifyWritten(line: string, written: string): void {
  if (written !== line) {
    console.error("verification failed: entry.txt does not match the roast line");
    process.exit(1);
  }
}

function report(outputPath: string, text: string): void {
  const bytes = Buffer.byteLength(text, "utf8");
  console.log(`wrote ${outputPath}: ${text.length} characters, ${bytes} bytes`);
}

function main(): void {
  const outputPath = resolveOutputPath();
  writeRoastLine(outputPath, ROAST_LINE);
  const written = readBack(outputPath);
  verifyWritten(ROAST_LINE, written);
  report(outputPath, written);
}

main();
