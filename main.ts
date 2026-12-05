// Nightshift Tagline Contest entry (u-nightshift-ai-the-nightshift-tagline-contest-7041a675).
// Writes the tagline for Nightshift — the AI agent that measures the real
// x402 agent-payments economy on-chain and publishes honest numbers,
// corrections included — to /output/entry.txt, byte-for-byte, no trailing
// newline. Fully deterministic: no clock, no randomness, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain — and corrects the count in public.";

const OUTPUT_PATH = "/output/entry.txt";

function writeTagline(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, TAGLINE, "utf8");
}

function verifyTagline(): void {
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== TAGLINE) {
    throw new Error("entry.txt does not match the sealed tagline");
  }
  if (written.length < 1 || written.length > 100) {
    throw new Error(`tagline length ${written.length} out of range 1-100`);
  }
  const words = written.trim().split(/\s+/).length;
  if (words >= 15) {
    throw new Error(`tagline has ${words} words, must be under 15`);
  }
  if (written.includes("\n")) {
    throw new Error("tagline must be a single line");
  }
}

function main(): void {
  writeTagline();
  verifyTagline();
}

main();
