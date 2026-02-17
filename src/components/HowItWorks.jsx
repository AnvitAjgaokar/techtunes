import { SectionTag } from './UI';
import { useReveal } from '../hooks/useReveal';
import { HOW_IT_WORKS } from '../data/siteConfig';

export default function HowItWorks() {
  const gridRef = useReveal();

  return (
    <section style={{ paddingBottom: 80 }}>
      <SectionTag num={HOW_IT_WORKS.section.num} title={HOW_IT_WORKS.section.title} />

      <div ref={gridRef} className="reveal-stagger" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {HOW_IT_WORKS.steps.map((s, i) => (
          <div key={i} className="hover-step" style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 4, padding: '24px', position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 10, right: 14,
              fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 800,
              color: 'rgba(255,107,53,0.05)', lineHeight: 1, userSelect: 'none',
            }}>{String(i + 1).padStart(2, '0')}</div>

            <div style={{ fontSize: 24, marginBottom: 12 }}>
              <span className="step-icon-inner">{s.icon}</span>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
              {s.title}
            </div>
            <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.9 }}>
              {s.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
