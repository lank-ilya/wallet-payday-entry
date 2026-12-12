// One line: the honest thing your wallet would say the day after
// payday, in its own voice — naming the exact purchase, bill, or
// promise that emptied it. At most 200 characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const line =
  "Payday me had plans. Then $900 rent, a $63 'final' Steam sale, and your cousin's $100 wedding envelope happened, so now I'm just a leather folder for a loyalty card and lint.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", line.trim().length > 0],
  ["line must stay within 200 characters", line.length <= 200],
  ["line must stay on one line", !line.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Wallet line failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), line, { encoding: "utf8" });
