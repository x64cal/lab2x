import Link from "next/link";
import { MODULES, getLessons } from "@/lib/learn";

export default function Home() {
  return (
    <>
      <h1>lab2x</h1>
      <p className="page-intro">
        Free courses for the stuff I had to learn the hard way. Short lessons in plain English, and something to do at
        the end of every one: questions, drag-and-drop drills, or a simulator, so you know it actually stuck. No account,
        no tracking, and your progress saves in your browser.
      </p>

      <div className="learn-modules">
        {MODULES.map((m) => {
          const lessons = getLessons(m.slug);
          const minutes = lessons.reduce((n, l) => n + l.minutes, 0);
          return (
            <Link key={m.slug} href={`/${m.slug}/`} className="learn-module">
              <span className="learn-module-kicker">
                {lessons.length} {m.unit.toLowerCase()}s · about{" "}
                {minutes >= 90 ? `${Math.round(minutes / 60)} hours` : `${minutes} min`}
              </span>
              <span className="learn-module-title">{m.title}</span>
              <span className="learn-module-blurb">{m.blurb}</span>
              <span className="learn-module-go">Start the course →</span>
            </Link>
          );
        })}
      </div>

      <p className="page-intro" style={{ marginTop: 32, fontSize: ".9rem", color: "var(--muted)" }}>
        Built by <a href="https://x64cal.github.io/">Calvin Spear</a>. Want quick practice instead? My{" "}
        <a href="https://x64cal.github.io/study/">study tools</a> have quizzes and trainers.
      </p>
    </>
  );
}
