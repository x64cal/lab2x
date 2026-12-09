import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import hljs from "highlight.js";

// Every project, milestone, and blog post is a markdown file in /content.
// To add one, copy an existing file, change the front matter, and write.

export type Kind = "projects" | "milestones" | "blog";

export type Entry = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  status?: string; // milestones: "done" | "in progress" | "planned". projects: "active" | "shipped" | "paused" | "idea"
  type?: string; // projects: "clinical" | "tech"
  tags?: string[];
  link?: string;
  body: string; // raw markdown
};

const root = path.join(process.cwd(), "content");

export function getEntries(kind: Kind): Entry[] {
  const dir = path.join(root, kind);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title ?? file,
        date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
        summary: data.summary ?? "",
        status: data.status,
        type: data.type,
        tags: data.tags ?? [],
        link: data.link,
        body: content,
      } as Entry;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getEntry(kind: Kind, slug: string): Entry | undefined {
  return getEntries(kind).find((e) => e.slug === slug);
}

const decodeEntities = (s: string) =>
  s
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_m, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");

// Syntax highlight at build time so the colors ship inside the HTML,
// with no client-side script or CDN to fail.
function highlightCode(htmlStr: string): string {
  let s = htmlStr.replace(
    /<pre><code class="language-([\w-]+)">([\s\S]*?)<\/code><\/pre>/g,
    (_m, lang: string, code: string) => {
      const raw = decodeEntities(code);
      let value: string;
      try {
        value = hljs.getLanguage(lang)
          ? hljs.highlight(raw, { language: lang, ignoreIllegals: true }).value
          : hljs.highlightAuto(raw).value;
      } catch {
        value = hljs.highlightAuto(raw).value;
      }
      return `<pre><code class="hljs language-${lang}">${value}</code></pre>`;
    }
  );
  s = s.replace(/<pre><code>([\s\S]*?)<\/code><\/pre>/g, (_m, code: string) => {
    const value = hljs.highlightAuto(decodeEntities(code)).value;
    return `<pre><code class="hljs">${value}</code></pre>`;
  });
  return s;
}

export async function toHtml(markdown: string): Promise<string> {
  const out = await remark().use(html).process(markdown);
  return highlightCode(out.toString());
}

export function formatDate(d: string, withDay = false): string {
  if (!d) return "";
  const [y, m, day] = d.split("-").map(Number);
  const date = new Date(Date.UTC(y, (m || 1) - 1, day || 1));
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    ...(withDay ? { day: "numeric" } : {}),
    timeZone: "UTC",
  });
}
