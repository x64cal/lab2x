import Link from "next/link";
import { notFound } from "next/navigation";
import { MODULES, getModule, getLessons } from "@/lib/learn";
import { toHtml } from "@/lib/content";
import CheckYourself from "@/components/CheckYourself";
import StepOrder from "@/components/StepOrder";
import OptionsSim from "@/components/OptionsSim";

type P = { params: { module: string; slug: string } };

export function generateStaticParams() {
  return MODULES.flatMap((m) => getLessons(m.slug).map((l) => ({ module: m.slug, slug: l.slug })));
}

export function generateMetadata({ params }: P) {
  const m = getModule(params.module);
  const l = getLessons(params.module).find((x) => x.slug === params.slug);
  return { title: l && m ? `${l.title} · ${m.short}` : "lab2x", description: l?.summary };
}

export default async function LessonPage({ params }: P) {
  const m = getModule(params.module);
  if (!m) notFound();
  const lessons = getLessons(m.slug);
  const i = lessons.findIndex((l) => l.slug === params.slug);
  if (i < 0) notFound();
  const l = lessons[i];
  const prev = lessons[i - 1];
  const next = lessons[i + 1];
  const body = await toHtml(l.body);
  const base = `/${m.slug}`;

  return (
    <article className="article lesson">
      <Link className="back" href={`${base}/`}>
        {m.title}
      </Link>
      <p className="lesson-kicker">
        {m.unit} {l.order} of {lessons.length} · {l.part} · {l.minutes} min
      </p>
      <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}>{l.title}</h1>
      <p className="lesson-sum">{l.summary}</p>

      {l.goals.length ? (
        <div className="lesson-goals">
          <h2>By the end you can</h2>
          <ul>
            {l.goals.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />

      {l.widget === "options-sim" ? <OptionsSim /> : null}

      {l.steps.length ? <StepOrder id={`${m.slug}/${l.slug}`} steps={l.steps} /> : null}

      {l.checks.length ? <CheckYourself id={`${m.slug}/${l.slug}`} checks={l.checks} /> : null}

      {l.quizSection && m.quizUrl ? (
        <a className="lesson-quiz" href={m.quizUrl}>
          <span>Ready for more?</span>
          Take the <strong>{l.quizSection}</strong> questions in the {m.quizName} →
        </a>
      ) : null}

      <nav className="lesson-nav" aria-label="Lessons">
        {prev ? (
          <Link href={`${base}/${prev.slug}/`}>
            <span>← Previous</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`${base}/${next.slug}/`} className="next">
            <span>Next →</span>
            {next.title}
          </Link>
        ) : (
          <Link href={`${base}/`} className="next">
            <span>Done →</span>
            Back to {m.title}
          </Link>
        )}
      </nav>
    </article>
  );
}
