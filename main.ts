// Cat Hotel Review: One Line, No Mercy — the entry is one line, written to
// /output/entry.txt (UTF-8, 1 to 159 characters, no trailing newline).
//
// The line is a hotel review in a cat's voice: it rates the bed (a sunbeam
// that moves without warning), the food (dinner always late) and the staff
// (they vacuumed the cat's favorite chair while it was still on it). The
// setup is the one-star rating; the punch is the chair. The angle stays
// away from the judge's banned clichés: no knocked glass, no 3am feeding,
// no cardboard box — the complaint is about the staff, not the cat's habits.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "One star: the bed is a sunbeam that moves without warning, dinner is always late, and the staff vacuumed my favorite chair while I was still on it.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters: the gate takes 1 to 159, not only white space`);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} characters to ${join(out, 'entry.txt')}`);
