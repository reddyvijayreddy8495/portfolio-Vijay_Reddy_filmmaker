# Reddy Vijay Kumar Reddy — Filmmaker Portfolio

Modern cinematic portfolio website (dark theme with gold accents) built with **HTML + CSS + JavaScript** and **GSAP** animations.

## Features
- Premium cinematic UI (black + gold, glassmorphism, strong typography)
- Smooth scroll + scroll-trigger reveal animations (GSAP + ScrollTrigger)
- Showreel grid with **YouTube modal player**
- Projects / Filmography cards with cinematic hover depth
- Skills bars that animate into view
- Timeline + achievements
- Contact form (client-side `mailto:` fallback; deploy anywhere)
- Custom cursor glow (desktop) + cinematic loading intro
- SEO meta tags + OpenGraph + favicon
- Optional background music toggle (add your own MP3)

## Folder structure
```
.
├─ index.html
├─ styles/
│  └─ main.css
├─ scripts/
│  └─ main.js
└─ assets/
   ├─ favicon.svg
   ├─ og-image.svg
   └─ profile-placeholder.svg
```

## Run locally
Any static server works.

### Option A (Python)
```bash
python -m http.server 5173
```
Open `http://localhost:5173`

### Option B (Node)
```bash
npx serve .
```

## Customize (important)
- **Showreel thumbnails**: in `index.html`, replace the placeholder `data-video-id` values on `.reelCard` with your real YouTube video IDs.
- **Profile image**: replace `assets/profile-placeholder.svg` with your photo (keep filename), or update the `<img>` in the About section.
- **Resume download**: currently points to `assets/resume.html` (placeholder). Replace it with your real PDF (recommended) and update the link to `assets/resume.pdf`.
- **Background music (optional)**: add `assets/cinematic.mp3` (the toggle auto-hides if missing).

## Deploy
Deploy the folder as a static site:
- **Netlify**: drag-and-drop the folder
- **Vercel**: “Other” / static deployment (or import as static project)

