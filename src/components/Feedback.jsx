import { useState } from 'react';
import { SectionTag } from './UI';
import { useReveal } from '../hooks/useReveal';
import { useRateLimit } from '../hooks/useRateLimit';
import { validateForm, sanitizeForm, LIMITS } from '../utils/sanitize';

const FORMSPREE_ID = 'mgolaqow'; // ← your Formspree form ID

const INFO_CARDS = [
  { icon: '🐛', title: 'Song feedback',  desc: "Too fast? Wrong pronunciation? Confusing lyric? Tell me exactly and I'll fix it." },
  { icon: '🎵', title: 'Topic requests', desc: 'Want songs about Kubernetes, React Hooks, or SQL queries? Request an album and if others vote for it, it gets built.' },
];

/* ── Character counter ── */
function CharCount({ value, max }) {
  const pct = value.length / max;
  const color = pct > 0.9 ? '#ff5555' : pct > 0.75 ? 'var(--accent1)' : 'var(--muted)';
  if (value.length === 0) return null;
  return (
    <span style={{ fontSize: 10, color, letterSpacing: 1, float: 'right' }}>
      {value.length}/{max}
    </span>
  );
}

/* ── Field error ── */
function FieldError({ msg }) {
  if (!msg) return null;
  return (
    <div style={{ fontSize: 11, color: '#ff7070', marginTop: 5, display: 'flex', alignItems: 'center', gap: 4 }}>
      ⚠ {msg}
    </div>
  );
}

export default function Feedback() {
  const EMPTY = { name: '', email: '', type: 'feedback', message: '', topic: '', _honeypot: '' };
  const [form, setForm]     = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | limited | bot
  const [errors, setErrors] = useState({});
  const [focused, setFocused] = useState(null);

  const { canSubmit, recordSubmission, getRemainingTime } = useRateLimit();

  const headerRef = useReveal();
  const cardsRef  = useReveal();
  const formRef   = useReveal();

  const handleChange = e => {
    const { name, value } = e.target;
    // Enforce max length silently at input level
    const limit = LIMITS[name]?.max;
    if (limit && value.length > limit) return;
    setForm(f => ({ ...f, [name]: value }));
    // Clear error for this field as user types
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ── Bot check (honeypot filled) ──
    if (form._honeypot) {
      setStatus('bot');
      return;
    }

    // ── Client-side rate limit ──
    if (!canSubmit()) {
      setStatus('limited');
      return;
    }

    // ── Validate ──
    const { valid, errors: errs } = validateForm(form);
    if (!valid) {
      setErrors(errs);
      return;
    }

    setStatus('sending');

    // ── Sanitize before sending ──
    const clean = sanitizeForm(form);

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name:    clean.name    || '(not provided)',
          email:   clean.email,
          type:    clean.type,
          message: clean.type === 'topic'
            ? `TOPIC REQUEST: ${clean.topic}${clean.message ? `\n\nExtra context: ${clean.message}` : ''}`
            : clean.message,
        }),
      });

      if (res.ok) {
        recordSubmission();
        setStatus('success');
        setForm(EMPTY);
        setErrors({});
      } else {
        const body = await res.json().catch(() => ({}));
        // Formspree returns 422 on their own validation failure
        setStatus(res.status === 422 ? 'invalid' : 'error');
        console.warn('Formspree error:', body);
      }
    } catch {
      setStatus('error');
    }
  };

  const inputStyle = (field) => ({
    width: '100%',
    background: errors[field] ? 'rgba(255,85,85,0.05)' : 'rgba(255,255,255,0.03)',
    border: `1px solid ${errors[field] ? 'rgba(255,85,85,0.4)' : focused === field ? 'var(--accent1)' : 'var(--border)'}`,
    borderRadius: 3, padding: '12px 16px',
    color: 'var(--text)', fontSize: 13,
    fontFamily: 'var(--font-mono)', outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s, background 0.2s',
    resize: 'vertical',
    boxShadow: focused === field && !errors[field] ? '0 0 0 3px rgba(255,107,53,0.08)' : 'none',
  });

  const mins = getRemainingTime();

  return (
    <section id="feedback" style={{ paddingBottom: 80 }}>
      <SectionTag num="05" title="Feedback & Topic Requests" />

      <p ref={headerRef} className="reveal" style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2.1, marginBottom: 28, maxWidth: 560 }}>
        TechTunes is shaped entirely by developers who use it.
        Tell me what's working, what isn't, or which topic you want turned into an album next.
        Every message goes directly to the creator.
      </p>

      {/* Info cards */}
      <div ref={cardsRef} className="reveal-stagger" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        {INFO_CARDS.map((c, i) => (
          <div key={i} className="hover-info" style={{
            background: 'rgba(255,107,53,0.04)', border: '1px solid rgba(255,107,53,0.15)',
            borderRadius: 3, padding: '16px 20px', display: 'flex', gap: 12,
          }}>
            <span style={{ fontSize: 20, flexShrink: 0 }}>{c.icon}</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, marginBottom: 5 }}>{c.title}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.85 }}>{c.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── SUCCESS STATE ── */}
      {status === 'success' && (
        <div style={{
          background: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.25)',
          borderRadius: 4, padding: '44px 32px', textAlign: 'center',
          animation: 'fadeUp 0.5s ease forwards',
        }}>
          <div style={{ fontSize: 44, marginBottom: 16 }}>🎵</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, marginBottom: 10, color: 'var(--accent2)' }}>
            Message received!
          </div>
          <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2 }}>
            Thanks for taking the time. Your feedback goes directly to the creator.<br />
            It genuinely helps shape what gets built next.
          </p>
          <button onClick={() => setStatus('idle')} style={{
            marginTop: 20, background: 'transparent', border: '1px solid var(--accent2)',
            color: 'var(--accent2)', padding: '10px 24px', borderRadius: 3,
            fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
            cursor: 'pointer', fontFamily: 'var(--font-mono)',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,212,170,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >Send Another</button>
        </div>
      )}

      {/* ── RATE LIMITED STATE ── */}
      {status === 'limited' && (
        <div style={{
          background: 'rgba(255,107,53,0.06)', border: '1px solid rgba(255,107,53,0.25)',
          borderRadius: 4, padding: '32px', textAlign: 'center',
        }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>⏱️</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--accent1)', marginBottom: 8 }}>
            Too many submissions
          </div>
          <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 2 }}>
            You've sent {3} messages this session.{mins ? ` Try again in ${mins} minute${mins !== 1 ? 's' : ''}.` : ''}
          </p>
          <button onClick={() => setStatus('idle')} style={{
            marginTop: 16, background: 'transparent', border: '1px solid var(--border)',
            color: 'var(--muted)', padding: '8px 20px', borderRadius: 3,
            fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
            cursor: 'pointer', fontFamily: 'var(--font-mono)',
          }}>Back</button>
        </div>
      )}

      {/* ── FORM ── */}
      {(status === 'idle' || status === 'sending' || status === 'error' || status === 'invalid') && (
        <div ref={formRef} className="reveal">
          <form onSubmit={handleSubmit} noValidate style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 4, padding: '32px',
          }}>

            {/* ── Honeypot (hidden from real users, bots fill it) ── */}
            <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
              <input
                name="_honeypot"
                value={form._honeypot}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {/* ── Type toggle ── */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--muted)', display: 'block', marginBottom: 10 }}>
                I want to —
              </label>
              <div style={{ display: 'flex', gap: 10 }}>
                {[
                  { val: 'feedback', label: '💬 Give feedback' },
                  { val: 'topic',    label: '🎵 Request a topic' },
                ].map(opt => (
                  <button key={opt.val} type="button"
                    onClick={() => { setForm(f => ({ ...f, type: opt.val })); setErrors({}); }}
                    style={{
                      padding: '9px 18px', borderRadius: 3, fontSize: 12,
                      fontFamily: 'var(--font-mono)', cursor: 'pointer',
                      transition: 'all 0.2s',
                      background: form.type === opt.val ? 'var(--accent1)' : 'transparent',
                      color:      form.type === opt.val ? '#fff' : 'var(--muted)',
                      border:     form.type === opt.val ? '1px solid var(--accent1)' : '1px solid var(--border)',
                      transform:  form.type === opt.val ? 'translateY(-1px)' : 'translateY(0)',
                    }}
                    onMouseEnter={e => { if (form.type !== opt.val) e.currentTarget.style.borderColor = 'rgba(255,107,53,0.4)'; }}
                    onMouseLeave={e => { if (form.type !== opt.val) e.currentTarget.style.borderColor = 'var(--border)'; }}
                  >{opt.label}</button>
                ))}
              </div>
            </div>

            {/* ── Name + Email ── */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ fontSize: 10, letterSpacing: 2, color: 'var(--muted)', display: 'block', marginBottom: 8, textTransform: 'uppercase' }}>
                  Name <CharCount value={form.name} max={LIMITS.name.max} />
                </label>
                <input name="name" value={form.name} onChange={handleChange}
                  placeholder="Your name" autoComplete="name"
                  onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                  style={inputStyle('name')} />
                <FieldError msg={errors.name} />
              </div>
              <div>
                <label style={{ fontSize: 10, letterSpacing: 2, color: 'var(--muted)', display: 'block', marginBottom: 8, textTransform: 'uppercase' }}>
                  Email <span style={{ color: 'var(--accent1)' }}>*</span>
                  <CharCount value={form.email} max={LIMITS.email.max} />
                </label>
                <input name="email" value={form.email} onChange={handleChange}
                  type="email" placeholder="your@email.com" autoComplete="email"
                  onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                  style={inputStyle('email')} />
                <FieldError msg={errors.email} />
              </div>
            </div>

            {/* ── Topic field ── */}
            {form.type === 'topic' && (
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 10, letterSpacing: 2, color: 'var(--muted)', display: 'block', marginBottom: 8, textTransform: 'uppercase' }}>
                  Topic / Technology <span style={{ color: 'var(--accent1)' }}>*</span>
                  <CharCount value={form.topic} max={LIMITS.topic.max} />
                </label>
                <input name="topic" value={form.topic} onChange={handleChange}
                  placeholder="e.g. Kubernetes, React Hooks, SQL Queries, Linux Commands..."
                  onFocus={() => setFocused('topic')} onBlur={() => setFocused(null)}
                  style={inputStyle('topic')} />
                <FieldError msg={errors.topic} />
              </div>
            )}

            {/* ── Feedback / extra message ── */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 10, letterSpacing: 2, color: 'var(--muted)', display: 'block', marginBottom: 8, textTransform: 'uppercase' }}>
                {form.type === 'feedback' ? <>Your Feedback <span style={{ color: 'var(--accent1)' }}>*</span></> : 'Anything else? (optional)'}
                <CharCount value={form.message} max={LIMITS.message.max} />
              </label>
              <textarea name="message" value={form.message} onChange={handleChange}
                rows={form.type === 'feedback' ? 5 : 3}
                placeholder={form.type === 'feedback'
                  ? "What's working? What isn't? What would make it better for your commute?"
                  : "Why this topic? Any specific commands you struggle with?"}
                onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
                style={inputStyle('message')} />
              <FieldError msg={errors.message} />
            </div>

            {/* ── Submit row ── */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <span style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.8 }}>
                  Sent directly to the creator. No spam, no newsletters.
                </span>
                {/* Security notice */}
                <div style={{ fontSize: 10, color: 'rgba(107,107,128,0.6)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span>🔒</span> Protected · Max 3 submissions per session
                </div>
              </div>
              <button type="submit" disabled={status === 'sending'} style={{
                background: status === 'sending' ? 'var(--border)' : 'var(--accent1)',
                color:  status === 'sending' ? 'var(--muted)' : '#fff',
                border: 'none', padding: '12px 30px', borderRadius: 3,
                fontSize: 12, letterSpacing: 2, textTransform: 'uppercase',
                cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                fontFamily: 'var(--font-mono)', fontWeight: 700,
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => { if (status !== 'sending') { e.currentTarget.style.opacity = '0.84'; e.currentTarget.style.transform = 'translateY(-2px)'; }}}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                {status === 'sending' ? 'Sending...' : 'Send →'}
              </button>
            </div>

            {/* ── Error banners ── */}
            {status === 'error' && (
              <div style={{ marginTop: 16, padding: '10px 14px', background: 'rgba(255,85,85,0.08)', border: '1px solid rgba(255,85,85,0.2)', borderRadius: 3, fontSize: 12, color: '#ff8888' }}>
                Something went wrong. Please try again in a moment.
              </div>
            )}
            {status === 'invalid' && (
              <div style={{ marginTop: 16, padding: '10px 14px', background: 'rgba(255,85,85,0.08)', border: '1px solid rgba(255,85,85,0.2)', borderRadius: 3, fontSize: 12, color: '#ff8888' }}>
                Your submission was rejected. Please check your inputs and try again.
              </div>
            )}
          </form>
        </div>
      )}
    </section>
  );
}
