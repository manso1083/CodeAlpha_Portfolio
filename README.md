# CodeAlpha Portfolio

A personal portfolio site for **Mansoor Ahmad**, built for CodeAlpha Frontend
Development Task 3: *Build Your Own Portfolio Site*.

It uses only vanilla HTML, CSS, and JavaScript. There are no CDNs, web fonts,
hotlinked images, or build steps, and the profile photo is stored locally, so
the site works offline.

## Features

- Hero, About, Skills, Projects, Resume, and Contact sections
- Responsive layout for desktop, tablet, and mobile
- Sticky navigation with a mobile menu
- Smooth scrolling to each section
- Scroll-reveal animations with `IntersectionObserver`
- Hover effects on cards and buttons
- Active navigation link for the section currently on screen
- Printable resume page that can be saved as a PDF
- Keyboard focus styles and reduced-motion support

## Run it

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Files

```text
CodeAlpha_Portfolio/
├── index.html              # Portfolio content and sections
├── style.css               # Layout, responsive design, animations
├── script.js               # Mobile nav, reveal effects, active links
├── profile.webp            # Professional student profile photo
├── resume.html             # Printable one-page resume
└── .vscode/
    └── extensions.json     # Recommended VS Code extension
```

## How it works

HTML gives the page its semantic structure, CSS Grid and Flexbox handle the
layout, and media queries collapse multi-column sections on smaller screens.
JavaScript is only a progressive enhancement: it controls the mobile menu,
reveals cards as they enter the viewport, highlights the current navigation
link, and fills in the footer year. The content still works without it.

## Links

- GitHub: <https://github.com/manso1083>
- LinkedIn: <https://www.linkedin.com/in/mansoor-ahmad-8641aa450>

Deployment to GitHub Pages or Netlify can be added later.
