// Funniest Robot Vacuum Dating Bio — make.fun bounty entry
// https://make.fun/bounty/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
//
// The entry is a single line (1–160 characters): the dating-app bio a robot
// vacuum cleaner would write about itself, in its own voice. The program
// writes that line to $MAKEFUN_OUTPUT_DIR/entry.txt (the harness reads it
// from there) and prints the exact same line to stdout.
//
// Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

// The bio, in the vacuum's own voice: crumbs, the sock it ate, the dock it
// always comes home to — and the punchline lands on the last two words.
// Revised: "hopeless romantic" beats "full-time romantic" (self-deprecating,
// not a job title), and the em-dash run into the punchline keeps the turn
// at the very end instead of burying it mid-sentence.
const LINE =
  "Professional crumb-eater, part-time sock thief, hopeless romantic. I always come home to my dock — fair warning, I really suck.";

// The gate requires 1–160 characters; this entry is 127.
const MAX_LENGTH = 160;

function writeEntry(line: string): void {
  if (line.length < 1 || line.length > MAX_LENGTH) {
    throw new Error(
      `Entry line must be 1–${MAX_LENGTH} characters, got ${line.length}.`,
    );
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? ".";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, line, "utf8");
}

writeEntry(LINE);
console.log(LINE);
