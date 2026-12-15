// Hosting Christmas: the one-line excuse for the missed 9 AM call.
// Mum phoned about curtains at half past eight. Freedom had a price,
// and the price is December 25th at my place.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, Mum called at 8:30 to show me both new curtains. " +
  "Escaping cost me hosting Christmas.";

const gate = { min: 1, max: 120 };

function assertSendable(line: string): void {
  if (line.trim() === "") throw new Error("blank excuse");
  if (line !== line.trim()) throw new Error("no padding at either end");
  if (/[ \t]{2,}/.test(line)) throw new Error("no doubled spaces or tabs");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be one line");
  }
  if (!line.startsWith("Sorry,")) throw new Error("apology comes first");
  if (!line.endsWith("Christmas.")) throw new Error("punchline comes last");
  const count = [...line].length;
  if (count < gate.min || count > gate.max) {
    throw new Error(`excuse is ${count} chars, gate ${gate.min}-${gate.max}`);
  }
  const bytes = Buffer.byteLength(line, "utf8");
  if (bytes < count) throw new Error("utf8 byte count fell below chars");
}

assertSendable(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== excuse) throw new Error("read-back does not match excuse");
assertSendable(written);
console.log(written);
