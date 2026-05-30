import type { CSSProperties, ReactNode } from "react";
import Reveal from "@/components/Reveal";
import FeatureCard from "@/components/FeatureCard";
import SuccessCallout from "@/components/SuccessCallout";
import type { MandateDetailContent } from "@/lib/content";

/**
 * MandateSection — shared layout for the three mandate detail sections
 * (Zivon / GTM / Product). Accent identity drives the eyebrow + card hairlines.
 * `extra` lets a section inject an accent-specific visual (e.g. Product's rings).
 */
export default function MandateSection({
  id,
  data,
  extra,
}: {
  id: string;
  data: MandateDetailContent;
  extra?: ReactNode;
}) {
  const { eyebrow, heading, lead, intro, accent, cards, success } = data;

  return (
    <section
      id={id}
      className="section"
      style={{ ["--c" as string]: accent } as CSSProperties}
    >
      <div className="container">
        <Reveal as="p" className="eyebrow" >
          <span style={{ color: accent }}>{eyebrow}</span>
        </Reveal>

        <Reveal delay={70}>
          <h2 className="display" style={{ marginTop: 16 }}>
            {heading}
          </h2>
        </Reveal>

        <Reveal as="p" delay={140} className="lead">
          <span style={{ display: "block", marginTop: 22, maxWidth: "62ch" }}>
            {lead}
          </span>
        </Reveal>

        {intro && (
          <Reveal as="p" delay={180} className="body-text">
            <span style={{ display: "block", marginTop: 18, maxWidth: "60ch" }}>
              {intro}
            </span>
          </Reveal>
        )}

        <div className="mandate-cards">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <FeatureCard
                title={c.title}
                body={c.body}
                accent={accent}
                index={i}
              />
            </Reveal>
          ))}
        </div>

        {extra}

        <Reveal delay={60}>
          <div style={{ marginTop: 28 }}>
            <SuccessCallout
              label={success.label}
              body={success.body}
              accent={accent}
            />
          </div>
        </Reveal>
      </div>

      <style>{`
        #${id} .mandate-cards {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
          margin-top: 44px;
        }
        @media (max-width: 760px) {
          #${id} .mandate-cards { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
