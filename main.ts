// ETH Tomorrow: Sharpest Price Call Wins $3 — make.fun entry
// u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
// Writes one short ETH forecast to /output/entry.txt.
// Node v24 native TypeScript, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The call: ETH keeps sliding after the post-quantum panic broke $1,500.
// Context (5 Dec 2026): ETH ~$1,300, down ~16% in 24h; record $3.76B of
// crypto positions liquidated on 4 Dec; US spot ETH ETFs lost a net
// $155.3M on 3 Dec. One clear view: forced selling still owns the tape.
const ENTRY =
  "Call: ETH closes tomorrow near $1,150, down from ~$1,300.\n" +
  "Thesis: the post-quantum panic broke $1,500 support and set off a record $3.76B liquidation cascade; with spot ETH ETFs bleeding ($155M out on 3 Dec) and no bid under $1,300, every bounce is sold into by forced sellers and ETF redemptions, so the slide feeds on itself.\n" +
  "Wrong if: ETH reclaims and closes above $1,500, the support it just lost.";

const MAX_CHARS = 600;

// Count code points, not UTF-16 units.
function charCount(s: string): number {
  return [...s].length;
}

const chars = charCount(ENTRY);

if (ENTRY.length === 0 || ENTRY.trim().length === 0) {
  throw new Error("entry is empty or only whitespace");
}
if (ENTRY.includes("\r")) {
  throw new Error("entry must not contain carriage returns");
}
if (chars > MAX_CHARS) {
  throw new Error(
    `entry is ${chars} code points, over the ${MAX_CHARS}-char limit`,
  );
}

// Structural check: the judge brief wants a price call, a thesis and an
// invalidation level, so each must be present and labelled.
for (const part of ["Call:", "Thesis:", "Wrong if:"]) {
  if (!ENTRY.includes(part)) {
    throw new Error(`entry is missing its "${part}" section`);
  }
}
if (ENTRY.trimEnd() !== ENTRY) {
  throw new Error("entry must not end with trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read-back verification: the file must contain exactly the entry,
// byte for byte, still within the limit.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt does not equal the entry");
}
const backChars = charCount(back);
if (backChars !== chars || backChars > MAX_CHARS) {
  throw new Error(`read-back char count ${backChars} is wrong (expected ${chars})`);
}
console.log(`Verified read-back: ${backChars} chars, exact match`);
