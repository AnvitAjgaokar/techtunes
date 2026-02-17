import { useReveal } from '../hooks/useReveal';

export function Badge({ color = 'var(--accent1)', children }) {
  return (
    <span style={{
      display: 'inline-block',
      background: `${color}18`,
      border: `1px solid ${color}44`,
      color, fontSize: 10, letterSpacing: 3,
      textTransform: 'uppercase', padding: '5px 14px',
      borderRadius: 2, fontFamily: 'var(--font-mono)',
    }}>{children}</span>
  );
}

export function Card({ children, accent = 'var(--accent1)', hoverClass = 'hover-card', style = {} }) {
  return (
    <div className={hoverClass} style={{
      background: 'var(--card)',
      border: '1px solid var(--border)',
      borderTop: `2px solid ${accent}`,
      borderRadius: 4,
      padding: '24px 28px',
      ...style,
    }}>
      {children}
    </div>
  );
}

export function SectionTag({ num, title }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal" style={{
      display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32,
    }}>
      <span style={{
        fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 700,
        color: 'var(--accent1)', letterSpacing: 2, whiteSpace: 'nowrap',
      }}>{num} —</span>
      <span style={{
        fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, letterSpacing: -0.5,
      }}>{title}</span>
      <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
    </div>
  );
}
