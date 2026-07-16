# Arul Patron — Backend Developer Portfolio

Cinematic dark portfolio for **Arul Patron A** — Backend Developer, Node.js & API Architect (Chennai, India).

Built with vanilla HTML/CSS/JS on Vite. No frameworks, no runtime dependencies — everything ships as static files.

## Project structure

```
arul-patron-portfolio/
├── index.html               # markup for all sections
├── package.json
├── vite.config.js
├── public/
│   ├── portrait.png         # hero portrait (transparent cutout, cinematic grade)
│   └── Arul_Patron_Resume.pdf
└── src/
    ├── main.js              # entry — imports styles + all modules
    ├── styles/
    │   └── main.css         # design system, sections, animations, responsive
    └── js/
        ├── loader.js            # premium loading screen
        ├── particles.js         # canvas particle network background
        ├── cursor-glow.js       # trailing cursor light
        ├── nav.js               # frosted navbar + mobile menu
        ├── typed-roles.js       # hero role typing animation
        ├── scroll-reveal.js     # IntersectionObserver reveals
        ├── counters.js          # animated stat count-ups
        ├── glass-card-mouse-track-glow.js
        ├── magnetic-buttons.js
        ├── portrait-parallax.js # 3D tilt + scroll parallax on hero portrait
        ├── marquee-duplicate.js
        ├── contact-form-mailto.js
        └── back-to-top.js
```

## Getting started

```bash
npm install
npm run dev        # dev server at http://localhost:3000
```

## Production build

```bash
npm run build      # outputs static site to dist/
npm run preview    # preview the production build locally
```

Deploy the `dist/` folder to any static host — GitHub Pages, Vercel, Netlify, Cloudflare Pages.

## Sections

Hero (typed roles, floating tech cards, portrait tilt) · About (stats) · Skills · Experience timeline · Projects bento grid · Architecture diagram · Contact (mailto form).

## Contact

- Email: arulpatron@gmail.com
- LinkedIn: [in/arul-patron-a-](https://linkedin.com/in/arul-patron-a-)
- GitHub: [patronarul-byte](https://github.com/patronarul-byte)
