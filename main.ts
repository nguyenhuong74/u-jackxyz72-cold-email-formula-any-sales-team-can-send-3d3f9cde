// Cold Email Formula Any Sales Team Can Send
// Deterministic, Node 22 standard library only. No network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One reusable formula for any product: four short subject variants, a
// two-sentence personalized opener, a proof line, one low-friction ask
// (reply one word), and a polite bump that makes "no" easy to say.
const formula = `SUBJECT — pick one:
1. [Name], quick idea for [Company]
2. Saw [trigger] — worth a look?
3. [Result] for [Company], minus [pain]?
4. A 2-minute idea for [team goal]

Hi [Name],

Saw [specific trigger: new hire, launch, or post] at [Company] — congrats. Teams at that stage usually wrestle with [pain], so we help [type of team] get [result] in [timeframe], without [usual hassle]. [Similar company] used it to [measurable result] last [quarter].

Worth a look? Reply "send" and I'll share a 2-minute example made for [Company] — no call, no pitch deck.

— [Your name], [Product]
P.S. Not relevant? Reply "no" and I'll close the loop.

FOLLOW-UP (3 days later):
Hi [Name], floating this up — want that 2-minute [Company] example, or is [pain] not a priority right now? A yes or no is plenty. — [Your name]

LAST NOTE (7 days later):
[Name], I'll assume the timing's off and stop here. If [pain] bites later, reply "send" anytime. — [Your name]`;

// Self-check against the gate in RULES.txt: UTF-8 text, 1 to 1000
// characters, not only white space — plus the brief's required parts.
function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${chars}`);
  }
  if (new TextEncoder().encode(text).length > 1000) {
    throw new Error("entry must be at most 1000 UTF-8 bytes");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // Several distinct, short subject variants.
  const subjects = text.match(/^\d\. .+$/gm) ?? [];
  if (subjects.length < 3) {
    throw new Error("entry needs at least three subject variants");
  }
  if (new Set(subjects).size !== subjects.length) {
    throw new Error("subject variants must be distinct");
  }
  for (const subject of subjects) {
    if ([...subject].length > 60) {
      throw new Error(`subject too long for a phone: ${subject}`);
    }
  }
  // Obvious, easy-to-fill placeholders for personalization.
  for (const placeholder of [
    "[Name]",
    "[Company]",
    "[specific trigger",
    "[pain]",
    "[result]",
    "[Your name]",
  ]) {
    if (!text.includes(placeholder)) {
      throw new Error(`entry is missing placeholder ${placeholder}`);
    }
  }
  // Every placeholder bracket must close, so a rep never copies a
  // half-finished blank into a real email.
  const opens = (text.match(/\[/g) ?? []).length;
  const closes = (text.match(/\]/g) ?? []).length;
  if (opens !== closes || opens < 8) {
    throw new Error(`unbalanced placeholders: ${opens} open, ${closes} close`);
  }
  // One clear, low-friction call to action and a short follow-up.
  if (!text.includes('Reply "send"')) {
    throw new Error("entry is missing its one-word call to action");
  }
  if (!text.includes("FOLLOW-UP (3 days later):")) {
    throw new Error("entry is missing the follow-up message");
  }
  if (text.indexOf("FOLLOW-UP") < text.indexOf('Reply "send"')) {
    throw new Error("follow-up must come after the main email");
  }
  // No vague clickbait, no jargon, no links to trip spam filters.
  if (/(you won't believe|act now|limited time|synergy|leverage|disrupt|game-changer|https?:\/\/)/i.test(text)) {
    throw new Error("entry must avoid clickbait, jargon, and links");
  }
}

check(formula);

const targets = ["/output/entry.txt", "./entry.txt"];
let written = false;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, formula, "utf8");
    written = true;
    break;
  } catch {
    // /output may not exist outside the grader sandbox; fall through
    // to the local file, then to stdout.
  }
}
if (!written) {
  process.stdout.write(formula + "\n");
}
