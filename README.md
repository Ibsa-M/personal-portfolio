# Personal Portfolio — Ibsa Magarsa Lamessa

A static, responsive personal portfolio for a backend and AI engineering profile. It uses plain HTML, CSS, and vanilla JavaScript and deploys to Vercel without a build step.

## Live site

https://ibsa-magarsa.vercel.app/

<!-- TODO(ibsa): final vercel.app project name. -->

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
├── site-config.js
├── seo.js
├── vercel.json
├── 404.html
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

## Deploy to Vercel

1. Import the GitHub repository into Vercel.
2. Select **Framework Preset: Other**.
3. Leave **Build Command** empty.
4. Set **Output Directory** to `.`.
5. Deploy. `vercel.json` configures clean URLs, response security headers, and asset caching.

Vercel creates preview deployments for pull requests and production deployments from the configured production branch. Use the PR preview URL to check changes before merging.

`site-config.js` is the single runtime site-URL setting used to derive page canonical URLs, Open Graph URLs/images, and JSON-LD URLs. Because this site has no build step, the static fallback metadata plus `sitemap.xml` and `robots.txt` mirror the same placeholder and must be updated together when the final Vercel project name is confirmed.

## Contact

- Email: magarsaibsa25@gmail.com
- GitHub: https://github.com/Ibsa-M
- LinkedIn: https://linkedin.com/in/ibsa-magarsa-054b18367/
