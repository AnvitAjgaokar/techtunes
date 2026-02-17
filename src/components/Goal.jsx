import { SectionTag } from './UI';
import { useReveal } from '../hooks/useReveal';
import { GOAL } from '../data/siteConfig';

export default function Goal() {
  const quoteRef = useReveal();
  const leftRef  = useReveal();
  const rightRef = useReveal();

  // Split quote into regular + highlighted parts
  const quoteParts = GOAL.quote.split(GOAL.quoteHighlight);

  return (
    <section id="goal" style={{ paddingBottom: 80 }}>
      <SectionTag num={GOAL.section.num} title={GOAL.section.title} />

      {/* Pull quote */}
      <div ref={quoteRef} className="reveal" style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: 4, padding: '28px 32px', marginBottom: 24,
        transition: 'border-color 0.25s, box-shadow 0.25s',
      }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,107,53,0.28)'; e.currentTarget.style.boxShadow = '0 8px 36px rgba(0,0,0,0.3)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
      >
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(14px, 2.5vw, 20px)', fontWeight: 700, lineHeight: 1.65, color: 'var(--text)' }}>
          "{quoteParts[0]}
          <span style={{ color: 'var(--accent1)' }}>{GOAL.quoteHighlight}</span>
          {quoteParts[1]}"
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

        {/* Problems */}
        <div ref={leftRef} className="reveal reveal-left">
          <div style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: '#ff5555', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 20, height: 1, background: '#ff5555', display: 'inline-block' }} />
            The Problem
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {GOAL.problems.map((p, i) => (
              <div key={i} className="hover-row hover-row-red" style={{
                background: 'rgba(255,85,85,0.04)', border: '1px solid rgba(255,85,85,0.15)',
                borderRadius: 3, padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{p.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{p.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.85 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Solutions */}
        <div ref={rightRef} className="reveal reveal-right">
          <div style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--accent2)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 20, height: 1, background: 'var(--accent2)', display: 'inline-block' }} />
            TechTunes Solves It
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {GOAL.solutions.map((s, i) => (
              <div key={i} className="hover-row hover-row-teal" style={{
                background: 'rgba(0,212,170,0.04)', border: '1px solid rgba(0,212,170,0.15)',
                borderRadius: 3, padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{s.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{s.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.85 }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
