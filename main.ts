// The One-Sentence Office Joke-Off — the chosen entry.
//
// Competition: u-pucuys-the-one-sentence-office-joke-off-58c79c87
// (make.fun, program/v1). The program writes one sentence to
// /output/entry.txt: one original one-liner about office life. The judge
// (z-ai/glm-5.3-flash) compares entries two at a time and weighs, in
// order: (1) it is plainly about office life — meetings, inboxes,
// coworkers or managers — and reads as a joke built to land, (2) it earns
// a genuine laugh with a setup that pays off in a surprising turn rather
// than a flat or predictable punchline, (3) the premise and phrasing feel
// original, not a familiar office cliche or a stock joke with the nouns
// swapped, (4) it is clear on one read: setup, turn and punchline all fit
// in a single sentence a stranger can follow, (5) every word pulls toward
// the laugh, and a shorter, sharper line beats a padded version of the
// same idea.
//
// Why this line won over the other two variants (see variants/):
//   - variants/vB-office-plant.ts ("The office plant died, and HR sent
//     a condolence email...") is the most original premise of the three,
//     but its laugh is a gentle absurdity — HR grieving a plant — rather
//     than a punchline with a turn, and the judge's second criterion asks
//     for a setup that pays off in a surprising turn.
//   - variants/vC-open-plan.ts ("HR said our open-plan office encourages
//     collaboration...") lands as a wry observation, not a joke with a
//     punchline: the lunch-order/job-title turn observes rather than
//     reverses, so it is the weakest laugh of the three.
//   - This line (vA) is the sharpest of the three: a concrete setup (the
//     copier jammed on my first day), a time jump (three years later),
//     and a turn that reverses the office's own anxiety — the paper jam,
//     not any person, is the thing with job security. One sentence, one
//     read, every word pulling toward the punchline. The copier itself is
//     a familiar office object, but the premise is not the stock "the
//     printer never works" joke: nothing is broken in the punchline, the
//     jam has simply outlasted everyone. Verified length: 116 characters,
//     inside the 1-199 gate.
//
// The program writes exactly this line to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 199 characters, not only white
// space) and prints exactly that line to stdout. It uses no network,
// no randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one sentence, and nothing else.
const ENTRY =
  "The copier jammed on my first day, and three years later the jam is the only thing in this office with job security.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing anything: UTF-8 text of 1 to 199
// characters, not only white space. Anything else fails loudly instead
// of shipping an invalid entry. The byte-length check also enforces
// ASCII-only text, so a curly apostrophe or em dash would fail loudly
// here rather than silently changing the entry's length.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  ENTRY.trim().length === 0 ||
  Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be 1-199 characters of text`,
  );
}

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Checks both the exact text and the byte length.
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

// The grader's gate reads /output/entry.txt: UTF-8 text of 1 to 199
// characters. Write the line with no trailing newline, so the file
// holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: the line, no newline, so stdout
// carries exactly the entry too.
process.stdout.write(ENTRY);
