import Reveal from "@/components/Reveal";
import FeatureCard from "@/components/FeatureCard";
import { content } from "@/lib/content";

const ACCENT_CYCLE = ["#5b8dff", "#34d6c8", "#9b7cff", "#5b8dff"];

export default function Operate() {
  const { eyebrow, cards } = content.operate;

  return (
    <section id="operate" className="section">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          {eyebrow}
        </Reveal>
        <Reveal delay={70}>
          <h2 className="display" style={{ marginTop: 16 }}>
            How you&rsquo;ll operate
          </h2>
        </Reveal>

        <div className="operate-grid">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 70}>
              <FeatureCard
                title={c.title}
                body={c.body}
                accent={ACCENT_CYCLE[i % ACCENT_CYCLE.length]}
                index={i}
              />
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        #operate .operate-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
          margin-top: 44px;
        }
        @media (max-width: 760px) {
          #operate .operate-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
