# BJORN ELSA

**International Runway / Artist / Muse**

> A cinematic fashion portfolio experience — editorial storytelling, monochrome couture, and silent luxury.

---

## Brand Summary

BJORN ELSA is an androgynous Scandinavian runway model moving through Paris, Milan, London, and Tokyo. Paris FW27 marks an ongoing study in monochrome tailoring, architectural form, and quiet presence. This digital experience serves as both portfolio and world — a living lookbook that captures the intersection of editorial publishing, luxury branding, and cinematic atmosphere.

---

## Experience Overview

A single-page fashion portfolio that unfolds like a film:

| Scene | Section | Emotion |
|-------|---------|---------|
| I — Invitation | Cinematic loader → Hero reveal | Anticipation |
| II — Identity | Editorial mosaic (12 looks) | Curiosity |
| III — Campaign | Model note + Runway marquee | Intimacy |
| IV — Immersion | Runway gallery + Campaign features | Aspiration |
| V — Craft | Quote wall + Stats | Reverence |
| VI — Transformation | Archive with image swap | Discovery |
| VII — Connection | Bookings + End card | Closure |

---

## Design Philosophy

**Aesthetic:** Cinematic Glamour × Quiet Luxury

- Near-black backgrounds (`#050505`) with off-white typography (`#f3f3f3`)
- Warm cream accents (`#d6d1c7`) for moments of warmth
- Film grain overlay for texture and authenticity
- Grayscale imagery that reveals color on interaction
- Custom cursor with ring-follow mechanics
- Generous negative space and editorial pacing

**Typography:** Instrument Sans (300/400/500/600) — clean, modern, understated luxury

---

## Motion Doctrine

All motion exists to communicate — never to decorate.

| Function | Implementation |
|----------|---------------|
| **Reveal** | ScrollTrigger fade-ups on every section |
| **Guide** | Parallax on hero text and editorial images |
| **Connect** | Staggered entrance animations across grids |
| **Transform** | Hero image scale-up, campaign zoom reveals |
| **Reward** | Cursor expansion on interactive elements, archive image crossfade |
| **Conclude** | End card fade to ghost opacity with cinematic backdrop |

**Easing:** `cubic-bezier(.87, 0, .13, 1)` (expo in-out) — slow confidence throughout

**Signature Interaction:** Custom cursor with ring-follow lag + expansion on hover states

---

## Atmosphere System

- **Grain overlay** — fixed, pointer-events: none, 3% opacity scanline texture
- **Grayscale palette** — all images render monochrome, color revealed on hover
- **Dark void** — near-black canvas creates cinematic negative space
- **Subtle dividers** — `rgba(255,255,255,.08)` lines for editorial structure

---

## Technical Stack

| Technology | Role |
|-----------|------|
| HTML5 | Semantic structure |
| CSS3 | Design system with custom properties |
| Vanilla JavaScript | Interaction and animation orchestration |
| GSAP 3.12.5 | Motion architecture |
| GSAP ScrollTrigger | Scroll-driven choreography |
| Google Fonts | Instrument Sans typeface |

**Planned upgrades:**
- Lenis — smooth scroll choreography
- SplitType — editorial headline character animation
- Vite — build tooling
- TypeScript — type safety
- SCSS — structured design system

---

## Folder Structure

```
BJORN-ELSA/
├── index.html                    Main experience
├── README.md                     This file
├── css/
│   └── main.css                  Complete design system
├── js/
│   └── app.js                    Animations + interactions
├── assets/
│   ├── hero.jpg                  Hero image
│   ├── CAMPAIGN 03.png           Campaign asset
│   ├── campaign01–04.jpg         Campaign images (root)
│   ├── cuts/                     Generated image cuts
│   ├── loading/                  (Reserved for loader assets)
│   ├── runway/                   (Reserved for runway assets)
│   └── images/
│       ├── archive/              3 archive preview images
│       ├── campaign/             4 campaign feature images
│       ├── editorial/            8 editorial mosaic images
│       ├── footer/               1 end-card cinematic image
│       ├── hero/                 1 hero portrait
│       └── runway/               8 runway collection images
├── rollback/
│   ├── index.html                Pre-update backup
│   ├── main.css                  Pre-update backup
│   ├── app.js                    Pre-update backup
│   └── restore.sh                One-command rollback script
└── [Doctrine files]              Fashion-SOTD-Grandmaster volumes
```

---

## Image Assets

**Total unique images: 25**

| Category | Files | Specification |
|----------|-------|---------------|
| Hero | 1 | 1920×1080+ min, landscape, `.jpg` |
| Editorial | 8 | 1200×1600+ min, portrait recommended |
| Campaign | 4 | 1600×2000+ min, portrait/tall |
| Runway | 8 | 1200×1600+ min, portrait |
| Archive | 3 | 800×1000+ min, square/portrait |
| Footer | 1 | 1920×1080+ min, landscape |

**Format:** `.jpg` preferred, `.webp` fallback
**Max file size:** ~300–500KB per image

---

## Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/BJORN-ELSA.git

# Navigate to project
cd BJORN-ELSA

# Open in browser
open index.html
```

No build step required — pure static files.

---

## Development Workflow

1. Open `index.html` in a live server (VS Code Live Server recommended)
2. Edit styles in `css/main.css`
3. Edit animations in `js/app.js`
4. Place images in `assets/images/` subdirectories
5. Refresh browser to see changes

**Key CSS variables** (in `:root`):
```css
--bg:     #050505    /* Background */
--text:   #f3f3f3    /* Primary text */
--accent: #d6d1c7    /* Warm cream accent */
--line:   rgba(255,255,255,.08)  /* Subtle dividers */
--ease:   cubic-bezier(.87,0,.13,1)  /* Expo in-out */
```

---

## Deployment

This is a static site — deploy anywhere:

**Recommended:**
- **Vercel** — `npx vercel` from project root
- **Netlify** — Drag and drop the project folder
- **GitHub Pages** — Enable in repository settings

**No server required.** No build process. Just files.

---

## Performance Targets

| Metric | Target |
|--------|--------|
| FPS (Desktop) | 60 |
| FPS (Mobile) | 45–60 |
| LCP | < 2.5s |
| CLS | < 0.1 |
| INP | < 200ms |

**Current approach:**
- GSAP for hardware-accelerated transforms only
- `will-change` on animated elements
- CSS `contain` on image containers
- Grain overlay with `pointer-events: none`

---

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 90+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Mobile Safari | ✅ Full |
| Mobile Chrome | ✅ Full |

**Known limitations:**
- Custom cursor hidden on touch devices (by design)
- Reduced motion: no `prefers-reduced-motion` support yet

---

## Rollback

If changes need to be reverted:

```bash
# One-command restore
bash rollback/restore.sh
```

This restores `index.html`, `css/main.css`, and `js/app.js` to their pre-image-update state.

---

## Content Replacement Guide

**Safe to edit:**
- Text content in `index.html` (names, labels, stats, copy)
- Images in `assets/images/` (swap with your own)
- Contact email in the bookings section
- Color values in CSS custom properties

**Designer edits:**
- Grid layouts in `css/main.css`
- Typography scale (clamp values)
- Section spacing and padding
- Animation timing and easing

**Developer edits:**
- Animation timelines in `js/app.js`
- ScrollTrigger configurations
- Cursor behavior
- Menu overlay logic

---

## Credits

- **Concept & Creative Direction:** Norman James
- **Development:** Empathy Studio
- **Typeface:** Instrument Sans (Google Fonts)
- **Animation:** GSAP by GreenSock
- **Photography prompts:** Fashion-SOTD-Grandmaster Doctrine

---

## License

© 2026 Norman James. All rights reserved.

This is a proprietary fashion experience. Do not reproduce or distribute without permission.

---

*Built with the belief that technology serves emotion — never the other way around.*
