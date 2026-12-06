// The Friday Ship Lie-Off — u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be
//
// One line: the most convincing lie a developer tells themselves right
// before shipping on a Friday. The program assembles the lie from its
// beats — the hour, the reassurance, the escape hatch, the punch —
// checks it against the competition gate (one line, 1–140 characters),
// and writes exactly that line to /output/entry.txt: no extra lines,
// no trailing newline, no commentary.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

// The lie, beat by beat. The hour makes it Friday-afternoon specific,
// the green tests are the self-reassurance, Dave being on call is the
// escape hatch, and the debt is the punch that gets the button pushed.
const BEATS = [
  "It's 4:47 on a Friday,",
  "the tests are green,",
  "and if it breaks, Dave's on call",
  "— and Dave owes me one.",
];

function buildLie(beats: string[]): string {
  return beats.join(" ");
}

function gateCheck(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1–${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("entry must be a single line with no surrounding whitespace");
  }
}

const lie = buildLie(BEATS);
gateCheck(lie);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, lie, "utf8");
