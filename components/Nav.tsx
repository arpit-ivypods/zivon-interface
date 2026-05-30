"use client";

import { useEffect, useState } from "react";
import { content } from "@/lib/content";

/**
 * Nav — fixed glass pill. Native anchor links (the page scrolls with CSS
 * smooth-scroll + scroll-padding, no hijacking). Tracks the in-view section to
 * highlight the active link, and condenses slightly once the user scrolls.
 */
export default function Nav() {
  const { wordmark, links } = content.nav;
  const [active, setActive] = useState<string>(links[0]?.id ?? "");
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        // pick the entry nearest the top that is intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [links]);

  return (
    <nav
      aria-label="Primary"
      className="nav-root"
      data-condensed={condensed || undefined}
    >
      <a href="#top" className="nav-wordmark">
        {wordmark}
      </a>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l.id}>
            <a
              href={`#${l.id}`}
              className="nav-link"
              data-active={active === l.id || undefined}
              aria-current={active === l.id ? "true" : undefined}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <style>{`
        .nav-root {
          position: fixed;
          top: 16px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 90;
          width: min(1100px, calc(100% - 32px));
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          padding: 10px 12px 10px 22px;
          border-radius: 999px;
          background: rgba(12, 14, 22, 0.55);
          border: 1px solid var(--border);
          backdrop-filter: blur(18px) saturate(140%);
          -webkit-backdrop-filter: blur(18px) saturate(140%);
          box-shadow: 0 16px 40px -22px rgba(0, 0, 0, 0.8);
          transition: padding 0.35s ease, background 0.35s ease, top 0.35s ease;
        }
        .nav-root[data-condensed] {
          top: 10px;
          padding-block: 8px;
          background: rgba(10, 12, 19, 0.78);
        }
        .nav-wordmark {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--ink);
          letter-spacing: -0.01em;
          white-space: nowrap;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .nav-link {
          display: inline-block;
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 0.9rem;
          color: var(--ink-muted);
          transition: color 0.25s ease, background 0.25s ease;
        }
        .nav-link:hover {
          color: var(--ink);
        }
        .nav-link[data-active] {
          color: var(--ink);
          background: var(--surface-2);
        }
        @media (max-width: 760px) {
          .nav-links { display: none; }
          .nav-root { justify-content: center; }
        }
      `}</style>
    </nav>
  );
}
