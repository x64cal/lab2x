import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { MODULES } from "@/lib/learn";

const SITE_URL = "https://x64cal.github.io/lab2x";
const DESC =
  "Free, plain-English courses with something to do in every lesson: anatomy and physiology, CNA skills drills, and options trading with a live simulator.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "lab2x | Learn by doing", template: "%s | lab2x" },
  description: DESC,
  openGraph: { title: "lab2x", description: DESC, url: SITE_URL + "/", siteName: "lab2x", type: "website" },
};

export const viewport = { themeColor: "#070d11" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <html lang="en">
      <head>
        <link rel="icon" href={`${base}/favicon.svg`} type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap">
            <Link className="brand" href="/">
              lab2x
            </Link>
            <nav className="nav" aria-label="Courses">
              {MODULES.map((m) => (
                <Link key={m.slug} href={`/${m.slug}/`}>
                  {m.short}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main>
          <div className="wrap">{children}</div>
        </main>
        <footer className="site-footer">
          <div className="wrap">
            <span>lab2x, by Calvin Spear</span>
            <span className="footer-links">
              <a href="https://x64cal.github.io/">x64cal.github.io</a>
              <a href="https://github.com/x64cal/lab2x">GitHub</a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
