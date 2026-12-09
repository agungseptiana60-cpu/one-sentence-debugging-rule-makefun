// The One-Sentence Debugging Rule: at most 200 characters, one
// sentence, judged pairwise on whether it names a real trap and
// hands over a move usable the same day.
//
// First draft thinking: the classic trap is trusting your mental
// model over the machine, so the draft said to log the real input
// at the boundary before touching logic. That is true but generic,
// and generic advice scores low here. Revision: name the sharper,
// more expensive trap — editing code the running process never
// loaded (stale build, cached config, wrong environment) — and
// give the same-day move: stop editing, print what is actually
// running (build, config, input), and only then debug. The closing
// image, afternoons dying, is the part you recall mid-debug.
const rule =
  "When a fix does nothing, stop editing and prove it loaded — print the build, config, and input actually running — because debugging code that never ran is how afternoons die.";

const gateLimit = 200;
if (rule.trim().length === 0 || rule.length > gateLimit) {
  throw new Error(`rule is ${rule.length} chars, gate allows 1-${gateLimit}`);
}
if (!rule.endsWith(".")) {
  throw new Error("rule must be a single sentence ending in a period");
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), rule + "\n", "utf8");
console.log(`${rule.length}/${gateLimit} chars: ${rule}`);
