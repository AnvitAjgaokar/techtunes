/**
 * ─────────────────────────────────────────────────────────
 *  siteConfig.js  —  TechTunes Data Layer
 *  
 *  This is the ONLY file you need to edit to update the site.
 *  The components are pure skeletons — they read everything
 *  from here. No code changes needed for content updates.
 * ─────────────────────────────────────────────────────────
 */

// ── SITE META ───────────────────────────────────────────
export const SITE = {
  name:        'TechTunes',
  tagline:     'Learn while you commute.',
  description: 'Tech education through music. One album at a time.',
  version:     'v0.1',
  phase:       'Idea Phase',
  artistName:  'CodeBeats',
  location:    'Mumbai',
};

// ── HERO ────────────────────────────────────────────────
export const HERO = {
  badge:    '🎵 Now Playing — Idea Phase',
  headline: ['TECH', 'TUNES'],           // line 1, line 2
  tagline:  [
    'What if you could learn Git, Spring Boot, Docker,',
    'and Linux — just by listening on your commute?',
  ],
  taglineHighlight: 'Tech education through music. One album at a time.',
  cta: [
    { label: 'Learn More',    href: '#about',    style: 'primary' },
    { label: 'Send Feedback', href: '#feedback', style: 'secondary' },
  ],
  // Update these as you publish more songs/albums
  stats: [
    { val: '01',  label: 'Songs Live',      numeric: true  },
    { val: 'Git', label: 'First Album',     numeric: false },
    { val: '75',  label: 'BPM',             numeric: true  },
    { val: '∞',   label: 'Topics Possible', numeric: false },
  ],
};

// ── ABOUT / STORY ────────────────────────────────────────
export const ABOUT = {
  section: { num: '01', title: 'The Story' },
  author: {
    emoji:    '🧑‍💻',
    name:     'Built by a Mumbai commuter',
    role:     'CODEBEATS · CREATOR',
    bio: [
      "I spend about an hour each way on the Mumbai local train. The crowd is intense — you can't open a book, you can't watch a video, you can barely hold your phone. But you can always plug in your earphones.",
      "I wanted to learn and revise tech concepts during that dead time. So I thought — what if the concepts were the music?",
    ],
    // The last sentence gets highlighted in white
    bioHighlight: 'were the music?',
  },
  cards: [
    {
      emoji: '🤖',
      title: 'Born from AI',
      accent: 'teal',
      body: "This entire project — the concept, the scripts, the lyrics, the songs — was built using Claude AI. From a rough idea to a working song on Spotify.",
      highlight: 'Idea → Prompt → Script → Song → Upload.',
      highlightNote: 'No studio. No team. Just AI and a commute.',
    },
    {
      emoji: '🌱',
      title: 'Still an Idea Phase',
      accent: 'purple',
      body: "TechTunes is raw, early, and honest. The first song is about git branch — one command, one song, one step. The vision is much bigger, but right now it's about proving the concept works and getting feedback from real developers.",
      // Wrap this word in white highlight
      bodyHighlight: 'git branch',
    },
  ],
};

// ── GOAL / PROBLEM & SOLUTION ────────────────────────────
export const GOAL = {
  section: { num: '02', title: 'The Problem & The Goal' },
  quote:   "Developers spend hours every day commuting. That time is almost entirely wasted on entertainment. What if it could be spent learning the tools they use every day?",
  // The second sentence of the quote gets highlighted
  quoteHighlight: "What if it could be spent learning the tools they use every day?",

  problems: [
    { icon: '🚂', title: 'No space to read',  desc: "Mumbai local at peak hour. You're packed in. No room to open a book or scroll a tutorial." },
    { icon: '📵', title: 'Videos need eyes',  desc: 'YouTube and Udemy require full attention. Looking at a screen while commuting is exhausting.' },
    { icon: '🧠', title: 'You forget fast',   desc: "You learn something at 9pm, by next morning it's gone. Revision is where learning actually sticks." },
    { icon: '⏱️', title: 'Wasted hours',      desc: "2 hours of commute per day. That's 40+ hours a month of learning time most developers lose." },
  ],

  solutions: [
    { icon: '🎵', title: 'Learn by listening', desc: 'Earphones in, eyes free. A song about git branch teaches the command through rhythm and repetition.' },
    { icon: '📀', title: 'Albums = Topics',    desc: 'Git is one album. Spring Boot is another. Each technology becomes a playlist you know inside out.' },
    { icon: '🔁', title: 'Built-in revision',  desc: 'Music is naturally repetitive. Every replay is a revision session. The chorus is your mnemonic.' },
    { icon: '🚀', title: 'Learn anywhere',     desc: 'Train, walk, gym, cooking. Any time your ears are free is now a learning session.' },
  ],
};

// ── ALBUMS ───────────────────────────────────────────────
// status options: 'live' | 'coming' | 'planned'
// accent options: 'orange' | 'teal' | 'purple'
// Mark a completed song with ✓ at the end of its name e.g. 'git branch ✓'
export const ALBUMS_DATA = {
  section: { num: '03', title: 'The Albums' },
  intro: 'Each technology becomes an album. Each command or concept becomes a song. The roadmap grows based on what developers actually need.',

  albums: [
    {
      name:   'Git Mastery',
      vol:    'Vol. 1',
      status: 'live',
      accent: 'orange',
      desc:   'Every core Git command as a song. Learn version control one track at a time.',
      songs:  [
        'git branch ✓',
        'git commit',
        'git merge',
        'git rebase',
        'git stash',
        'git log',
        'git remote',
      ],
    },
    {
      name:   'Spring Boot',
      vol:    'Vol. 1',
      status: 'coming',
      accent: 'teal',
      desc:   'Spring Boot fundamentals turned into a full listening experience.',
      songs:  [
        '@SpringBootApplication',
        '@RestController',
        'Dependency Injection',
        'application.properties',
        'Spring Data JPA',
        'Spring Security',
      ],
    },
    {
      name:   'Docker Deep Dive',
      vol:    'Vol. 1',
      status: 'planned',
      accent: 'purple',
      desc:   'Containerisation made memorable. From your first docker run to compose files.',
      songs:  [
        'docker run',
        'Dockerfile',
        'docker-compose',
        'Images vs Containers',
        'Docker networking',
        'Volumes',
      ],
    },
  ],
};

// ── HOW IT WORKS ─────────────────────────────────────────
export const HOW_IT_WORKS = {
  section: { num: '04', title: 'How It Works' },
  steps: [
    { icon: '💡', title: 'Pick a command',        desc: 'Any tech command or concept — git branch, docker run, @RestController — becomes a song.' },
    { icon: '🤖', title: 'AI writes the script',  desc: "Claude AI turns the command's documentation into a phonetic, rhythmic teaching script." },
    { icon: '🎵', title: 'AI generates the song', desc: 'The script goes into Suno AI which produces a full lo-fi hip-hop track at 65 BPM.' },
    { icon: '🎧', title: 'You learn by listening',desc: 'Put it on during your commute. By the time you arrive, the command is in your head.' },
  ],
};

// ── FEEDBACK ─────────────────────────────────────────────
export const FEEDBACK = {
  section:     { num: '05', title: 'Feedback & Topic Requests' },
  intro:       'TechTunes is shaped entirely by developers who use it. Tell me what\'s working, what isn\'t, or which topic you want turned into an album next. Every message goes directly to the creator.',
  formspreeId: 'mgolaqow',   // ← Replace with your Formspree form ID

  infoCards: [
    {
      icon:  '🐛',
      title: 'Song feedback',
      desc:  "Too fast? Wrong pronunciation? Confusing lyric? Tell me exactly and I'll fix it.",
    },
    {
      icon:  '🎵',
      title: 'Topic requests',
      desc:  'Want songs about Kubernetes, React Hooks, or SQL queries? Request an album and if others vote for it, it gets built.',
    },
  ],

  placeholders: {
    feedback: "What's working? What isn't? What would make it better for your commute?",
    topic:    'e.g. Kubernetes, React Hooks, SQL Queries, Linux Commands...',
    extra:    'Why this topic? Any specific commands you struggle with?',
  },

  successMessage: {
    emoji:   '🎵',
    title:   'Message received!',
    body:    'Thanks for taking the time. Your feedback goes directly to the creator. It genuinely helps shape what gets built next.',
    cta:     'Send Another',
  },

  security: {
    notice:         'Sent directly to the creator. No spam, no newsletters.',
    rateLimitNote:  'Protected · Max 3 submissions per session',
    maxPerSession:  3,
    windowMs:       60 * 60 * 1000, // 1 hour
  },
};

// ── FOOTER ───────────────────────────────────────────────
export const FOOTER = {
  tagline:   'LEARN ON THE LOCAL · MUMBAI',
  builtWith: 'Built with Claude AI · Songs on Suno AI',
  // Links to add later (e.g. Spotify, YouTube, Instagram)
  links: [
    // { label: 'Spotify', href: 'https://open.spotify.com/...' },
    // { label: 'Instagram', href: 'https://instagram.com/codebeats' },
  ],
};

// ── NAV ──────────────────────────────────────────────────
export const NAV = {
  logo: ['TECH', 'TUNES'],   // word1, word2 (word2 gets accent color)
  links: [
    { label: 'about',    href: '#about' },
    { label: 'goal',     href: '#goal' },
    { label: 'albums',   href: '#albums' },
    { label: 'feedback', href: '#feedback' },
  ],
};
