// The Funniest 2030 Prediction in One Line — make.fun entry.
// A small bank of original candidate lines, scored deterministically
// against the judge's published criteria, in the judge's own order:
//   1. on-subject  2. wit  3. believability  4. wholesomeness  5. punch
// The winning line is written to /output/entry.txt (1-160 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Candidate = {
  line: string;
  // Hand-scored 0-10 per criterion while drafting each line.
  onSubject: number;
  wit: number;
  believability: number;
  wholesomeness: number;
  punch: number;
};

const CANDIDATES: Candidate[] = [
  {
    line: "In 2030 my fridge will order milk, judge my leftovers, and still ask my grandma for her soup recipe.",
    onSubject: 10, wit: 8, believability: 8, wholesomeness: 10, punch: 8,
  },
  {
    line: "By 2030, robot baristas will remember my order, my birthday, and that I said 'less sugar' while lying.",
    onSubject: 10, wit: 8, believability: 8, wholesomeness: 9, punch: 8,
  },
  {
    line: "In 2030, self-driving buses will politely wait while Grandpa tells the empty driver's seat where he grew up.",
    onSubject: 10, wit: 8, believability: 9, wholesomeness: 10, punch: 8,
  },
  {
    line: "By 2030, my calendar AI will schedule naps, decline meetings for me, and still lose to Mom's Sunday lunch.",
    onSubject: 10, wit: 7, believability: 9, wholesomeness: 10, punch: 7,
  },
  {
    line: "In 2030, drone deliveries will knock politely, and my dog will finally have a nemesis with excellent manners.",
    onSubject: 10, wit: 8, believability: 7, wholesomeness: 10, punch: 8,
  },
  {
    line: "By 2030, smart glasses will translate menus instantly, but Dad will still point and say 'that one, please.'",
    onSubject: 10, wit: 7, believability: 9, wholesomeness: 10, punch: 7,
  },
  {
    line: "In 2030, office AI will take perfect meeting notes, and we'll still ask, 'Wait, what did we decide?'",
    onSubject: 10, wit: 7, believability: 10, wholesomeness: 9, punch: 8,
  },
  {
    line: "By 2030, my houseplant will text me for water, sunlight, and a little encouragement on Mondays.",
    onSubject: 10, wit: 7, believability: 7, wholesomeness: 10, punch: 7,
  },
  {
    line: "In 2030, robot vacuums will map every sock, apologize to the cat, and still fear the Christmas tree skirt.",
    onSubject: 10, wit: 8, believability: 7, wholesomeness: 10, punch: 7,
  },
  {
    // Sharpened after first run: a concrete tomato stall beats a generic
    // market, the colon lands the twist faster, and plain ASCII keeps the
    // byte count (the exact-tie break) as small as the joke allows.
    line: "In 2030, translation earbuds let Grandma haggle over tomatoes anywhere: she'll win in three languages before breakfast.",
    onSubject: 10, wit: 9, believability: 9, wholesomeness: 10, punch: 9,
  },
  {
    line: "In 2030, my car will parallel-park itself flawlessly, then gently ask why I never learned.",
    onSubject: 10, wit: 7, believability: 8, wholesomeness: 9, punch: 8,
  },
  {
    line: "By 2030, AI tutors will explain fractions with pizza, and kids will still negotiate for extra slices.",
    onSubject: 10, wit: 7, believability: 8, wholesomeness: 10, punch: 7,
  },
];

// Judge order matters most-first, so earlier criteria weigh more.
function score(c: Candidate): number {
  return (
    c.onSubject * 16 +
    c.wit * 8 +
    c.believability * 4 +
    c.wholesomeness * 2 +
    c.punch * 1
  );
}

function valid(line: string): boolean {
  return (
    line.length >= 1 &&
    line.length <= 160 &&
    line === line.trim() &&
    line.includes("2030") &&
    !line.includes("\n") &&
    !line.includes("\r") &&
    // Plain ASCII only: one byte per character, no encoding surprises.
    [...line].every((ch) => ch.charCodeAt(0) < 128)
  );
}

const ranked = CANDIDATES.filter((c) => valid(c.line)).sort(
  (a, b) =>
    score(b) - score(a) ||
    a.line.length - b.line.length ||
    (a.line < b.line ? -1 : 1),
);

if (ranked.length === 0) {
  throw new Error("no valid candidate line");
}

const winner = ranked[0].line;
const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, winner, "utf8");
console.log(winner);
console.log(`chars=${winner.length} score=${score(ranked[0])}`);
