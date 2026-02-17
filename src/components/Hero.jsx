import { useState, useEffect, useRef } from 'react';
import { Badge } from './UI';
import { useCountUp } from '../hooks/useCountUp';
import { HERO } from '../data/siteConfig';

function StatBox({ val, label, isNumeric, accentColor, borderLeft }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const counted = useCountUp(isNumeric ? parseInt(val) : 0, 1000, visible && isNumeric);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="hover-stat" style={{
      flex: 1, maxWidth: 160, padding: '22px 0', textAlign: 'center',
      borderLeft:   borderLeft ? '1px solid var(--border)' : 'none',
      borderRight:  '1px solid var(--border)',
      borderTop:    '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      background: 'rgba(255,255,255,0.01)',
    }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800,
        color: accentColor, letterSpacing: -1, marginBottom: 5,
        transition: 'opacity 0.3s', opacity: visible ? 1 : 0,
      }}>
        {isNumeric ? (counted < 10 ? `0${counted}` : counted) : val}
      </div>
      <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 2, textTransform: 'uppercase' }}>
        {label}
      </div>
    </div>
  );
}

// Alternate accent colors for stats
const STAT_ACCENTS = ['var(--accent1)', 'var(--accent2)', 'var(--accent1)', 'var(--accent2)'];

export default function Hero() {
  const [tick, setTick] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setTick(v => !v), 580);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ paddingTop: 140, paddingBottom: 100, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>

      {/* Decorative vinyl */}
      <div style={{
        position: 'absolute', top: 72, right: -70, width: 240, height: 240, borderRadius: '50%',
        background: 'conic-gradient(from 0deg, #1a1a24, #22222e 25%, #1a1a24 50%, #12121a 75%, #22222e)',
        opacity: 0.4, pointerEvents: 'none',
        animation: 'spin 16s linear infinite, float 9s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', top: 160, right: 18, width: 52, height: 52, borderRadius: '50%',
        background: 'var(--bg)', border: '2px solid var(--border)',
        opacity: 0.5, pointerEvents: 'none', animation: 'float 9s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', top: 72, right: -70, width: 240, height: 240, borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.06), transparent 60%)',
        animation: 'spin 16s linear infinite, float 9s ease-in-out infinite', pointerEvents: 'none',
      }} />

      <div className="fade-up fade-up-1" style={{ marginBottom: 22 }}>
        <Badge>{HERO.badge}</Badge>
      </div>

      <h1 className="fade-up fade-up-2" style={{
        fontFamily: 'var(--font-display)', fontSize: 'clamp(64px, 12vw, 118px)',
        fontWeight: 800, lineHeight: 0.88, letterSpacing: -4, marginBottom: 28,
      }}>
        {HERO.headline[0]}<br />
        <span style={{ color: 'var(--accent1)' }}>{HERO.headline[1]}</span>
        <span style={{
          display: 'inline-block', width: 6, height: 'clamp(48px,9vw,88px)',
          background: 'var(--accent1)', marginLeft: 8, verticalAlign: 'bottom',
          opacity: tick ? 1 : 0, transition: 'opacity 0.08s',
        }} />
      </h1>

      <p className="fade-up fade-up-3" style={{
        color: 'var(--muted)', fontSize: 13, lineHeight: 2.3,
        maxWidth: 480, margin: '0 auto 44px', letterSpacing: 0.3,
      }}>
        {HERO.tagline[0]}<br />
        {HERO.tagline[1]}<br />
        <span style={{ color: 'var(--text)' }}>{HERO.taglineHighlight}</span>
      </p>

      <div className="fade-up fade-up-4" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        {HERO.cta.map(btn => (
          <a key={btn.href} href={btn.href} style={{
            background:    btn.style === 'primary' ? 'var(--accent1)' : 'transparent',
            color:         btn.style === 'primary' ? '#fff' : 'var(--accent2)',
            border:        btn.style === 'primary' ? 'none' : '1px solid var(--accent2)',
            padding: '12px 30px', borderRadius: 3, fontSize: 12,
            letterSpacing: 2, textTransform: 'uppercase', textDecoration: 'none',
            fontFamily: 'var(--font-mono)', fontWeight: 700,
            transition: 'opacity 0.2s, transform 0.2s, background 0.2s',
            display: 'inline-block',
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              if (btn.style === 'secondary') e.currentTarget.style.background = 'rgba(0,212,170,0.1)';
              else e.currentTarget.style.opacity = '0.82';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.background = btn.style === 'primary' ? 'var(--accent1)' : 'transparent';
              e.currentTarget.style.opacity = '1';
            }}
          >{btn.label}</a>
        ))}
      </div>

      <div className="fade-up fade-up-5" style={{ display: 'flex', marginTop: 76, justifyContent: 'center' }}>
        {HERO.stats.map((s, i) => (
          <StatBox
            key={i}
            val={s.val}
            label={s.label}
            isNumeric={s.numeric}
            accentColor={STAT_ACCENTS[i % STAT_ACCENTS.length]}
            borderLeft={i === 0}
          />
        ))}
      </div>
    </section>
  );
}
