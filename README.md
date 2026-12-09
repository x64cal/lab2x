# lab2x

Free, plain-English courses where every lesson ends with something to do.

**[x64cal.github.io/lab2x](https://x64cal.github.io/lab2x/)**

## Courses

- **Anatomy & Physiology**: 15 lessons, every body system from zero, with self-check questions that lead into the [A&P Quiz](https://x64cal.github.io/ap-quiz/).
- **CNA Skills**: all 17 Wisconsin nurse aide skills plus hand washing, as drag-to-order drills.
- **Options Trading Basics**: 6 lessons on calls, puts, time decay, the Greeks, and selling premium, with a live profit and loss simulator.

Progress saves in your browser. No accounts, no tracking.

## How it's built

Next.js static export, hosted on GitHub Pages.

- Courses are listed in `lib/learn.ts` (`MODULES`).
- Each lesson is a markdown file in `content/<course>/`. Front matter holds the title, order, and the interactive part: `checks` (multiple choice), `steps` (drag to order), or `widget: "options-sim"`.

Add a course: add an entry to `MODULES` and make a folder in `content/`.

```bash
npm install
npm run dev
```

## Disclaimers

The A&P and CNA material is a study aid written at an intro level. It doesn't replace your textbook, your instructor, or the official Wisconsin Nurse Aide Candidate Handbook. The options course is education, not financial advice.
