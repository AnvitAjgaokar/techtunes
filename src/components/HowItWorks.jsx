import { SectionTag } from './UI';
import { useReveal } from '../hooks/useReveal';

const STEPS = [
  { n: '01', icon: '💡', title: 'Pick a command',       desc: 'Any tech command or concept — git branch, docker run, @RestController — becomes a song.' },
  { n: '02', icon: '🤖', title: 'AI writes the script', desc: "Claude AI turns the command's documentation into a phonetic, rhythmic teaching script." },
  { n: '03', icon: '🎵', title: 'AI generates the song',desc: 'The script goes into Suno AI which produces a full lo-fi hip-hop track at 65 BPM.' },
  { n: '04', icon: '🎧', title: 'You learn by listening',desc: 'Put it on during your commute. By the time you arrive, the command is in your head.' },
];

export default function HowItWorks() {
  const gridRef = useReveal();

  return (
    <section style={{ paddingBottom: 80 }}>
      <SectionTag num="04" title="How It Works" />

      <div ref={gridRef} className="reveal-stagger" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {STEPS.map((s, i) => (
          <div key={i} className="hover-step" style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 4, padding: '24px', position: 'relative', overflow: 'hidden',
          }}>
            {/* Ghost number */}
            <div style={{
              position: 'absolute', top: 10, right: 14,
              fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 800,
              color: 'rgba(255,107,53,0.05)', lineHeight: 1, userSelect: 'none',
            }}>{s.n}</div>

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
