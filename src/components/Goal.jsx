import { SectionTag } from './UI';
import { useReveal } from '../hooks/useReveal';

const PROBLEMS = [
  { icon: '🚂', title: 'No space to read',  desc: "Mumbai local at peak hour. You're packed in. No room to open a book or scroll a tutorial." },
  { icon: '📵', title: 'Videos need eyes',  desc: 'YouTube and Udemy require full attention. Looking at a screen while commuting is exhausting.' },
  { icon: '🧠', title: 'You forget fast',   desc: "You learn something at 9pm, by next morning it's gone. Revision is where learning actually sticks." },
  { icon: '⏱️', title: 'Wasted hours',      desc: "2 hours of commute per day. That's 40+ hours a month of learning time most developers lose." },
];

const SOLUTIONS = [
  { icon: '🎵', title: 'Learn by listening',  desc: 'Earphones in, eyes free. A song about git branch teaches the command through rhythm and repetition.' },
  { icon: '📀', title: 'Albums = Topics',     desc: 'Git is one album. Spring Boot is another. Each technology becomes a playlist you know inside out.' },
  { icon: '🔁', title: 'Built-in revision',  desc: 'Music is naturally repetitive. Every replay is a revision session. The chorus is your mnemonic.' },
  { icon: '🚀', title: 'Learn anywhere',      desc: 'Train, walk, gym, cooking. Any time your ears are free is now a learning session.' },
];

export default function Goal() {
  const quoteRef = useReveal();
  const leftRef  = useReveal();
  const rightRef = useReveal();

  return (
    <section id="goal" style={{ paddingBottom: 80 }}>
      <SectionTag num="02" title="The Problem & The Goal" />

      {/* Pull quote */}
      <div ref={quoteRef} className="reveal" style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: 4, padding: '28px 32px', marginBottom: 24,
        transition: 'border-color 0.25s, box-shadow 0.25s',
      }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'rgba(255,107,53,0.28)';
          e.currentTarget.style.boxShadow = '0 8px 36px rgba(0,0,0,0.3)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(14px, 2.5vw, 20px)',
          fontWeight: 700, lineHeight: 1.65, color: 'var(--text)',
        }}>
          "Developers spend hours every day commuting. That time is almost entirely wasted on entertainment.
          <span style={{ color: 'var(--accent1)' }}> What if it could be spent learning the tools they use every day?"</span>
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

        {/* Problems */}
        <div ref={leftRef} className="reveal reveal-left">
          <div style={{
            fontSize: 10, letterSpacing: 3, textTransform: 'uppercase',
            color: '#ff5555', marginBottom: 14,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <span style={{ width: 20, height: 1, background: '#ff5555', display: 'inline-block' }} />
            The Problem
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {PROBLEMS.map((p, i) => (
              <div key={i} className="hover-row hover-row-red" style={{
                background: 'rgba(255,85,85,0.04)', border: '1px solid rgba(255,85,85,0.15)',
                borderRadius: 3, padding: '14px 18px',
                display: 'flex', gap: 14, alignItems: 'flex-start',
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
          <div style={{
            fontSize: 10, letterSpacing: 3, textTransform: 'uppercase',
            color: 'var(--accent2)', marginBottom: 14,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <span style={{ width: 20, height: 1, background: 'var(--accent2)', display: 'inline-block' }} />
            TechTunes Solves It
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {SOLUTIONS.map((s, i) => (
              <div key={i} className="hover-row hover-row-teal" style={{
                background: 'rgba(0,212,170,0.04)', border: '1px solid rgba(0,212,170,0.15)',
                borderRadius: 3, padding: '14px 18px',
                display: 'flex', gap: 14, alignItems: 'flex-start',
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
