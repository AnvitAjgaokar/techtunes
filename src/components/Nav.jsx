import { useState, useEffect } from 'react';
import { NAV } from '../data/siteConfig';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(10,10,15,0.93)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'background 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease',
      padding: '0 32px',
    }}>
      <div style={{
        maxWidth: 860, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 60,
      }}>
        <span style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 20, letterSpacing: -1, color: 'var(--text)', cursor: 'default',
        }}>
          {NAV.logo[0]}<span style={{ color: 'var(--accent1)' }}>{NAV.logo[1]}</span>
        </span>

        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {NAV.links.map(link => (
            <a key={link.href} href={link.href} className="nav-link" style={{
              color: 'var(--muted)', fontSize: 11, letterSpacing: 2,
              textTransform: 'uppercase', textDecoration: 'none',
              transition: 'color 0.22s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent1)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
            >{link.label}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}
