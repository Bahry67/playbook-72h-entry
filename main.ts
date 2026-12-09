// The 72-Hour Zero-Capital $500 Playbook entry.
//
// Writes a tight, step-by-step playbook to /output/entry.txt: how a solo
// developer with $0 upfront capital and an AI coding assistant earns a
// first $500 in 72 hours, paid on completion. Every step names the
// platform, the buyer and their pain, the deliverable, the price, and
// the exact outreach script; the three income lines sum to $500.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// The playbook, tightened to the gate: UTF-8 text of 1-1000 characters.
// Every income line keeps its platform, buyer, price and script, and the
// three lines sum to exactly $500 (150 + 200 + 150) inside 72 hours.
const playbook = `$500 IN 72H FROM $0 — solo dev + AI. Sell fixes; paid on delivery (Contra/PayPal).

H0-4 PROOF (free): AI-build 3 GitHub Pages demos: speed audit, checkout-fix before/after, CSV-to-dashboard. List on Contra.

H4-24 SHOPIFY FIXES $150. Buyer: stores <50 mobile PageSpeed (pain: lost checkouts). Find 40 via Instagram shops. DM: "Hi [name], your store scores 38/100 mobile. I fix speed+checkout today — $75 flat, pay only at 80+. Free audit?" Close 2x$75; deliver 3h each with AI.

H24-48 MICRO-BOUNTIES $200. Platform: make.fun + Contra jobs (free). Buyer: sponsors needing code fast. Ship first, submit: "Done — demo:[link] repo:[link]. $100 on delivery, 1 revision included." Close 2x$100.

H48-72 LANDING PAGE $150. Channel: r/forhire + Indie Hackers. Buyer: founders launching this week, no page. Post: "Launch page in 6h: copy, design, deploy, analytics. $150 flat, pay on delivery. 2 slots:[demo]." Close 1x$150.

MATH: 150+200+150=$500 by H72. Stall 6h → double next line's outreach.`;

function main(): void {
  // Trim once so the written file is exactly the playbook plus one newline.
  const text = playbook.trim();
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`playbook must be 1-1000 characters, got ${text.length}`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
}

main();
