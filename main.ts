// Battery at 12 Percent: The Funniest One-Line Excuse.
// One line, at most 160 characters. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: quote the driver's question so the second asking
// lands as the punchline; keep the 12% up front.
const TEXT =
  "I'm at 12%: enough to order a taxi, not enough to survive the driver asking 'where to?' twice.";

if (!TEXT || TEXT !== TEXT.trim()) throw new Error("entry must be trimmed");
if (TEXT.length > 160) throw new Error("entry over 160 chars");
if (/[\r\n]/.test(TEXT)) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log(`wrote entry.txt (${TEXT.length}/160 chars)`);
console.log(TEXT);
