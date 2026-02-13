import { useState, useEffect, useRef } from 'react';
import './index.css';

/* ─────────────────────────────────────────────
   REUSABLE COMPONENTS
───────────────────────────────────────────── */

function SectionTag({ num, title }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28
    }}>
      <span style={{
        fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 700,
        color: 'var(--accent1)', letterSpacing: 2, whiteSpace: 'nowrap'
      }}>{num} —</span>
      <span style={{
        fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, letterSpacing: -0.5
      }}>{title}</span>
      <span style={{ flex: 1, height: 1, background: 'var(--border)' }} />
    </div>
  );
}

function Badge({ color = 'var(--accent1)', bg, children }) {
  return (
    <span style={{
      display: 'inline-block',
      background: bg || `${color}18`,
      border: `1px solid ${color}44`,
      color,
      fontSize: 10,
      letterSpacing: 3,
      textTransform: 'uppercase',
      padding: '5px 14px',
      borderRadius: 2,
      fontFamily: 'var(--font-mono)',
    }}>{children}</span>
  );
}

function Card({ children, accent = 'var(--accent1)', style = {} }) {
  return (
    <div style={{
      background: 'var(--card)',
      border: '1px solid var(--border)',
      borderTop: `2px solid ${accent}`,
      borderRadius: 4,
      padding: '24px 28px',
      ...style
    }}>
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────
   NAV
───────────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(10,10,15,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all 0.3s ease',
      padding: '0 32px',
    }}>
      <div style={{
        maxWidth: 860, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 60,
      }}>
        <span style={{
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20,
          letterSpacing: -1, color: 'var(--text)'
        }}>
          TECH<span style={{ color: 'var(--accent1)' }}>TUNES</span>
        </span>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          {['about', 'goal', 'albums', 'feedback'].map(s => (
            <a key={s} href={`#${s}`} style={{
              color: 'var(--muted)', fontSize: 11, letterSpacing: 2,
              textTransform: 'uppercase', textDecoration: 'none',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = 'var(--accent1)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >{s}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero() {
  const [tick, setTick] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setTick(v => !v), 600);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ paddingTop: 140, paddingBottom: 100, textAlign: 'center', position: 'relative' }}>

      {/* Decorative vinyl */}
      <div style={{
        position: 'absolute', top: 80, right: -60,
        width: 220, height: 220, borderRadius: '50%',
        background: 'conic-gradient(from 0deg, #1a1a24, #22222e, #1a1a24, #12121a, #22222e, #1a1a24)',
        opacity: 0.35,
        animation: 'spin 12s linear infinite',
      }} />
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      <div style={{
        position: 'absolute', top: 165, right: 25,
        width: 50, height: 50, borderRadius: '50%',
        background: 'var(--bg)',
        border: '2px solid var(--border)',
        opacity: 0.4,
      }} />

      <div className="fade-up fade-up-1" style={{ marginBottom: 20 }}>
        <Badge>🎵 Now Playing — Idea Phase</Badge>
      </div>

      <h1 className="fade-up fade-up-2" style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(64px, 12vw, 120px)',
        fontWeight: 800,
        lineHeight: 0.88,
        letterSpacing: -4,
        marginBottom: 28,
      }}>
        TECH<br />
        <span style={{ color: 'var(--accent1)' }}>TUNES</span>
        <span style={{
          display: 'inline-block', width: 6, height: 'clamp(48px,9vw,90px)',
          background: 'var(--accent1)', marginLeft: 8, verticalAlign: 'bottom',
          opacity: tick ? 1 : 0, transition: 'opacity 0.1s',
        }} />
      </h1>

      <p className="fade-up fade-up-3" style={{
        color: 'var(--muted)', fontSize: 13, lineHeight: 2.2,
        maxWidth: 480, margin: '0 auto 40px', letterSpacing: 0.3,
      }}>
        What if you could learn Git, Spring Boot, Docker,<br />
        and Linux — just by listening on your commute?<br />
        <span style={{ color: 'var(--text)' }}>Tech education through music. One album at a time.</span>
      </p>

      <div className="fade-up fade-up-4" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href="#about" style={{
          background: 'var(--accent1)', color: '#fff',
          padding: '11px 28px', borderRadius: 3, fontSize: 12,
          letterSpacing: 2, textTransform: 'uppercase', textDecoration: 'none',
          fontFamily: 'var(--font-mono)', fontWeight: 700,
          transition: 'opacity 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >Learn More</a>
        <a href="#feedback" style={{
          background: 'transparent', color: 'var(--accent2)',
          padding: '11px 28px', borderRadius: 3, fontSize: 12,
          letterSpacing: 2, textTransform: 'uppercase', textDecoration: 'none',
          fontFamily: 'var(--font-mono)', fontWeight: 700,
          border: '1px solid var(--accent2)',
          transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,212,170,0.08)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
        >Send Feedback</a>
      </div>

      {/* Stat bar */}
      <div className="fade-up fade-up-5" style={{
        display: 'flex', gap: 0, marginTop: 72, justifyContent: 'center',
      }}>
        {[
          { val: '01', label: 'Song Live' },
          { val: 'Git', label: 'First Album' },
          { val: '65', label: 'BPM' },
          { val: '∞', label: 'Topics Possible' },
        ].map((s, i) => (
          <div key={i} style={{
            flex: 1, maxWidth: 160,
            padding: '20px 0',
            borderLeft: i === 0 ? '1px solid var(--border)' : 'none',
            borderRight: '1px solid var(--border)',
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
            textAlign: 'center',
            background: 'rgba(255,255,255,0.01)',
          }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800,
              color: i % 2 === 0 ? 'var(--accent1)' : 'var(--accent2)',
              letterSpacing: -1, marginBottom: 4,
            }}>{s.val}</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 2, textTransform: 'uppercase' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   ABOUT
───────────────────────────────────────────── */
function About() {
  return (
    <section id="about" style={{ paddingBottom: 80 }}>
      <SectionTag num="01" title="The Story" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card accent="var(--accent1)" style={{ gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, var(--accent1), var(--accent3))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 26,
            }}>🧑‍💻</div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800,
                marginBottom: 4,
              }}>Built by a Mumbai commuter</div>
              <div style={{ fontSize: 11, color: 'var(--accent1)', letterSpacing: 2, marginBottom: 14 }}>
                CODEBEATS · CREATOR
              </div>
              <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.1 }}>
                I spend about an hour each way on the Mumbai local train. The crowd is intense —
                you can't open a book, you can't watch a video, you can barely hold your phone.
                But you can always plug in your earphones.
              </p>
              <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.1, marginTop: 12 }}>
                I wanted to learn and revise tech concepts during that dead time. So I thought —
                what if the concepts <span style={{ color: 'var(--text)' }}>were the music?</span>
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card accent="var(--accent2)">
          <div style={{ fontSize: 22, marginBottom: 12 }}>🤖</div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 10
          }}>Born from AI</div>
          <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2 }}>
            This entire project — the concept, the scripts, the lyrics, the songs —
            was built using Claude AI. From a rough idea scribbled mentally on the train,
            to a working song on Spotify.
            <span style={{ color: 'var(--accent2)', display: 'block', marginTop: 10 }}>
              Idea → Prompt → Script → Song → Upload.
            </span>
            No studio. No team. Just AI and a commute.
          </p>
        </Card>

        <Card accent="var(--accent3)">
          <div style={{ fontSize: 22, marginBottom: 12 }}>🌱</div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 10
          }}>Still an Idea Phase</div>
          <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2 }}>
            TechTunes is raw, early, and honest. The first song is about
            <span style={{ color: 'var(--text)' }}> git branch</span> — one command,
            one song, one step. The vision is much bigger, but right now it's about
            proving the concept works and getting real feedback from real developers.
          </p>
        </Card>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PROBLEM / GOAL
───────────────────────────────────────────── */
function Goal() {
  const problems = [
    { icon: '🚂', title: 'No space to read', desc: 'Mumbai local at peak hour. You\'re packed in. No room to open a book or scroll a tutorial.' },
    { icon: '📵', title: 'Videos need eyes', desc: 'YouTube and Udemy need your full attention. Looking at a screen while commuting is exhausting and impractical.' },
    { icon: '🧠', title: 'You forget fast', desc: 'You learn something at 9pm, and by the next morning it\'s gone. Revision is where learning actually sticks.' },
    { icon: '⏱️', title: 'Wasted hours', desc: '2 hours of commute every day. That\'s 40+ hours a month of learning time most developers simply lose.' },
  ];

  const solutions = [
    { icon: '🎵', title: 'Learn by listening', desc: 'Earphones in, eyes free. A song about git branch teaches you the command through rhythm and repetition.' },
    { icon: '📀', title: 'Albums = Topics', desc: 'Git is one album. Spring Boot is another. Docker, Linux, React — each becomes a playlist you know inside out.' },
    { icon: '🔁', title: 'Built-in revision', desc: 'Music is naturally repetitive. Every replay is a revision session. The chorus is a mnemonic.' },
    { icon: '🚀', title: 'Learn anywhere', desc: 'Train, walk, gym, cooking. Any time your ears are free is now a learning session.' },
  ];

  return (
    <section id="goal" style={{ paddingBottom: 80 }}>
      <SectionTag num="02" title="The Problem & The Goal" />

      <div style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: 4, padding: '28px 32px', marginBottom: 20,
      }}>
        <p style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(16px, 2.5vw, 22px)',
          fontWeight: 700, lineHeight: 1.6, color: 'var(--text)',
        }}>
          "Developers spend hours every day commuting. That time is almost entirely wasted on entertainment.
          <span style={{ color: 'var(--accent1)' }}> What if it could be spent learning the tools they use every day?"</span>
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div>
          <div style={{
            fontSize: 10, letterSpacing: 3, textTransform: 'uppercase',
            color: '#ff5555', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8
          }}>
            <span style={{ width: 20, height: 1, background: '#ff5555', display: 'inline-block' }} />
            The Problem
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {problems.map((p, i) => (
              <div key={i} style={{
                background: 'rgba(255,85,85,0.04)', border: '1px solid rgba(255,85,85,0.15)',
                borderRadius: 3, padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{p.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{p.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.8 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{
            fontSize: 10, letterSpacing: 3, textTransform: 'uppercase',
            color: 'var(--accent2)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8
          }}>
            <span style={{ width: 20, height: 1, background: 'var(--accent2)', display: 'inline-block' }} />
            TechTunes Solves It
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {solutions.map((s, i) => (
              <div key={i} style={{
                background: 'rgba(0,212,170,0.04)', border: '1px solid rgba(0,212,170,0.15)',
                borderRadius: 3, padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{s.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{s.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.8 }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   ALBUMS
───────────────────────────────────────────── */
function Albums() {
  const albums = [
    {
      name: 'Git Mastery', vol: 'Vol. 1', status: 'live',
      color: 'var(--accent1)',
      songs: ['git branch ✓', 'git commit', 'git merge', 'git rebase', 'git stash', 'git log', 'git remote'],
      desc: 'Every core Git command as a song. Learn your way through version control one track at a time.'
    },
    {
      name: 'Spring Boot', vol: 'Vol. 1', status: 'coming',
      color: 'var(--accent2)',
      songs: ['@SpringBootApplication', '@RestController', 'Dependency Injection', 'application.properties', 'Spring Data JPA', 'Spring Security basics'],
      desc: 'Spring Boot fundamentals turned into a full listening experience.'
    },
    {
      name: 'Docker Deep Dive', vol: 'Vol. 1', status: 'planned',
      color: 'var(--accent3)',
      songs: ['docker run', 'Dockerfile', 'docker-compose', 'Images vs Containers', 'Docker networking', 'Volumes'],
      desc: 'Containerisation made memorable. From your first docker run to compose files.'
    },
  ];

  return (
    <section id="albums" style={{ paddingBottom: 80 }}>
      <SectionTag num="03" title="The Albums" />

      <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.1, marginBottom: 28, maxWidth: 560 }}>
        Each technology becomes an album. Each command or concept becomes a song.
        The roadmap grows based on what developers actually need.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {albums.map((album, i) => (
          <div key={i} style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderLeft: `3px solid ${album.color}`, borderRadius: 4,
            padding: '24px 28px',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <span style={{
                    fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800,
                    color: album.color
                  }}>{album.name}</span>
                  <span style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 2 }}>{album.vol}</span>
                </div>
                <p style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.9, maxWidth: 440 }}>{album.desc}</p>
              </div>
              <span style={{
                fontSize: 10, letterSpacing: 2, textTransform: 'uppercase',
                padding: '4px 12px', borderRadius: 2,
                background: album.status === 'live' ? 'rgba(0,212,170,0.1)' : album.status === 'coming' ? 'rgba(255,107,53,0.1)' : 'rgba(124,92,191,0.1)',
                color: album.status === 'live' ? 'var(--accent2)' : album.status === 'coming' ? 'var(--accent1)' : 'var(--accent3)',
                border: `1px solid ${album.status === 'live' ? 'rgba(0,212,170,0.25)' : album.status === 'coming' ? 'rgba(255,107,53,0.25)' : 'rgba(124,92,191,0.25)'}`,
                flexShrink: 0,
                display: 'flex', alignItems: 'center', gap: 6, height: 'fit-content',
              }}>
                {album.status === 'live' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent2)', display: 'inline-block', animation: 'pulse 1.5s ease-in-out infinite' }} />}
                {album.status === 'live' ? 'In Progress' : album.status === 'coming' ? 'Coming Next' : 'Planned'}
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {album.songs.map((song, j) => (
                <span key={j} style={{
                  fontSize: 11, padding: '5px 12px', borderRadius: 2,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border)',
                  color: song.includes('✓') ? album.color : 'var(--muted)',
                  fontFamily: 'var(--font-mono)',
                }}>
                  {song}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   HOW IT WORKS
───────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    { n: '01', icon: '💡', title: 'Pick a command', desc: 'Any tech command or concept — git branch, docker run, @RestController — becomes a song.' },
    { n: '02', icon: '🤖', title: 'AI writes the script', desc: 'Claude AI turns the command\'s documentation into a phonetic, rhythmic teaching script.' },
    { n: '03', icon: '🎵', title: 'AI generates the song', desc: 'The script goes into Suno AI which produces a full lo-fi hip-hop track at 65 BPM.' },
    { n: '04', icon: '🎧', title: 'You learn by listening', desc: 'Put it on during your commute. By the time you arrive, the command is in your head.' },
  ];

  return (
    <section style={{ paddingBottom: 80 }}>
      <SectionTag num="04" title="How It Works" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {steps.map((s, i) => (
          <div key={i} style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 4, padding: '22px 24px', position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 12, right: 16,
              fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800,
              color: 'rgba(255,107,53,0.06)', lineHeight: 1,
            }}>{s.n}</div>
            <div style={{ fontSize: 22, marginBottom: 10 }}>{s.icon}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{s.title}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.9 }}>{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FEEDBACK FORM
───────────────────────────────────────────── */
function Feedback() {
  const [form, setForm] = useState({ name: '', email: '', type: 'feedback', message: '', topic: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [focused, setFocused] = useState(null);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // ── REPLACE THE FORMSPREE ID BELOW ──
      // 1. Go to https://formspree.io and create a free account
      // 2. Create a new form and add YOUR email address
      // 3. Copy the form ID (looks like: xyzabcde)
      // 4. Replace YOUR_FORMSPREE_ID below with it
      const res = await fetch('https://formspree.io/f/mgolaqow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          type: form.type,
          message: form.type === 'topic' ? `TOPIC REQUEST: ${form.topic}` : form.message,
        }),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', type: 'feedback', message: '', topic: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputStyle = (field) => ({
    width: '100%', background: 'rgba(255,255,255,0.03)',
    border: `1px solid ${focused === field ? 'var(--accent1)' : 'var(--border)'}`,
    borderRadius: 3, padding: '12px 16px',
    color: 'var(--text)', fontSize: 13,
    fontFamily: 'var(--font-mono)',
    outline: 'none', transition: 'border-color 0.2s',
    resize: 'vertical',
  });

  return (
    <section id="feedback" style={{ paddingBottom: 80 }}>
      <SectionTag num="05" title="Feedback & Topic Requests" />

      <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.1, marginBottom: 28, maxWidth: 560 }}>
        TechTunes is shaped entirely by developers who use it.
        Tell me what's working, what isn't, or which topic you want turned into an album next.
        Every message goes directly to the creator.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        {[
          { icon: '🐛', title: 'Song feedback', desc: 'Too fast? Wrong pronunciation? Confusing lyric? Tell me exactly and I\'ll fix it.' },
          { icon: '🎵', title: 'Topic requests', desc: 'Want songs about Kubernetes, React Hooks, or SQL queries? Request an album and if others agree, it gets built.' },
        ].map((c, i) => (
          <div key={i} style={{
            background: 'rgba(255,107,53,0.04)', border: '1px solid rgba(255,107,53,0.15)',
            borderRadius: 3, padding: '16px 20px', display: 'flex', gap: 12,
          }}>
            <span style={{ fontSize: 20, flexShrink: 0 }}>{c.icon}</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, marginBottom: 5 }}>{c.title}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.8 }}>{c.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {status === 'success' ? (
        <div style={{
          background: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.25)',
          borderRadius: 4, padding: '40px 32px', textAlign: 'center',
        }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>🎵</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, marginBottom: 10, color: 'var(--accent2)' }}>
            Message received!
          </div>
          <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2 }}>
            Thanks for taking the time. Your feedback goes directly to the creator.<br />
            It genuinely helps shape what gets built next.
          </p>
          <button onClick={() => setStatus('idle')} style={{
            marginTop: 20, background: 'transparent', border: '1px solid var(--accent2)',
            color: 'var(--accent2)', padding: '9px 22px', borderRadius: 3,
            fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
            cursor: 'pointer', fontFamily: 'var(--font-mono)',
          }}>Send Another</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{
          background: 'var(--card)', border: '1px solid var(--border)',
          borderRadius: 4, padding: '32px',
        }}>
          {/* Type toggle */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: 10 }}>
              I want to —
            </label>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { val: 'feedback', label: '💬 Give feedback' },
                { val: 'topic', label: '🎵 Request a topic' },
              ].map(opt => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, type: opt.val }))}
                  style={{
                    padding: '9px 18px', borderRadius: 3, fontSize: 12,
                    fontFamily: 'var(--font-mono)', cursor: 'pointer',
                    transition: 'all 0.2s',
                    background: form.type === opt.val ? 'var(--accent1)' : 'transparent',
                    color: form.type === opt.val ? '#fff' : 'var(--muted)',
                    border: form.type === opt.val ? '1px solid var(--accent1)' : '1px solid var(--border)',
                  }}
                >{opt.label}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 10, letterSpacing: 2, color: 'var(--muted)', display: 'block', marginBottom: 8, textTransform: 'uppercase' }}>Name</label>
              <input
                name="name" value={form.name} onChange={handleChange}
                placeholder="Your name"
                onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                style={inputStyle('name')}
              />
            </div>
            <div>
              <label style={{ fontSize: 10, letterSpacing: 2, color: 'var(--muted)', display: 'block', marginBottom: 8, textTransform: 'uppercase' }}>Email <span style={{ color: 'var(--accent1)' }}>*</span></label>
              <input
                name="email" value={form.email} onChange={handleChange}
                type="email" placeholder="your@email.com" required
                onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                style={inputStyle('email')}
              />
            </div>
          </div>

          {form.type === 'topic' ? (
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 10, letterSpacing: 2, color: 'var(--muted)', display: 'block', marginBottom: 8, textTransform: 'uppercase' }}>
                Topic / Technology you want <span style={{ color: 'var(--accent1)' }}>*</span>
              </label>
              <input
                name="topic" value={form.topic} onChange={handleChange}
                placeholder="e.g. Kubernetes, React Hooks, SQL Queries, Linux Commands..."
                required
                onFocus={() => setFocused('topic')} onBlur={() => setFocused(null)}
                style={inputStyle('topic')}
              />
            </div>
          ) : (
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 10, letterSpacing: 2, color: 'var(--muted)', display: 'block', marginBottom: 8, textTransform: 'uppercase' }}>
                Your Feedback <span style={{ color: 'var(--accent1)' }}>*</span>
              </label>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                rows={5} required
                placeholder="What's working? What isn't? What would make it better for your commute?"
                onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
                style={inputStyle('message')}
              />
            </div>
          )}

          {form.type === 'topic' && (
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 10, letterSpacing: 2, color: 'var(--muted)', display: 'block', marginBottom: 8, textTransform: 'uppercase' }}>
                Anything else?
              </label>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                rows={3}
                placeholder="Why this topic? Any specific commands you struggle with? (optional)"
                onFocus={() => setFocused('message2')} onBlur={() => setFocused(null)}
                style={inputStyle('message2')}
              />
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <span style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.8 }}>
              Sent directly to the creator. No spam, no newsletters.
            </span>
            <button
              type="submit"
              disabled={status === 'sending'}
              style={{
                background: status === 'sending' ? 'var(--border)' : 'var(--accent1)',
                color: status === 'sending' ? 'var(--muted)' : '#fff',
                border: 'none', padding: '12px 28px', borderRadius: 3,
                fontSize: 12, letterSpacing: 2, textTransform: 'uppercase',
                cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                fontFamily: 'var(--font-mono)', fontWeight: 700,
                transition: 'all 0.2s',
              }}
            >
              {status === 'sending' ? 'Sending...' : 'Send →'}
            </button>
          </div>

          {status === 'error' && (
            <div style={{
              marginTop: 16, padding: '10px 14px', background: 'rgba(255,85,85,0.08)',
              border: '1px solid rgba(255,85,85,0.2)', borderRadius: 3,
              fontSize: 12, color: '#ff8888',
            }}>
              Something went wrong. Please try again or email directly.
            </div>
          )}
        </form>
      )}
    </section>
  );
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      paddingTop: 40, paddingBottom: 40,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexWrap: 'wrap', gap: 16,
    }}>
      <div>
        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18,
          letterSpacing: -1, marginBottom: 4,
        }}>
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

/* ─────────────────────────────────────────────
   APP
───────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Nav />
      <div className="page">
        <Hero />
        <About />
        <Goal />
        <Albums />
        <HowItWorks />
        <Feedback />
        <Footer />
      </div>
    </>
  );
}
