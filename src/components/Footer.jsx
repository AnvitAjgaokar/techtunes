import { useReveal } from '../hooks/useReveal';
import { FOOTER, SITE } from '../data/siteConfig';
import { NAV } from '../data/siteConfig';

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
          {NAV.logo[0]}<span style={{ color: 'var(--accent1)' }}>{NAV.logo[1]}</span>
        </div>
        <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 2 }}>
          {FOOTER.tagline}
        </div>
        {/* Render links if any are defined */}
        {FOOTER.links.length > 0 && (
          <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
            {FOOTER.links.map(link => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" style={{
                fontSize: 11, color: 'var(--muted)', letterSpacing: 1,
                textDecoration: 'none', transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent1)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
              >{link.label}</a>
            ))}
          </div>
        )}
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 1, lineHeight: 2 }}>
          {FOOTER.builtWith}<br />
          <span style={{ color: 'var(--accent2)' }}>{SITE.phase} — {SITE.version}</span>
        </div>
      </div>
    </footer>
  );
}
