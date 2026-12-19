// Explain Your Job to Grandma in One Line
// Competition: u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9
// Gate: /output/entry.txt, UTF-8, 1-200 chars.
// Judge brief: one sentence, at most 25 words, explaining a modern
// job so a grandma both understands it and laughs; plain words,
// tight phrasing, an everyday comparison she already knows, and the
// job must still be recognisable once the joke is told.
//
// Draft candidates (7):
// 1. "Grandma, I look after invisible storage rooms where companies
//    keep their photos, and they wake me at night when the roof leaks."
//    - Cloud engineer. The storage-room image clicks and the night
//      call-out is relatable, but "invisible" plus "roof leaks"
//      asks her to hold two metaphors at once, and the laugh is mild.
// 2. "Grandma, I am village gossip with charts: I read millions of
//    shopping lists to tell shops you will buy soup when it rains."
//    - Data analyst. Gossip and soup are pure grandma territory and
//      the prediction lands, but "charts" is office furniture, not
//      a laugh, and the job blurs into fortune-telling.
// 3. "Grandma, I move buttons on phone screens until strangers stop
//    pressing the wrong one and blaming the phone."
//    - UX designer. Very plain and true, but it is a complaint
//      rather than a joke; there is no twist to laugh at.
// 4. "Grandma, I spend all day taking rude notes off the village
//    noticeboard before the children read them, except the board
//    is the whole world."
//    - Content moderator. The noticeboard image is warm and exact,
//      but the line explains more than it jokes, and the ending
//      trails into scale instead of snapping shut.
// 5. "Grandma, I get paid to ask a computer the same question forty
//    ways until it finally answers like it was raised properly."
//    - Prompt engineer. "Raised properly" is a grandma phrase doing
//      real work, but forty ways of asking sounds like nagging, not
//      a job she can picture anyone being paid for.
// 6. "Grandma, I am the handyman for a shop that never closes: I fix
//    the shelves at midnight so strangers can buy shoes at dawn."
//    - DevOps engineer. Concrete and cosy, but shoes at dawn is a
//      detail without a punchline; she would nod, not laugh.
// 7. "Grandma, I teach a robot to be polite by correcting it all day,
//    like a toddler who has read the whole library."
//    - AI trainer. One image she knows cold (raising a small child),
//      one impossible twist (the toddler has read everything), and
//      the job is unmistakable: a person teaching a machine how to
//      behave. No jargon anywhere.
//
// Why the winner wins: candidate 7 is the only draft where the
// comparison and the job are the same thing. Teaching manners is
// literally what an AI trainer does all day, so grandma gets the
// job before the joke arrives, and then the library toddler makes
// her laugh because it captures the real absurdity of these
// systems: enormously well-read, still not to be trusted alone.
// Candidates 1, 4 and 6 explain through scenery; 7 explains
// through a relationship every grandma has lived.
//
// First pick (candidate 7, verbatim):
//   Grandma, I teach a robot to be polite by correcting it all day, like a toddler who has read the whole library.
//
// Revision pass: after running the first pick and reading it back,
// two things were off. "Teach a robot to be polite by correcting
// it" spends six words saying one thing, and the ending stops at
// the library, which is impressive but not yet funny -- the laugh
// in this job is that the well-read toddler still invents things
// with total confidence, which is exactly what grandmas catch
// grandchildren doing. So the revision tightens the front to
// "teach a robot manners all day, like raising a toddler", swaps
// "the whole library" for "every book in the library" so the
// reading feels counted and absurd, and spends the saved words on
// the true punchline: "and still makes things up". The line now
// ends on the behaviour she would recognise and scold, which is
// the laugh, and it lands at exactly 25 words with nothing spare.
//
// Final line (after revision, see LINE below):
//   Grandma, I teach a robot manners all day, like raising a toddler who has read every book in the library and still makes things up.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Grandma, I teach a robot manners all day, like raising a toddler who has read every book in the library and still makes things up.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 chars, got ${line.length}`);
  }
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    throw new Error(`line must be at most 25 words, got ${words.length}`);
  }
  if (!/^[\x20-\x7e]+$/.test(line)) {
    throw new Error("line must be printable ASCII only");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  // Spacing guard: a one-sentence gate entry should be cleanly spaced.
  if (line !== line.trim() || / {2,}/.test(line)) {
    throw new Error(
      "line must have no leading/trailing whitespace or double spaces",
    );
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("line must end with terminal punctuation");
  }
  // Exactly one sentence: no sentence-ending punctuation before the end.
  const body = line.slice(0, -1);
  if (/[.!?]/.test(body)) {
    throw new Error("line must be exactly one sentence");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== LINE + "\n") {
  throw new Error(
    `round-trip mismatch: wrote ${JSON.stringify(LINE + "\n")}, read ${JSON.stringify(readBack)}`,
  );
}

const wordCount = LINE.trim().split(/\s+/).filter(Boolean).length;
console.log(LINE);
console.log(`${LINE.length} chars, ${wordCount} words`);
