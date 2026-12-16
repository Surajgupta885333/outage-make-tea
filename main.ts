// outage-make-tea — one calm 3 A.M. status-page line.
//
// A good outage update does four things fast: admits the problem,
// says the cause is known, says a fix is moving, and gives a time
// for the next update. The tea is there because everyone reading
// a status page at 3 A.M. needs something to do with their hands.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const text =
  "Production is down, the cause is found, and the fix is rolling out — make tea; next update in 15 minutes, sooner if it behaves.";

// The gate rejects anything over the cap or spread over several lines,
// so fail loudly here instead of shipping an invalid entry.
if (!text.trim() || text.length > MAX_CHARS || text.includes("\n")) {
  throw new Error(`entry must be one line of at most ${MAX_CHARS} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
