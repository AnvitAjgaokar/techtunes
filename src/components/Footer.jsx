import { useReveal } from '../hooks/useReveal';

export default function Footer() {
  const ref = useReveal();
  return (
    <footer ref={ref} className="reveal" style={{
      borderTop: '1px solid var(--border)',
      paddingTop: 40, paddingBottom: 40,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexWrap: 'wrap', gap: 16,
    }}>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, letterSpacing: -1, marginBottom: 4 }}>
          TECH<span style={{ color: 'var(--accent1)' }}>TUNES</span>
        </div>
        <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 2 }}>
          LEARN ON THE LOCAL · MUMBAI
        </div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 1, lineHeight: 2 }}>
          Built with Claude AI · Songs on Suno AI<br />
          <span style={{ color: 'var(--accent2)' }}>Idea Phase — v0.1</span>
        </div>
      </div>
    </footer>
  );
}
