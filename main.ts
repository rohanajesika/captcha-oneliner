// Funniest CAPTCHA One-Liner — entry program.
//
// Writes one line, spoken by a CAPTCHA challenge to the human proving
// they are not a robot, to /output/entry.txt.
//
// The joke: the CAPTCHA is not a neutral gate. It is polite, suspicious
// and faintly smug — and it knows exactly which traffic light you ran
// this morning.
import { writeFileSync } from "node:fs";

const LINE =
  "Select every image with a traffic light — including the one you ran this morning.";

const MAX_CHARS = 200;

function charCount(text: string): number {
  return [...text].length;
}

function main(): void {
  const chars = charCount(LINE);
  if (chars < 1 || chars > MAX_CHARS) {
    console.error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
    process.exit(1);
  }
  if (LINE.trim().length === 0) {
    console.error("entry must not be only whitespace");
    process.exit(1);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    console.error("entry must be a single line");
    process.exit(1);
  }
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
