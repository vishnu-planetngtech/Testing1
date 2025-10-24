# Studio Atlas — Ultra‑Modern Portfolio

A minimalist, cinematic portfolio for a creative development team. Built as a static site with premium interactions, smooth motion, glassmorphism, and Dark/Light themes.

## Features
- Cinematic hero with ambient particle field
- Smooth scrolling (Lenis) with GSAP/ScrollTrigger animations (with graceful fallbacks)
- Dark/Light mode with smooth transitions
- Magnetic cursor effects, ripple buttons, hover tilts
- Responsive grid layouts and masonry project gallery
- Testimonials carousel with tone‑shift
- Accessible inputs with floating labels and focus rings

## Getting Started
This is a pure static site — no build step required.

### Run locally
Use any static server:

```bash
# Python
python3 -m http.server 5173

# or Node (if installed)
npx serve -l 5173
```

Then open `http://localhost:5173`.

## Customize
- Update content in `index.html`.
- Tweak color tokens in `assets/css/theme.css`.
- Motion parameters in `assets/js/motion.js`.
- Hero particles in `assets/js/hero.js`.

## Vendors
- Lenis (placeholder included) — add the real library for production.
- GSAP + ScrollTrigger (placeholders included) — replace with official builds for full animations.

## License
MIT.
