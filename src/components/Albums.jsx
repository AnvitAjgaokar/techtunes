import { SectionTag } from './UI';
import { useReveal } from '../hooks/useReveal';
import { ALBUMS_DATA } from '../data/siteConfig';

const ACCENT_MAP = {
  orange: 'var(--accent1)',
  teal:   'var(--accent2)',
  purple: 'var(--accent3)',
};

const STATUS_CONFIG = {
  live:    { bg: 'rgba(0,212,170,0.1)',  color: 'var(--accent2)', border: 'rgba(0,212,170,0.25)',  label: 'In Progress' },
  coming:  { bg: 'rgba(255,107,53,0.1)', color: 'var(--accent1)', border: 'rgba(255,107,53,0.25)', label: 'Coming Next' },
  planned: { bg: 'rgba(124,92,191,0.1)', color: 'var(--accent3)', border: 'rgba(124,92,191,0.25)', label: 'Planned' },
};

function AlbumRow({ album }) {
  const ref = useReveal();
  const color = ACCENT_MAP[album.accent] || ACCENT_MAP.orange;
  const sc = STATUS_CONFIG[album.status] || STATUS_CONFIG.planned;

  return (
    <div ref={ref} className="reveal hover-album" style={{
      background: 'var(--card)', border: '1px solid var(--border)',
      borderLeft: `3px solid ${color}`, borderRadius: 4, padding: '24px 28px',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color }}>{album.name}</span>
            <span style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 2 }}>{album.vol}</span>
          </div>
          <p style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.9, maxWidth: 440 }}>{album.desc}</p>
        </div>

        <span style={{
          fontSize: 10, letterSpacing: 2, textTransform: 'uppercase',
          padding: '4px 12px', borderRadius: 2, flexShrink: 0,
          background: sc.bg, color: sc.color,
          border: `1px solid ${sc.border}`,
          display: 'flex', alignItems: 'center', gap: 6, height: 'fit-content',
        }}>
          {album.status === 'live' && (
            <span className="live-dot" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent2)', display: 'inline-block' }} />
          )}
          {sc.label}
        </span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {album.songs.map((song, j) => (
          <span key={j} className="hover-pill" style={{
            fontSize: 11, padding: '5px 12px', borderRadius: 2,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border)',
            color: song.includes('✓') ? color : 'var(--muted)',
            fontFamily: 'var(--font-mono)',
          }}>{song}</span>
        ))}
      </div>
    </div>
  );
}

export default function Albums() {
  const introRef = useReveal();

  return (
    <section id="albums" style={{ paddingBottom: 80 }}>
      <SectionTag num={ALBUMS_DATA.section.num} title={ALBUMS_DATA.section.title} />

      <p ref={introRef} className="reveal" style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.1, marginBottom: 28, maxWidth: 560 }}>
        {ALBUMS_DATA.intro}
      </p>

      <div className="album-list" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {ALBUMS_DATA.albums.map((album, i) => <AlbumRow key={i} album={album} />)}
      </div>
    </section>
  );
}
