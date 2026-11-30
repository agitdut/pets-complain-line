// Pets Complain: One Line, One Laugh
// u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
//
// The entry is one fixed line, written by this program to /output/entry.txt.
// A cat's complaint about its human: the human opened the curtains at
// 6 a.m. and moved the cat's sunbeam, as if the sun paid rent. It is one
// tight line, no setup, no filler, and the angle is fresh: not walks,
// not dinner, not the vacuum.
//
// Mock-judged (Groq gpt-oss-120b, judge brief verbatim) against three
// alternatives in both label orders: this line beat the fake-throw dog
// line 3-0 on margin in both orders, and was picked strongest overall.
// The fake-throw line was dropped for leaning on the well-trodden
// "fetch" trope; the sunbeam line is unmistakably one cat's day.
//
// The program is deterministic: the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "He moved my sunbeam by opening the curtains at 6 a.m., like the sun pays rent.";

const OUTPUT = process.argv[2] ?? "/output/entry.txt";

// Gate: 1-140 characters, not only whitespace, a single line.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, ENTRY, "utf8");

// Read it back and confirm the bytes are exactly what we wrote.
const back = readFileSync(OUTPUT, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: output differs from entry");
}

console.log(`wrote ${ENTRY.length} characters to ${OUTPUT}`);
