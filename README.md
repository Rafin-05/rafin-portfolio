# RAFIN — THE SERIES

A cinematic, streaming-inspired portfolio for **Imam Hasan Rafin**: Machine Learning and AI products, Software Engineering (Data Science) at Daffodil International University, former Machine Learning Intern at FlyRank AI.
Every section is an episode, every project is an Original, and the whole site plays like a series — visitors land straight on the home page, with no opening gate and no viewer profiles.

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with Netflix or any other streaming service and uses none of their logos.
>
> **Attribution:** this portfolio is adapted from Sushmita Dasari’s “Sushmita — The Series” portfolio, forked with attribution. The original design and component structure are hers; the identity, content and projects here are Rafin’s.

## Run it locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

The static site is written to `dist/` and can be deployed as-is to Vercel, Netlify or any static host serving from the domain root. (Asset paths are absolute, so a GitHub Pages *project* subpath such as `/rafin-portfolio/` would need a Vite `base` setting first.)

## Before public deployment — two pending assets

1. **Portrait photo (placeholder):** the current portrait files are inherited from the original design and are **not** Rafin. Replace `pic1.jpeg` (high-res photo) and `pic.png` (background-removed cutout with the same framing) with Rafin’s photos, then run `npm run images` to rebuild the responsive WebP portraits and social share image in `public/assets/`. Update `profile.portrait.alt` in `src/data/portfolio.ts` at the same time.
2. **Resume PDF:** the site links to `/assets/Imam_Hasan_Rafin_Resume.pdf`, which is not in the repo yet. Add the PDF at `public/assets/Imam_Hasan_Rafin_Resume.pdf` so the View/Download Resume actions work.

## Updating the content

**All content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).** Every component reads from it, and counts (Originals, certifications, seasons, Top Picks) are computed from the data.

| To change… | Edit |
| --- | --- |
| Name, intro, email, GitHub, website | `profile` |
| A project, or a new one | `projects` (add an object; it appears in Originals, the overlay, the resume sheet and the counts) |
| Achievements / certifications | `achievements`, `certifications` (links are optional — omit `link` for no credential URL) |
| Skills and their “where it’s used” notes | `skillCategories`, `skillEvidence` |
| Seasons and episodes (My Journey) | `seasons` |
| Top Picks row | `topPicks` |
| ▶ Play Intro highlight reel | `introSlides` |
| Section order | `sectionOrder` |

## What’s inside

```
src/
  data/portfolio.ts        ← single source of truth (from Rafin's resume)
  App.tsx                  ← home page + overlays (no opening gate, no profiles)
  components/
    Navbar                 ← hide-on-scroll nav, mobile menu
    Hero                   ← billboard: parallax portrait, particles, light streaks, floating chips
    PlayIntro              ← ▶ Play Intro: zoom into portrait → highlight reel (pause, ← →, tap zones)
    ContinueWatching       ← cards with real "watched" progress bars
    Originals / ProjectCard← pinned horizontal sequence on desktop, swipe rail on touch
    ProjectModal           ← full-screen project overlay with a shared-element transition
    Skills                 ← skill genres; each card shows where the skill appears
    Seasons / EpisodeCard  ← My Journey as seasons and episodes
    Achievements           ← award-poster cards + certification rail
    TopPicks               ← Top 10-style row
    ResumeViewer/ResumeModal ← designed resume sheet, PDF viewer, download
    FinalCTA               ← TO BE CONTINUED… + contact links
    CustomCursor, fx.tsx   ← cursor states, magnetic buttons, 3D tilt, text reveals, particles
  hooks/                   ← Lenis smooth scroll + scroll lock, media queries, watch progress
scripts/build-images.mjs   ← portrait/share-image pipeline (sharp)
```

**Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, Lenis.

## Accessibility and performance

- `prefers-reduced-motion` is respected: smooth scroll, the custom cursor, tilt, particles, grain and the pinned horizontal scroll turn off.
- Hover effects only run on devices with a precise pointer. Touch devices get tap interactions and native swipe rails.
- The custom cursor appears only with a mouse or trackpad.
- Overlays close with Esc and restore focus; the highlight reel supports Space and the ← → keys.
- Portraits are responsive WebP files. Overlays are code-split, and particles pause when they’re off screen.

## Keyboard shortcuts

- **Play Intro:** Space pauses, ← and → change slides, Esc closes.
- **Project and resume overlays:** Esc closes.
