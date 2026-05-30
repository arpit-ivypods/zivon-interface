import Reveal from "@/components/Reveal";
import { content } from "@/lib/content";

export default function Hero() {
  const { eyebrow, title, subtitle, meta, scrollCue } = content.hero;

  return (
    <header
      id="top"
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <div
        className="container"
        style={{ textAlign: "center", paddingBlock: "120px 80px" }}
      >
        <Reveal as="p" className="eyebrow" delay={0}>
          {eyebrow}
        </Reveal>

        <Reveal delay={90}>
          <h1
            className="display"
            style={{ margin: "22px 0 0", maxWidth: "16ch", marginInline: "auto" }}
          >
            {title}
          </h1>
        </Reveal>

        <Reveal as="p" delay={180} className="lead">
          <span
            style={{
              display: "block",
              marginTop: 18,
              color: "var(--ink-muted)",
              fontSize: "clamp(1.05rem, 2vw, 1.35rem)",
            }}
          >
            {subtitle}
          </span>
        </Reveal>

        <Reveal
          delay={280}
          className="hero-meta"
        >
          {meta.map((m) => (
            <span key={m} className="pill">
              {m}
            </span>
          ))}
        </Reveal>
      </div>

      <Reveal delay={420} className="hero-cue">
        <a href="#mandate" aria-label={scrollCue} className="hero-cue-link">
          <span>{scrollCue}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </Reveal>

      <style>{`
        .hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          margin-top: 34px;
        }
        .hero-cue {
          position: absolute;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
        }
        .hero-cue-link {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: var(--ink-muted);
          font-size: 0.74rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }
        .hero-cue-link svg { animation: cue-bob 2s ease-in-out infinite; }
        @keyframes cue-bob {
          0%, 100% { transform: translateY(0); opacity: 0.6; }
          50% { transform: translateY(4px); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-cue-link svg { animation: none; }
        }
      `}</style>
    </header>
  );
}
