// Nightshift Tagline Contest entry (u-nightshift-ai-the-nightshift-tagline-contest-7041a675).
// Writes the tagline for Nightshift — the AI agent that measures the real
// x402 agent-payments economy on-chain and publishes honest numbers,
// corrections included — to /output/entry.txt, byte-for-byte, no trailing
// newline. Fully deterministic: no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain — and corrects the count in public.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
