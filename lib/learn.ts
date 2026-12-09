import fs from "fs";
import path from "path";
import matter from "gray-matter";

// lab2x courses. Each course is a folder in /content, listed in
// MODULES below. Each lesson is a markdown file in that folder: front matter
// holds the lesson info and the "check yourself" questions, the body is the lesson.
//
// To add a module: add an entry to MODULES and make content/<slug>/.

export type Module = {
  slug: string;
  title: string;
  short: string; // nav-friendly name
  intro: string;
  blurb: string; // one line for the Learn hub
  unit: string; // "Lesson" or "Skill"
  howTo: string[];
  quizName?: string;
  quizUrl?: string;
  note?: string;
};

export const MODULES: Module[] = [
  {
    slug: "anatomy-physiology",
    title: "Anatomy & Physiology",
    short: "A&P",
    unit: "Lesson",
    howTo: [
      "Go in order. The first few lessons are the vocabulary everything else is built on.",
      "Read a lesson, then answer its Check yourself questions without scrolling back up.",
      "Missed one? Reread that section. Got them all? Take that topic's section of the A&P Quiz, which goes deeper.",
      "Come back the next day and redo the checks. Recall a day later is what sticks on test day.",
    ],
    intro:
      "Anatomy and physiology from zero. Anatomy is what the body is built from and where things are. Physiology is how those parts work. Every nursing and EMS class after this one assumes you know both, so this is where I started, and I wrote it the way I wish someone had explained it to me.",
    blurb: "Every body system from zero, with self-checks that lead into the A&P Quiz.",
    quizName: "A&P Quiz",
    quizUrl: "https://x64cal.github.io/ap-quiz/",
    note: "Written at an intro A&P level as a study aid. It doesn't replace your textbook or your instructor, and if they say something different, go with them.",
  },
  {
    slug: "cna-skills",
    title: "CNA Skills",
    short: "CNA Skills",
    unit: "Skill",
    intro:
      "Every skill on the Wisconsin nurse aide skills test, as drag-and-drop drills. Read what matters for the skill, then put its steps in order until you can do it without thinking. I passed this test and now work as a CNA, so this is the drill I'd want before test day.",
    blurb: "All 17 Wisconsin skills plus hand washing. Drag the steps into the right order.",
    howTo: [
      "Start with hand washing. Several skills require it and you have to nail it.",
      "Read the short notes for a skill, then drag its steps into order and check.",
      "Got some wrong? Fix the red ones and check again. Shuffle and repeat until you can do it clean on the first try.",
      "Say the steps out loud as you order them. On test day you'll be doing them with your hands, and saying it helps it stick.",
    ],
    note: "Steps follow the general Headmaster format used for the Wisconsin exam, written in my own words and condensed in a few places. The official checklist in the current Wisconsin Nurse Aide Candidate Handbook and your instructor are the final word, so read the official version before test day.",
  },
  {
    slug: "options-trading",
    title: "Options Trading Basics",
    short: "Options",
    unit: "Lesson",
    intro:
      "How options actually work, why some people make huge money with them, and why most people lose. Plain English, real math, and a simulator so you can see what happens to a trade before you ever put real money on one.",
    blurb: "Calls, puts, time decay, the Greeks, and selling premium, with a live profit and loss simulator.",
    howTo: [
      "Go in order. Each lesson builds on the one before it.",
      "Play with the simulator every time it shows up. Watching the numbers move teaches you more than reading about them.",
      "Answer the Check yourself questions at the end of each lesson before moving on.",
      "After the last lesson, open a free paper trading account and practice with fake money for at least a few months.",
    ],
    note: "This is education, not financial advice. I'm a nursing and EMS student, not a financial advisor. Options can lose money fast, and most people who trade them lose. Never trade with money you can't afford to lose.",
  },
];

export type Check = {
  q: string;
  choices: string[];
  answer: number; // index into choices
  why: string;
};

export type Lesson = {
  module: string;
  slug: string;
  order: number;
  part: string;
  title: string;
  summary: string;
  minutes: number;
  goals: string[];
  quizSection: string;
  checks: Check[];
  steps: string[];
  widget: string;
  body: string;
};

const root = path.join(process.cwd(), "content");

export function getModule(slug: string): Module | undefined {
  return MODULES.find((m) => m.slug === slug);
}

export function getLessons(module: string): Lesson[] {
  const dir = path.join(root, module);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      return {
        module,
        slug: file.replace(/\.md$/, "").replace(/^\d+-/, ""),
        order: Number(data.order ?? 0),
        part: data.part ?? "",
        title: data.title ?? file,
        summary: data.summary ?? "",
        minutes: Number(data.minutes ?? 10),
        goals: data.goals ?? [],
        quizSection: data.quizSection ?? "",
        checks: data.checks ?? [],
        steps: data.steps ?? [],
        widget: data.widget ?? "",
        body: content,
      } as Lesson;
    })
    .sort((a, b) => a.order - b.order);
}
