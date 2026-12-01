// One Word for Monday — make.fun program/v1 entry.
// Writes one word, at most 20 characters, to /output/entry.txt
// (the grader reads exactly that file; the gate refuses anything
// over 20 characters or only whitespace).
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE = 'Mournday';

// Refuse to write an entry the gate would reject: the word must be
// non-blank and within the gate's 20-character limit.
if (LINE.trim().length === 0 || [...LINE].length > 20) {
  throw new Error('entry word fails the gate: blank or over 20 characters');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
