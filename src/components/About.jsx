import { SectionTag, Card } from './UI';
import { useReveal } from '../hooks/useReveal';

export default function About() {
  const r1 = useReveal();
  const r2 = useReveal();
  const r3 = useReveal();

  return (
    <section id="about" style={{ paddingBottom: 80 }}>
      <SectionTag num="01" title="The Story" />

      {/* Main author card */}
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
            >🧑‍💻</div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, marginBottom: 4 }}>
                Built by a Mumbai commuter
              </div>
              <div style={{ fontSize: 11, color: 'var(--accent1)', letterSpacing: 2, marginBottom: 16 }}>
                CODEBEATS · CREATOR
              </div>
              <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.2 }}>
                I spend about an hour each way on the Mumbai local train. The crowd is intense —
                you can't open a book, you can't watch a video, you can barely hold your phone.
                But you can always plug in your earphones.
              </p>
              <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.2, marginTop: 12 }}>
                I wanted to learn and revise tech concepts during that dead time. So I thought —
                what if the concepts <span style={{ color: 'var(--text)' }}>were the music?</span>
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div ref={r2} className="reveal reveal-left">
          <Card accent="var(--accent2)" hoverClass="hover-card hover-card-teal">
            <div style={{ fontSize: 24, marginBottom: 14 }}>🤖</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 10 }}>Born from AI</div>
            <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.1 }}>
              This entire project — the concept, the scripts, the lyrics, the songs —
              was built using Claude AI. From a rough idea to a working song on Spotify.
              <span style={{ color: 'var(--accent2)', display: 'block', marginTop: 10 }}>
                Idea → Prompt → Script → Song → Upload.
              </span>
              No studio. No team. Just AI and a commute.
            </p>
          </Card>
        </div>
        <div ref={r3} className="reveal reveal-right">
          <Card accent="var(--accent3)" hoverClass="hover-card hover-card-purple">
            <div style={{ fontSize: 24, marginBottom: 14 }}>🌱</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 10 }}>Still an Idea Phase</div>
            <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.1 }}>
              TechTunes is raw, early, and honest. The first song is about
              <span style={{ color: 'var(--text)' }}> git branch</span> — one command,
              one song, one step. The vision is much bigger, but right now it's about
              proving the concept works and getting feedback from real developers.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
