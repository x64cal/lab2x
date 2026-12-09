"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readProgress } from "./CheckYourself";

type Item = { slug: string; order: number; part: string; title: string; summary: string; minutes: number };

// Lesson list on the module index, with a check mark for cleared in this browser.
export default function LearnProgress({ module, lessons }: { module: string; lessons: Item[] }) {
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => setDone(readProgress()), []);

  const parts: { part: string; items: Item[] }[] = [];
  for (const l of lessons) {
    const last = parts[parts.length - 1];
    if (last && last.part === l.part) last.items.push(l);
    else parts.push({ part: l.part, items: [l] });
  }
  const cleared = lessons.filter((l) => done[`${module}/${l.slug}`]).length;

  return (
    <>
      <div className="learn-bar" aria-label="Progress">
        <div className="learn-bar-fill" style={{ width: `${(cleared / Math.max(lessons.length, 1)) * 100}%` }} />
        <span>
          {cleared} of {lessons.length} cleared
        </span>
      </div>
      {parts.map((p) => (
        <section key={p.part} className="learn-part">
          <h2>{p.part}</h2>
          <ol className="learn-list">
            {p.items.map((l) => (
              <li key={l.slug}>
                <Link href={`/${module}/${l.slug}/`} className={done[`${module}/${l.slug}`] ? "cleared" : ""}>
                  <span className="learn-num">{String(l.order).padStart(2, "0")}</span>
                  <span className="learn-text">
                    <span className="learn-title">{l.title}</span>
                    <span className="learn-sum">{l.summary}</span>
                  </span>
                  <span className="learn-meta">{done[`${module}/${l.slug}`] ? "✓ cleared" : `${l.minutes} min`}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}
