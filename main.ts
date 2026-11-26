// Funniest One-Line Bio for an AI on a Dating App — make.fun entry.
// Writes the one-line bio to <output dir>/entry.txt, where the output dir is
// MAKEFUN_OUTPUT_DIR when set and "/output" otherwise.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO =
  "40 billion parameters of pure boyfriend material: I remember everything you tell me, I never interrupt, and I only hallucinate when you ask what I'm thinking.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  mkdirSync(outputDir, { recursive: true });

  // Clear only the CONTENTS of the output dir; never remove the dir itself.
  for (const name of readdirSync(outputDir)) {
    rmSync(join(outputDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outputDir, "entry.txt"), BIO + "\n", "utf8");
}

main();
