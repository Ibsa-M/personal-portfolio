# Personal Portfolio — Ibsa Magarsa Lamessa

A static, responsive personal portfolio for a backend and AI engineering profile. It uses plain HTML, CSS, and vanilla JavaScript and is designed for GitHub Pages.

## Live site

https://ibsa-m.github.io/personal-portfolio/

## Features

- Mobile-first layout with sticky navigation
- Light and dark themes with system preference and persisted choice
- Accessible menu, skip link, visible focus styles, and semantic sections
- IntersectionObserver reveal behavior with reduced-motion support
- Project case-study pages
- Resume download
- SEO metadata, Open Graph, JSON-LD, sitemap, and robots.txt
- Inline SVG icons and a 480px WebP portrait

## Structure

```text
.
├── index.html
├── style.css
├── script.js
├── favicon.svg
├── sitemap.xml
├── robots.txt
├── files/
│   ├── Ibsa_Resume.pdf
│   ├── My_Photo.jpg
│   └── My_Photo.webp
└── projects/
    ├── weha-health.html
    ├── flyrank-billing.html
    └── ccts.html
```

## Run locally

No build step or package installation is required.

```bash
cd personal-portfolio
python3 -m http.server 4173
```

Open http://localhost:4173/.

## Deploy to GitHub Pages

1. Commit and push the `redesign` branch.
2. Open a pull request into `main`.
3. Merge the PR.
4. In repository settings, enable GitHub Pages:
   - Source: Deploy from a branch
   - Branch: `main`
   - Folder: `/ (root)`

## Contact

- Email: magarsaibsa25@gmail.com
- GitHub: https://github.com/Ibsa-M
- LinkedIn: https://linkedin.com/in/ibsa-magarsa-054b18367/
