"use client";

import { useEffect, useRef, useState } from "react";
import { savePassed } from "./CheckYourself";

// Drag-to-order drill. Steps start shuffled; drag by the grip (or use the
// arrows) to put them in order, then check. Identical step text (like
// "Perform hand hygiene" at the start and end) counts as interchangeable.

type Item = { key: number; text: string };

function shuffle<T>(a: T[]): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export default function StepOrder({ id, steps }: { id: string; steps: string[] }) {
  const [items, setItems] = useState<Item[]>([]);
  const [result, setResult] = useState<boolean[] | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [dragKey, setDragKey] = useState<number | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  const fresh = () => {
    const base = steps.map((text, key) => ({ key, text }));
    let s = shuffle(base);
    // make sure it doesn't start already solved
    for (let t = 0; t < 5 && s.every((x, i) => x.text === steps[i]); t++) s = shuffle(base);
    setItems(s);
    setResult(null);
    setRevealed(false);
  };

  useEffect(fresh, [steps]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length || from === to) return;
    setItems((prev) => {
      const next = prev.slice();
      const [it] = next.splice(from, 1);
      next.splice(to, 0, it);
      return next;
    });
    setResult(null);
  };

  const onPointerDown = (e: React.PointerEvent, key: number) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDragKey(key);
    setResult(null);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragKey === null || !listRef.current) return;
    const rows = Array.from(listRef.current.children) as HTMLElement[];
    const from = items.findIndex((x) => x.key === dragKey);
    let to = from;
    rows.forEach((row, i) => {
      const r = row.getBoundingClientRect();
      if (e.clientY > r.top && e.clientY < r.bottom) to = i;
    });
    if (to !== from) move(from, to);
  };

  const endDrag = () => setDragKey(null);

  const check = () => {
    const r = items.map((it, i) => it.text === steps[i]);
    setResult(r);
    if (r.every(Boolean) && !revealed) savePassed(id);
  };

  const reveal = () => {
    setItems(steps.map((text, key) => ({ key, text })));
    setRevealed(true);
    setResult(steps.map(() => true));
  };

  const right = result ? result.filter(Boolean).length : 0;
  const solved = result !== null && right === steps.length;

  return (
    <section className="steps" aria-label="Put the steps in order">
      <h2>Put the steps in order</h2>
      <p className="checks-intro">
        Drag each step by its grip, or use the arrows, until the whole skill is in order. Then hit check.
      </p>

      <ol className="step-list" ref={listRef} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}>
        {items.map((it, i) => {
          const state = result ? (result[i] ? "right" : "wrong") : "";
          return (
            <li key={it.key} className={`step ${state} ${dragKey === it.key ? "dragging" : ""}`}>
              <span
                className="step-grip"
                onPointerDown={(e) => onPointerDown(e, it.key)}
                aria-hidden="true"
                title="Drag"
              >
                ⋮⋮
              </span>
              <span className="step-n">{i + 1}</span>
              <span className="step-text">{it.text}</span>
              <span className="step-arrows">
                <button type="button" aria-label="Move up" onClick={() => move(i, i - 1)} disabled={i === 0}>
                  ↑
                </button>
                <button
                  type="button"
                  aria-label="Move down"
                  onClick={() => move(i, i + 1)}
                  disabled={i === items.length - 1}
                >
                  ↓
                </button>
              </span>
            </li>
          );
        })}
      </ol>

      <div className="step-actions">
        <button type="button" className="btn primary" onClick={check} disabled={!items.length}>
          Check my order
        </button>
        <button type="button" className="btn" onClick={fresh}>
          Shuffle again
        </button>
        <button type="button" className="btn" onClick={reveal}>
          Show the answer
        </button>
      </div>

      <div className="check-score" aria-live="polite">
        {result === null ? (
          <span>{steps.length} steps</span>
        ) : revealed ? (
          <span>That&apos;s the correct order. Shuffle again and try it from memory to clear this skill.</span>
        ) : solved ? (
          <span className="ok">
            {right}/{steps.length}. Every step in the right spot. Skill cleared.
          </span>
        ) : (
          <span>
            {right}/{steps.length} in the right spot. The red ones are out of place. Move them and check again.
          </span>
        )}
      </div>
    </section>
  );
}
