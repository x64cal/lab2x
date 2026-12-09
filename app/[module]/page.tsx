import Link from "next/link";
import { notFound } from "next/navigation";
import { MODULES, getModule, getLessons } from "@/lib/learn";
import LearnProgress from "@/components/LearnProgress";

export function generateStaticParams() {
  return MODULES.map((m) => ({ module: m.slug }));
}

export function generateMetadata({ params }: { params: { module: string } }) {
  const m = getModule(params.module);
  return { title: m ? m.title : "lab2x", description: m?.blurb };
}

export default function ModulePage({ params }: { params: { module: string } }) {
  const m = getModule(params.module);
  if (!m) notFound();
  const all = getLessons(m.slug);
  const lessons = all.map(({ slug, order, part, title, summary, minutes }) => ({
    slug,
    order,
    part,
    title,
    summary,
    minutes,
  }));
  const total = all.reduce((n, l) => n + l.minutes, 0);

  return (
    <>
      <Link className="back" href="/">
        All courses
      </Link>
      <h1>{m.title}</h1>
      <p className="page-intro">{m.intro}</p>

      <div className="learn-how">
        <h2>How to use this</h2>
        <ol>
          {m.howTo.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ol>
        <p className="learn-total">
          {lessons.length} {m.unit.toLowerCase()}s, about {total >= 90 ? `${Math.round(total / 60)} hours` : `${total} minutes`} total. Progress saves in your browser.
        </p>
      </div>

      <LearnProgress module={m.slug} lessons={lessons} />

      {m.note ? (
        <p className="page-intro" style={{ marginTop: 36, fontSize: ".9rem", color: "var(--muted)" }}>
          {m.note}
        </p>
      ) : null}
    </>
  );
}
