# TechTunes 🎵

> Learn Git, Spring Boot, Docker and more through music. Built for the Mumbai commute.

---

## 🚀 Deploy to Vercel (Step by Step)

### Step 1 — Set up Formspree (for the feedback form)

1. Go to **https://formspree.io** and create a free account
2. Click **New Form**
3. Enter **your email address** (where feedback should be sent)
4. Copy the **Form ID** — it looks like `xyzabcde`
5. Open `src/App.js` and find this line (around line 195):
   ```
   const res = await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
   ```
6. Replace `YOUR_FORMSPREE_ID` with your actual Form ID:
   ```
   const res = await fetch('https://formspree.io/f/xyzabcde', {
   ```

### Step 2 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial TechTunes website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/techtunes.git
git push -u origin main
```

### Step 3 — Deploy on Vercel

1. Go to **https://vercel.com** and sign in with GitHub
2. Click **Add New → Project**
3. Select your `techtunes` repository
4. Vercel auto-detects Create React App — no config needed
5. Click **Deploy**
6. Your site is live at `https://techtunes.vercel.app` (or your custom domain)

### Step 4 — Custom domain (optional)

1. In Vercel dashboard → your project → Settings → Domains
2. Add your custom domain (e.g. `techtunes.in`)

---

## 🛠 Local Development

```bash
npm install
npm start
```

Runs on http://localhost:3000

---

## 📁 Project Structure

```
techtunes/
├── public/
│   └── index.html
├── src/
│   ├── index.js       # Entry point
│   ├── index.css      # Global styles, CSS tokens
│   └── App.js         # Full single-page app
├── vercel.json        # Vercel deployment config
└── package.json
```

---

## ✏️ Things to Update Before Launch

| Location | What to change |
|---|---|
| `src/App.js` line ~195 | Replace `YOUR_FORMSPREE_ID` with your Formspree form ID |
| `src/App.js` Hero section | Update the stat "01 Song Live" as you publish more |
| `src/App.js` Albums section | Mark songs as `✓` as they go live |
| `public/index.html` | Add your Spotify link in meta tags once live |

---

## 🎨 Design System

| Token | Value | Used for |
|---|---|---|
| `--accent1` | `#ff6b35` | Orange — primary CTA, highlights |
| `--accent2` | `#00d4aa` | Teal — success, live status |
| `--accent3` | `#7c5cbf` | Purple — planned features |
| `--bg` | `#0a0a0f` | Page background |
| `--card` | `#12121a` | Card backgrounds |
| Font Display | Syne 800 | Headings |
| Font Mono | Space Mono | Body, code, UI |

---

Built with Claude AI · Songs generated with Suno AI
