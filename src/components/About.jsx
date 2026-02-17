import { SectionTag, Card } from './UI';
import { useReveal } from '../hooks/useReveal';
import { ABOUT } from '../data/siteConfig';

const ACCENT_MAP = {
  orange: { accent: 'var(--accent1)', hover: 'hover-card' },
  teal:   { accent: 'var(--accent2)', hover: 'hover-card hover-card-teal' },
  purple: { accent: 'var(--accent3)', hover: 'hover-card hover-card-purple' },
};

export default function About() {
  const r1 = useReveal();
  const r2 = useReveal();
  const r3 = useReveal();
  const refs = [r2, r3];
  const revealClass = ['reveal reveal-left', 'reveal reveal-right'];

  return (
    <section id="about" style={{ paddingBottom: 80 }}>
      <SectionTag num={ABOUT.section.num} title={ABOUT.section.title} />

      {/* Author card */}
      <div ref={r1} className="reveal" style={{ marginBottom: 16 }}>
        <Card accent="var(--accent1)" hoverClass="hover-card">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 22, flexWrap: 'wrap' }}>
            <div style={{
              width: 66, height: 66, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, var(--accent1), var(--accent3))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, cursor: 'default',
              transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.12) rotate(-6deg)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
            >{ABOUT.author.emoji}</div>

            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, marginBottom: 4 }}>
                {ABOUT.author.name}
              </div>
              <div style={{ fontSize: 11, color: 'var(--accent1)', letterSpacing: 2, marginBottom: 16 }}>
                {ABOUT.author.role}
              </div>
              {ABOUT.author.bio.map((para, i) => (
                <p key={i} style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.2, marginTop: i > 0 ? 12 : 0 }}>
                  {para.includes(ABOUT.author.bioHighlight)
                    ? <>
                        {para.split(ABOUT.author.bioHighlight)[0]}
                        <span style={{ color: 'var(--text)' }}>{ABOUT.author.bioHighlight}</span>
                        {para.split(ABOUT.author.bioHighlight)[1]}
                      </>
                    : para
                  }
                </p>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* AI + Idea Phase cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {ABOUT.cards.map((card, i) => {
          const { accent, hover } = ACCENT_MAP[card.accent] || ACCENT_MAP.teal;
          return (
            <div key={i} ref={refs[i]} className={revealClass[i]}>
              <Card accent={accent} hoverClass={hover}>
                <div style={{ fontSize: 24, marginBottom: 14 }}>{card.emoji}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 10 }}>
                  {card.title}
                </div>
                <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.1 }}>
                  {card.bodyHighlight
                    ? card.body.split(card.bodyHighlight).reduce((acc, part, idx, arr) => {
                        acc.push(part);
                        if (idx < arr.length - 1) acc.push(<span key={idx} style={{ color: 'var(--text)' }}>{card.bodyHighlight}</span>);
                        return acc;
                      }, [])
                    : card.body
                  }
                  {card.highlight && (
                    <span style={{ color: accent, display: 'block', marginTop: 10 }}>
                      {card.highlight}
                    </span>
                  )}
                  {card.highlightNote && (
                    <span style={{ display: 'block', marginTop: 4 }}>{card.highlightNote}</span>
                  )}
                </p>
              </Card>
            </div>
          );
        })}
      </div>
    </section>
  );
}
