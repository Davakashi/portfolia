# Handoff: Davaajargal Tumurtogoo — Developer Portfolio

## Overview
A single-page personal portfolio for a full-stack / DevOps developer from Ulaanbaatar. Primary audience: employers and recruiters hiring for full-time Frontend, Full-Stack or DevOps roles. Dark "code editor meets sci-fi" aesthetic by default, light theme optional. Fully responsive.

## About the Design Files
`Portfolio v2.dc.html` is a **design reference built in HTML** — a working prototype that shows the intended look, copy, motion and behavior. It is **not production code to copy**. Recreate it in a real codebase.

**Recommended stack** (matches the owner's own skills): Next.js (App Router) + TypeScript + Tailwind CSS, deployed on Vercel. Motion can be done with CSS + small hooks (IntersectionObserver, requestAnimationFrame); Framer Motion is fine if preferred. Keep all content in a typed `data/` module (projects, experience, skills) so it's easy to edit.

Open the HTML file in a browser to see it running (keep `support.js`, `image-slot.js` and `assets/` next to it). `image-slot.js` is a prototyping-only drag-and-drop image placeholder — replace with `next/image`.

## Fidelity
**High-fidelity.** Colors, type, spacing, copy, and animation timings are final. Recreate pixel-perfectly.

---

## Design Tokens

### Colors — dark (default)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0A0E17` | page background |
| `--bg2` | `#111827` | solid surfaces (modal, step badges, selects) |
| `--card` | `rgba(17,24,39,.55)` | glass cards (+ `backdrop-filter: blur(18px)`) |
| `--card2` | `rgba(17,24,39,.85)` | denser glass (badges, palette, mobile menu) |
| `--line` | `rgba(148,163,184,.14)` | hairline borders |
| `--line2` | `rgba(148,163,184,.28)` | stronger borders, inputs |
| `--chip` | `rgba(148,163,184,.06)` | chip / input fill |
| `--text` | `#E5E7EB` | primary text |
| `--muted` | `#9CA3AF` | secondary text |
| `--cyan` | `#00E5FF` | primary accent |
| `--violet` | `#7C3AED` | secondary accent (gradients) |
| `--green` | `#22C55E` | availability / terminal / success |
| `--glow` | `rgba(0,229,255,.35)` | glow shadows |
| `--glow2` | `rgba(0,229,255,.09)` | tinted fills |
| `--glowline` | `rgba(0,229,255,.5)` | hover borders |
| `--grid` | `rgba(148,163,184,.07)` | background grid lines |
| `--on` | `#0A0E17` | text on gradient fill |
| `--orb1` / `--orb2` | `rgba(0,229,255,.16)` / `rgba(124,58,237,.22)` | blurred glow orbs |

### Colors — light
`--bg #F4F6FB`, `--bg2 #FFFFFF`, `--card rgba(255,255,255,.66)`, `--card2 rgba(255,255,255,.92)`, `--line rgba(15,23,42,.10)`, `--line2 rgba(15,23,42,.22)`, `--chip rgba(15,23,42,.04)`, `--text #0B1220`, `--muted #4B5563`, `--cyan #0891B2`, `--violet #6D28D9`, `--green #16A34A`, `--glow rgba(8,145,178,.28)`, `--glow2 rgba(8,145,178,.08)`, `--glowline rgba(8,145,178,.45)`, `--grid rgba(15,23,42,.06)`, `--on #FFFFFF`, `--orb1 rgba(8,145,178,.14)`, `--orb2 rgba(109,40,217,.12)`.

Theme is set via `html[data-theme="dark|light"]`, persisted in `localStorage['dv-theme']`.

### Gradient
`--grad: linear-gradient(90deg, var(--cyan), var(--violet))` — used for gradient text (`background-clip:text`), primary button fill, progress bar, timeline fill, active segments.

### Typography
- Display / headings: **Space Grotesk** 500–700
- Body: **Inter** 400–600, 16px / 1.6
- Mono (labels, tags, terminal, buttons): **JetBrains Mono** 400–500

| Element | Size | Weight | Line-height | Tracking |
|---|---|---|---|---|
| Hero name (2 lines) | `clamp(42px, 6.4vw, 88px)` | 600 | .98 | -.05em |
| Section H2 | `clamp(34px, 4.6vw, 56px)` | 600 | 1.04 | -.035em |
| Contact H2 | `clamp(38px, 5.4vw, 68px)` | 600 | 1 | -.04em |
| Hero tagline | `clamp(20px, 2.2vw, 26px)` | 400 | 1.35 | -.015em |
| Card H3 (project) | 28px | 600 | 1.1 | -.03em |
| Timeline H3 | 24px | 600 | 1.2 | -.02em |
| Section label (mono) | 13px | 400 | — | .04em, cyan |
| Body copy | 15–17px | 400 | 1.6 | — |
| Chips | 12–13px mono | 400 | — | — |

### Radii / spacing / shadows
- Radii: chips 6–8px, buttons/inputs 10–12px, small cards 14–16px, cards 20–22px, modal 24px, pills 999px.
- Container: `max-width: 1200px`, side padding `clamp(20px, 5vw, 40px)`.
- Section padding: `clamp(80px, 10vw, 140px) 0`.
- Card shadow: `0 24px 60px -28px rgba(0,0,0,.7)`; hover adds `0 0 0 1px var(--glowline), 0 30px 80px -30px var(--glow)`.

### Breakpoints
- `≤1040px`: desktop nav links, ⌘K button, "hire_me()" button and hero ⌘K hint hidden → hamburger + fullscreen menu.
- `≤1359px`: right-side section rail hidden.
- Grids use `repeat(auto-fit, minmax(min(100%, Npx), 1fr))` so they collapse to one column naturally.

---

## Global Layers
1. **Ambient background** (fixed, behind everything): 64px grid lines masked by a top radial ellipse, drifting diagonally (`drift` 24s linear infinite); three blurred orbs (cyan/violet, `filter: blur(110–120px)`, floating 22–30s); SVG fractal-noise overlay at 5% opacity, `mix-blend-mode: overlay`.
2. **Scroll progress bar**: fixed top, 2px, gradient, `scaleX(scrollY / maxScroll)`, cyan glow.
3. **Custom cursor** (pointer:fine only, toggleable): 6px cyan dot following exactly + 32px ring lerped at 0.18/frame. Ring grows to 56px over links/buttons, to 92px with "open" label over project cards. Native cursor hidden while active.
4. **Section rail** (≥1360px): fixed right 24px, vertically centered. 7 items (top, about, skills, projects, experience, education, contact). Each = mono label + 2px bar (14px → 34px cyan with glow when active; label only on hover).
5. **Intro** (once, ~1.5s): fullscreen bg, "D" glyph stroke draws (0.6s), fills, `<` `/>` brackets slide in, gradient loader bar; fades out at 1.1s.

## Screens / Sections

### Nav (fixed, floating)
Glass bar, max 1200px, 60px tall, radius 16px, 14px from top. Left: gradient "D" glyph + `davakashi.dev` (mono 14px). Center: mono links `about · skills · projects · experience · contact` with active dot. Right: ⌘K button (search icon + kbd chip), theme toggle (sun/moon, 40×40), outlined `hire_me()` button with left→right gradient fill on hover.

### 00 Hero (`#top`, min-height 100svh)
Two columns (`minmax(440px,1fr)` auto-fit).
- **Left**: availability pill (green pinging dot, "Open to full-time roles") → mono `> hello, world. I'm` → name "Davaajargal / Tumurtogoo." (letters animate in one by one: `translateY(.45em) rotate(6deg) blur(10px)` → none, .8s, 40ms stagger) → typewriter line `~/ ` + gradient text cycling "Full-Stack Developer" / "Go & Next.js Engineer" / "DevOps Enthusiast" with blinking cyan caret → tagline word-by-word: "I build **web apps** and the pipelines that ship them." ("web apps" cyan, the rest muted) → buttons "View projects →" (primary, cyan outline, gradient fill on hover, magnetic) and "Download CV" (secondary) → meta row: location pin "Ulaanbaatar, Mongolia", `lang: mn, en`, `tz: UTC+8`, `press ⌘K to jump anywhere` (desktop).
- **Right**: glass frame (radius 26px) holding the 4:5 profile photo `assets/profile.jpg` with `IMG_1070.jpg` file tag; overlapping bottom-left terminal window (macOS dots, `zsh — davakashi@ub`) that types:
  ```
  $ whoami → Davakashi, Full-Stack Developer
  $ cat location.txt → Ulaanbaatar, Mongolia (UTC+8)
  $ cat roles.txt → frontend · full-stack · devops
  $ ls ./stack → nextjs  go  mongodb  docker  k8s
  $ status --availability → ● open to full-time roles
  ```
  (40–95ms per char, 420ms between lines, ends with blinking block caret). Photo and terminal have opposite scroll parallax (-0.06 / +0.07).
- **Background**: canvas particle network (≈1 point / 15,000px², max 90) — cyan dots, links under 120px, violet lines to cursor under 170px, points repelled within 120px of cursor. Radial cyan spotlight follows the cursor. Option to replace with glow only.
- **Scroll-out**: hero content translates down up to 90px, scales to .95 and fades as you scroll one viewport.
- Scroll cue at the bottom (mouse outline with falling dot).

### 01 About (`#about`)
Label `01. // about`, H2 "I ship real products, **end to end.**" Two paragraphs (see HTML for exact copy; mentions Mentor Student club). Three numbered rows: Shipping real products / Clean architecture / DevOps from day one. Right column: Go code card (`main.go` tab, syntax-highlighted `Developer` struct) + 3 stat cards counting up on view: **1.5+** years of professional experience, **4+** projects shipped, **3** hackathon podium finishes.

### 02 Skills (`#skills`)
Label `02. <skills />`, H2 "The **stack** I work in." Glass cards titled like folders:
- `frontend/`: Next.js, React, TypeScript, JavaScript, Tailwind CSS
- `backend/`: Go (Gin), Node.js, REST APIs, MongoDB, PostgreSQL, MySQL
- `cloud-devops/`: AWS (S3), Vercel, Docker, Kubernetes, Jenkins, ArgoCD, Grafana, Prometheus
- `languages-tools/`: Java, Python, Git, Linux, Figma

Chips pop in (scale .6 → 1, spring easing, 50–60ms stagger). Full-width marquee below (38s loop, edge-faded): Next.js / Go / TypeScript / MongoDB / Docker / Kubernetes / AWS / ArgoCD / Grafana.

### 03 Projects (`#projects`)
2×2 grid of glass cards (16:10 image top, body below). Order and content:
1. **Carbon Credit Marketplace** — hackathon · 2024 · badge "1st place" · built: blockchain-based marketplace for carbon credits · event: MUST Startup 2024 · role: Developer · image `must-startup-2024.jpg`
2. **AI Safety Helmet** — 2025 · "3rd place" · smart helmet with an AI camera for hazard detection and impact alerts · MUST Startup 2025 · image `must-startup-2025.jpg`
3. **Smart City System** — 2026 · "3rd place" · Dev Hackathon 2026 · image `dev-hackathon-2026-card.jpg`
4. **MovieDB Explorer** — web app · search/explore movies via TMDB API, React · live: https://davakashi.github.io/MovieDB/ · image = TMDB backdrop

Card interactions: 3D tilt toward cursor (max ~7°/9°), image zooms to 1.06, white radial sheen follows cursor, gradient border glow follows cursor, tags slide in. Click / Enter → **detail modal**: FLIP-expands from the card rect (520ms `cubic-bezier(.2,.8,.2,1)`), 21:9 image, kicker, title, summary, role/status/context strip, optional problem/solution/result, features list, stack chips, optional "Visit" button, and footer prev/next buttons with "02 / 04" counter. ←/→ keys switch projects (content slides 36px in the direction of travel). Esc / backdrop closes (reverse FLIP when opened from a card).

### 04 Experience (`#experience`)
Sticky left heading (label `04. experience.log`, H2 "Where I've **shipped.**"). Right: vertical timeline; a 2px gradient line fills (scaleY) as the user scrolls; dots light up cyan with glow as the line reaches them. Each item: mono date, 52px logo tile, role (H3) + company, description, tech chips.
1. Nov 2025 – present · **Full-Stack Developer** · Fundea LLC · logo `fundea.png`
2. Jun 2025 – Aug 2025 · internship · **DevOps Engineer Intern** · Khan Bank · logo `khanbank.png` (cropped to emblem)
3. Oct 2023 – Nov 2023 · part-time · **Software QA Tester** · Erxes Mongolia LLC · logo `erxes.png`
4. during university · **Mentor Student club** · Member · logo `mentor-student.svg` on `#111827` tile; lists 1st MUST Startup 2024, 3rd MUST Startup 2025, 3rd Dev Hackathon 2026.

### 05 Education (`#education`)
Single glass card: graduation-cap icon tile, `05. education.md`, "B.E. Computer Software Engineering", "Mongolian University of Science and Technology · 2022 – 2026 · GPA 3.75"; rows `club` and `results`.

### 06 Contact (`#contact`)
H2 "Let's work **together.**", copy about Frontend/Full-Stack/DevOps roles. Link rows: email (with inline **copy** button → toast "Email copied to clipboard"), GitHub `github.com/Davakashi`, LinkedIn `Davaajargal Tumurtogoo`. Glass form: name, email (required), company & role, message, submit `$ send --message` → `$ sending…` (disabled) → terminal-style success: "✓ Message delivered. I'll reply to {email} soon." + "send another".

### Footer
Mono 12px: "© 2026 Davaajargal Tumurtogoo · Ulaanbaatar, Mongolia" · "built with next.js, go and too much coffee" · "back to top ↑".

## Command Palette
Open with ⌘K / Ctrl+K, `/`, or the nav button. Centered at 15vh, max 620px, glass, cyan border, `palIn` (fade + -12px + scale .97 → 1, .35s). Input with `>` prompt; filterable list (sections, the 4 projects, Toggle theme, Copy email, Download CV, Open GitHub, Open LinkedIn) with right-side group label; ↑↓ to move (active row = cyan tint + inset border, auto-scrolls), Enter to run, Esc / backdrop to close.

## Motion Reference
- Default reveal: opacity 0 + translateY(28px) → none, .8s `cubic-bezier(.2,.7,.2,1)`, staggered per group (60–140ms), triggered by IntersectionObserver (`rootMargin 0 0 -8% 0`, threshold .1). Variants: from left/right (±28px X), pop (scale .6, `cubic-bezier(.34,1.56,.64,1)`).
- Section labels "decode": characters scramble through `!<>-_/[]{}=+*^?#01` and resolve left to right (~750ms).
- H2s wipe in left→right via `clip-path: inset(-20% 100% -20% 0)` → `inset(-20% -5% -20% 0)`, 1.1s `cubic-bezier(.7,0,.2,1)`.
- Glass surfaces: 1px gradient border glow follows the cursor (radial 280px, cyan→violet, masked to the border ring).
- Buttons: magnetic (follow cursor 22% X / 35% Y), fill sweeps left→right .5s.
- Theme toggle: View Transition API circle reveal from the click point (650ms).
- Mobile menu links fade-up with 60ms stagger.
- **`prefers-reduced-motion`**: disable all of the above (instant reveals, no typing/particles/parallax/cursor).
- Keep it 60fps: only animate transform/opacity/clip-path; pause particles when the hero is offscreen; throttle scroll work with rAF.

## State
- `theme: 'dark' | 'light'` (localStorage)
- `menuOpen`, `paletteOpen`, `paletteQuery`, `paletteActive`
- `activeProject: number | null`, direction for slide animation
- `toast: string`, `copied: boolean`
- contact form: `sending`, `sent`, `sentTo`
- derived: active section (for nav dot + rail) from scroll position (section top < 40% of viewport)

## To do in the real build
- **Contact form** is mocked. Wire to an API route (e.g. Next.js route handler + Resend/Nodemailer, or the Go backend) with validation and error state.
- **CV**: add `public/Davakashi-CV.pdf` (button and palette action point to it).
- MovieDB image currently loads from TMDB's CDN; replace with a real screenshot in `/public`.
- SEO: title "Davaajargal Tumurtogoo — Full-Stack Developer", OG image, favicon from the "D" glyph.

## Assets
- `assets/profile.jpg` — owner's photo, graded to the palette
- `assets/logos/fundea.png`, `assets/logos/erxes.png`, `assets/logos/mentor-student.svg`, `public/logos/khanbank.png` — company/club logos (supplied by owner)
- `assets/events/*.jpg` — hackathon event images (supplied by owner)
- Icons: Lucide (lucide-react) — map-pin, download, arrow-right, arrow-up-right, sun, moon, search, mail, github, linkedin, graduation-cap, trophy, code, monitor, cloud
- Fonts: Google Fonts — Space Grotesk, Inter, JetBrains Mono

## Files
- `Portfolio v2.dc.html` — the full design reference (template markup + logic class at the bottom; data arrays `TERM`, `PROJECTS`, `ORDER`, `NAV` hold content)
- `support.js`, `image-slot.js` — prototype runtime only, not needed in production
