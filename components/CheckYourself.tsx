"use client";

import { useEffect, useState } from "react";
import type { Check } from "@/lib/learn";

// Short self-check at the end of each lesson. Saves "passed" per lesson
// in the browser so the module index can show progress.

const KEY = "ap-learn-progress";

export function readProgress(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export function savePassed(id: string) {
  try {
    const p = readProgress();
    p[id] = true;
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage blocked, progress just won't stick */
  }
}

export default function CheckYourself({ id, checks }: { id: string; checks: Check[] }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => checks.map(() => null));
  const answered = picked.filter((p) => p !== null).length;
  const right = picked.filter((p, i) => p === checks[i].answer).length;
  const done = answered === checks.length;

  useEffect(() => {
    if (done && right === checks.length) savePassed(id);
  }, [done, right, checks.length, id]);

  return (
    <section className="checks" aria-label="Check yourself">
      <h2>Check yourself</h2>
      <p className="checks-intro">
        Answer these before you move on. If you miss one, reread that part of the lesson. That's the whole trick.
      </p>
      {checks.map((c, i) => {
        const p = picked[i];
        return (
          <div className="check" key={i}>
            <p className="check-q">
              <span className="check-n">{i + 1}</span>
              {c.q}
            </p>
            <div className="check-choices">
              {c.choices.map((ch, j) => {
                let state = "";
                if (p !== null) {
                  if (j === c.answer) state = "right";
                  else if (j === p) state = "wrong";
                  else state = "dim";
                }
                return (
                  <button
                    key={j}
                    type="button"
                    className={`check-choice ${state}`}
                    disabled={p !== null}
                    onClick={() => setPicked((prev) => prev.map((v, k) => (k === i ? j : v)))}
                  >
                    <span className="check-letter">{String.fromCharCode(65 + j)}</span>
                    {ch}
                  </button>
                );
              })}
            </div>
            {p !== null ? (
              <p className={`check-why ${p === c.answer ? "ok" : "no"}`}>
                <strong>{p === c.answer ? "Correct." : `Not quite. It's ${String.fromCharCode(65 + c.answer)}.`}</strong>{" "}
                {c.why}
              </p>
            ) : null}
          </div>
        );
      })}
      <div className="check-score" aria-live="polite">
        {done ? (
          right === checks.length ? (
            <span className="ok">
              {right}/{checks.length}. Lesson cleared.
            </span>
          ) : (
            <span>
              {right}/{checks.length}. Go back over the ones you missed, then{" "}
              <button type="button" className="linkish" onClick={() => setPicked(checks.map(() => null))}>
                try again
              </button>
              .
            </span>
          )
        ) : (
          <span>
            {answered}/{checks.length} answered
          </span>
        )}
      </div>
    </section>
  );
}
