# Aurelian Noir — Luxury Watch Homepage

Aurelian Noir is a **fictional ultra-premium luxury watch homepage** built for a frontend developer assignment.

It is inspired by the **luxury aesthetic of modern haute horology websites** while avoiding copied assets, trademarks, or branding.

The project is designed to feel **production-ready**, highly animated, responsive, and polished enough for a **Web Developer Intern submission**.

---

## Features

* Sticky transparent glassmorphism navbar
* Fullscreen cinematic hero with **locally hosted looping video** and layered gradients
* 6 premium collection cards with hover lift and 3D tilt
* Brand story section with animated counters
* Ambassador / partner section with floating circular cards
* Interactive watch showcase with smooth slider transitions and **simulated 360° viewing experience**
* Latest news editorial cards
* Dark / light mode toggle
* Loading screen
* Custom cursor effect
* Scroll progress bar
* GSAP + ScrollTrigger animation system
* AOS reveal animation support
* Mobile-first responsive structure
* Accessibility and performance-minded HTML structure

---

## Tech Stack

* HTML5
* CSS3
* Vanilla JavaScript
* GSAP
* GSAP ScrollTrigger
* AOS Animation Library
* Google Fonts
* Remix Icons

> No website builders. No ready-made templates. No Tailwind dependency required.

---

## Folder Structure

```plaintext
luxury-watch-homepage/
├── assets/
│   ├── branding/
│   │   ├── favicon.svg
│   │   └── logo-mark.svg
│   ├── collections/
│   │   ├── watch1.jpg
│   │   ├── watch2.jpg
│   │   ├── watch3.jpg
│   │   ├── watch4.jpg
│   │   ├── watch5.jpg
│   │   └── watch6.jpg
│   ├── hero/
│   │   └── hero-poster.svg
│   ├── news/
│   │   ├── news-1.svg
│   │   ├── news-2.svg
│   │   └── news-3.svg
│   ├── partners/
│   │   ├── partner-1.svg
│   │   ├── partner-2.svg
│   │   ├── partner-3.svg
│   │   └── partner-4.svg
│   ├── showcase/
│   │   ├── showcase1.jpg
│   │   ├── showcase2.jpg
│   │   ├── showcase3.jpg
│   │   └── showcase4.jpg
│   ├── story/
│   │   └── story-visual.svg
│   └── video/
│       └── hero-motion.mp4
├── .gitignore
├── index.html
├── package.json
├── README.md
├── script.js
└── style.css
```

---

## Run Locally

### Option 1 — with npm

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

### Option 2 — with Python

Mac/Linux:

```bash
python3 -m http.server 5500
```

Windows:

```bash
python -m http.server 5500
```

Visit:

```plaintext
http://localhost:5500
```

> Running a local server helps video and media assets load consistently.

---

## Deployment

### Deploy to Vercel

1. Push this project to GitHub
2. Open Vercel
3. Click **Add New Project**
4. Import your GitHub repository
5. Framework preset → **Other**
6. Build command → **leave empty**
7. Output directory → **leave empty**
8. Click **Deploy**

Because this is a static frontend project, Vercel deploys it directly without requiring a build command.

---

## GitHub Upload Steps

```bash
git init
git status
git add .
git commit -m "Initial premium luxury watch homepage"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/luxury-watch-homepage.git
git push -u origin main
```

---

## Customization Guide

### Change brand name

Edit:

* index.html
* README.md
* metadata inside `<head>`

### Replace collection visuals

Replace files inside:

```plaintext
assets/collections/
```

### Replace showcase visuals

Replace files inside:

```plaintext
assets/showcase/
```

### Replace hero motion video

Replace:

```plaintext
assets/video/hero-motion.mp4
```

### Adjust theme colors

Update inside `style.css`:

```css
--bg
--gold
--silver
--surface
--text
```

### Edit showcase content

Update `showcaseData` inside:

```plaintext
script.js
```

---

## Performance Notes

Included optimizations:

* Semantic sectioning
* Lazy-loaded images
* Lightweight SVG assets
* Responsive media handling
* Minimal dependency footprint
* Preload-friendly local assets
* Reduced-motion support
* Accessible buttons and focus states

### Lighthouse-oriented considerations

* Clear heading hierarchy
* Responsive viewport
* Theme color metadata
* Image alt text
* Accessible forms
* No unused framework overhead

---

## Assignment Requirement Checklist

### Sections

* [x] Header
* [x] Hero banner
* [x] Featured collection
* [x] Brand story
* [x] Featured partners
* [x] Watch showcase
* [x] Latest news
* [x] Footer

### Responsive

* [x] Mobile-first
* [x] 320px+ support
* [x] Tablet support
* [x] Laptop support
* [x] Desktop support
* [x] Flexbox + CSS Grid

### Animations

* [x] Fade-in
* [x] Slide-up
* [x] GSAP ScrollTrigger
* [x] Hover interactions
* [x] Smooth scrolling
* [x] Parallax motion
* [x] Page transition flash effect

### Bonus Features

* [x] Dark / light mode
* [x] Video hero
* [x] 360° viewer simulation
* [x] Loading screen
* [x] Cursor effects
* [x] Scroll progress indicator

### Accessibility & Performance

* [x] Semantic HTML
* [x] SEO meta tags
* [x] Lazy loading
* [x] Optimized SVG assets
* [x] Accessible navigation and forms

---

## Notes

* This project is a **fictional concept brand**
* Built only for **assignment, portfolio, and educational use**
* Assets are custom-created and not copied from any luxury watch company
* External libraries load via CDN and can later be self-hosted

---

## Suggested Next Upgrades

* Multi-page collection experience
* Newsletter backend integration
* Replace concept art with studio photography
* Add WebGL / Three.js interaction
* Add CMS-powered editorial system

---

## License

Provided for **educational and portfolio demonstration purposes**.
