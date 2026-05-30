"use client";

import {
  createElement,
  useEffect,
  useRef,
  type ElementType,
  type ReactNode,
} from "react";

/**
 * Reveal — a tiny, robust entrance animation.
 *
 * The element is tagged `data-reveal`. Per globals.css it is fully visible by
 * default; only when <html> has the `js` class does it start hidden and wait
 * for this observer to add `is-visible`. So content is NEVER gated behind JS or
 * scroll — motion is pure enhancement.
 */
export default function Reveal({
  as = "div",
  delay = 0,
  className,
  children,
}: {
  as?: ElementType;
  /** stagger delay in ms */
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If the browser can't observe, just show it.
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className,
      "data-reveal": true,
      style: delay ? { ["--reveal-delay" as string]: `${delay}ms` } : undefined,
    },
    children,
  );
}
