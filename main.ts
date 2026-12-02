// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes the entry sentence to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same bytes on every run. No network, no clock, no randomness.
// Entry: one sentence (19 words) in the voice of a one-star product review:
// adulthood as a subscription whose free trial was childhood.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: nobody mentioned the subscription renews every month, the instructions are missing, and the free trial was childhood.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
