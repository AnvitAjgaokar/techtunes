# TechTunes 🎵
> Learn Git, Spring Boot, Docker and more through music. Built for the Mumbai commute.

---

## 📁 Project Structure

```
techtunes/
├── public/
│   └── index.html                  # HTML shell + Google Fonts
│
├── src/
│   ├── styles/
│   │   ├── globals.css             # CSS tokens, reset, body, scrollbar
│   │   └── animations.css          # All keyframes + hover/reveal classes
│   │
│   ├── hooks/
│   │   ├── useReveal.js            # Bidirectional IntersectionObserver (replays on scroll)
│   │   ├── useCountUp.js           # Animated number counter
│   │   └── useRateLimit.js         # Client-side form rate limiter (3/hour via sessionStorage)
│   │
│   ├── utils/
│   │   └── sanitize.js             # Input sanitization, email validation, form validator
│   │
│   ├── components/
│   │   ├── UI.jsx                  # Badge, Card, SectionTag — shared primitives
│   │   ├── Nav.jsx                 # Fixed nav with scroll-aware background
│   │   ├── Hero.jsx                # Hero with animated vinyl, stat countUp
│   │   ├── About.jsx               # Story section
│   │   ├── Goal.jsx                # Problem vs Solution
│   │   ├── Albums.jsx              # Album list with live/coming/planned status
│   │   ├── HowItWorks.jsx          # 4-step process grid
│   │   ├── Feedback.jsx            # Form with full security layer
│   │   └── Footer.jsx              # Footer
│   │
│   ├── App.js                      # Root — imports and composes all sections
│   └── index.js                    # ReactDOM entry point
│
├── vercel.json                     # Deploy config + security headers (CSP, XSS, etc.)
├── package.json
├── .gitignore
└── README.md
```

---

## 🔐 Security Features

### Feedback Form
| Layer | What it does |
|---|---|
| **Honeypot field** | Hidden input — bots fill it, real users don't. Submission silently rejected. |
| **Client rate limit** | Max 3 submissions per session (1hr window) via `useRateLimit` + sessionStorage |
| **Input sanitization** | Strips HTML tags, JS URIs, event handlers, angle brackets via `sanitizeText()` |
| **Email validation** | RFC 5322 regex pattern check |
| **Length limits** | Name: 80, Email: 254, Topic: 200, Message: 2000 chars — enforced at input level |
| **Control char check** | Rejects null bytes and control characters |
| **Field-level errors** | Inline validation messages per field before submission |
| **noValidate + custom** | Uses custom validation instead of browser's to control UX |

### Server / Vercel Headers (`vercel.json`)
| Header | Value |
|---|---|
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `X-XSS-Protection` | `1; mode=block` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Content-Security-Policy` | Whitelists only self, Formspree, Google Fonts |
| `Permissions-Policy` | Blocks camera, mic, geolocation |

---

## 🎬 Animation System

### Scroll Reveal (`useReveal` hook)
- Uses `IntersectionObserver` — adds `in-view` when element enters, **removes it when it exits**
- This means animations **replay every time** you scroll the element back into view
- Variants: `.reveal`, `.reveal-left`, `.reveal-right`, `.reveal-scale`
- Stagger: `.reveal-stagger` — children animate in sequence with delays

### Hover Animations (CSS classes)
| Class | Effect |
|---|---|
| `.hover-card` | Lift 5px + orange border glow |
| `.hover-card-teal` | Lift + teal glow variant |
| `.hover-card-purple` | Lift + purple glow variant |
| `.hover-album` | Slide right 6px + left accent stripe |
| `.hover-pill` | Pop up 3px + turn orange |
| `.hover-step` | Lift 6px + scale + emoji bounces |
| `.hover-row-red` | Slide right + deepen red bg |
| `.hover-row-teal` | Slide right + deepen teal bg |
| `.hover-stat` | Float up 4px |

---

## 🚀 Deploy to Vercel

### Step 1 — Formspree setup
1. Go to https://formspree.io → create account → New Form → add your email
2. Copy the Form ID (8 chars, e.g. `xyzabcde`)
3. Open `src/components/Feedback.jsx` line ~10:
   ```js
   const FORMSPREE_ID = 'mgolaqow'; // ← replace this
   ```

### Step 2 — Push to GitHub
```bash
git init && git add . && git commit -m "TechTunes v2" && git push
```

### Step 3 — Deploy
Go to vercel.com → New Project → select repo → Deploy.
Vercel auto-detects Create React App. No further config needed.

---

## 🛠 Local Dev
```bash
npm install && npm start
# → http://localhost:3000
```

---

## 🎨 Design Tokens
| Token | Value | Used for |
|---|---|---|
| `--accent1` | `#ff6b35` | Orange — CTAs, highlights |
| `--accent2` | `#00d4aa` | Teal — success, live |
| `--accent3` | `#7c5cbf` | Purple — planned |
| `--bg` | `#0a0a0f` | Page background |
| `--card` | `#12121a` | Cards |
| `--card-hover` | `#161622` | Card hover state |
| Font Display | Syne 800 | Headings |
| Font Mono | Space Mono | Body, code |

---

## ✏️ Updating Content (No Code Changes Needed)

All site content lives in one file:
```
src/data/siteConfig.js
```

### Common updates:

**New song published** — find the album in `ALBUMS_DATA.albums`, add `✓` to the song name:
```js
songs: ['git branch ✓', 'git commit ✓', 'git merge', ...]
```

**New album released** — add to `ALBUMS_DATA.albums`:
```js
{
  name: 'Linux Terminal', vol: 'Vol. 1', status: 'planned',
  accent: 'purple',  // 'orange' | 'teal' | 'purple'
  desc: 'Master the terminal one command at a time.',
  songs: ['ls', 'cd', 'grep', 'chmod', 'ssh'],
}
```

**Update stat bar** — change `HERO.stats`:
```js
{ val: '07', label: 'Songs Live', numeric: true },
```

**Add Spotify/Instagram link** — uncomment in `FOOTER.links`:
```js
links: [
  { label: 'Spotify',   href: 'https://open.spotify.com/...' },
  { label: 'Instagram', href: 'https://instagram.com/codebeats' },
],
```

**Change phase** — update `SITE`:
```js
version: 'v0.2',
phase:   'Beta',
```
