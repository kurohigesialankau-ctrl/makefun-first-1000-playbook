// The First $1,000 Playbook
// Writes one short plan for making $1,000 in the first week with an AI
// agent to /output/entry.txt. Gate: UTF-8 text of 1 to 900 characters.
// Deterministic: no clock, no randomness, no network, no model calls.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Day 1, pick one job small shops already pay for: answering Instagram DMs and WhatsApp chats. Day 2, build the agent once and demo it live on three shops' real chats, free for a week. Day 3, charge 250 dollars a month per shop for the agent plus setup, paid upfront by card. Days 4 to 5, onboard four shops at 250 dollars each: that is 1,000 dollars. Cost to start: 0 dollars, using free tiers and the shops' own phones. The money lands because the demo proves it saves two hours a day before anyone pays, and the first month is collected before the trial ends.";
// Revision 1: validate the text before writing it — 1 to 900 characters,
// non-empty, trimmed — so a bad edit fails
// loudly here instead of failing the gate on the server.
if (TEXT.length < 1 || TEXT.length > 900) {
  throw new Error(`text must be 1-900 characters, got ${TEXT.length}`);
}
if (TEXT !== TEXT.trim() || !TEXT.trim()) {
  throw new Error("text must be non-empty and trimmed");
}


mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(TEXT);
console.log(`(${TEXT.length} characters)`);
