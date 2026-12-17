import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Grandma's funniest one-liner: a text typed the way grandmas type —
// a warm greeting, short full-stop sentences, and a letter-style sign-off.
// The joke is the gentle non-sequitur: she will call soon because a 50c
// soup coupon expires in 2027, then immediately softens the urgency
// that was never urgent in the first place.
const entry =
  "Hi sweetie, I'll call you soon. My 50c soup coupon expires in 2027, " +
  "but I don't want to rush you. Love, Grandma";

if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry length ${entry.length} outside 1..120`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== entry) {
  throw new Error("entry read-back mismatch");
}
if ((statSync(out).mode & 0o777) !== 0o644) {
  throw new Error("entry mode is not 0644");
}
console.log(`entry written: ${back.length} chars`);
