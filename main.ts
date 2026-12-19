import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

// Grandma's funniest one-liner: she refuses fresh birthday flowers
// because the 2019 poinsettia is still alive — kept alive out of spite,
// which turns a houseplant into a grudge with leaves.
const entry =
  "Do not buy me flowers for my birthday, I am still keeping the 2019 poinsettia alive out of spite.";

if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry length ${entry.length} outside 1..120`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (!entry.endsWith(".")) {
  throw new Error("entry must end with a period");
}
if (!entry.includes("2019 poinsettia")) {
  throw new Error("entry must name the 2019 poinsettia");
}

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== entry) {
  throw new Error("entry read-back mismatch");
}
const outStat = statSync(out);
if ((outStat.mode & 0o777) !== 0o644) {
  throw new Error("entry mode is not 0644");
}
if (outStat.size !== Buffer.byteLength(entry, "utf8")) {
  throw new Error(`entry size ${outStat.size} does not match entry byte length`);
}
console.log(`entry written: ${back.length} chars`);
