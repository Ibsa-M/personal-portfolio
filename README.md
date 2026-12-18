# Personal Portfolio — Ibsa Magarsa Lamessa

A static, responsive personal portfolio for a backend and AI engineering profile. It uses plain HTML, CSS, and vanilla JavaScript and deploys to Vercel without a build step.

## Live site

https://ibsa-magarsa.vercel.app/

<!-- TODO(ibsa): final vercel.app project name. -->

## Features

- Centered hero with portrait, animated typing tagline, contact row, and optional subtle constellation canvas (disabled on `< 768px`, `prefers-reduced-motion`, and print)
- Light and dark themes with system preference, persisted choice, and anti-flash initialization
- Merged filterable **Experience & Community** timeline and **Achievements & Certifications** grid (progressively enhanced, keyboard-accessible)
- Two-card **Get In Touch** section with Formspree-ready message form and direct contact links
- Accessible project case studies with screenshot gallery lightbox
- Text-based, ATS-friendly resume PDF (`files/Ibsa_Resume.pdf`)
- SEO metadata, Open Graph, JSON-LD, sitemap, and robots.txt

## Image Manifest

| File | Dimensions | Used In |
| --- | --- | --- |
| `files/My_Photo.webp` | 480×480 | Hero portrait & Open Graph image |
| `files/wehahealth_photo.webp` | 1400×686 | Weha Health project card cover & `projects/weha-health.html` gallery |
| `files/WehaSahara_photo.webp` | 1400×680 | `projects/weha-health.html` gallery |
| `files/CCTS_photo.webp` | 1400×680 | CCTS project card cover & `projects/ccts.html` gallery |
| `files/Countries-App-Mobile-Photo.webp` | 493×604 | Countries App coursework card thumbnail |
| `files/IOAI_photo.webp` | 1400×680 | IOAI entry in Experience & Community (website screenshot) |
| `files/AOAI_photo.webp` | 1400×680 | AOAI entry in Experience & Community (website screenshot) |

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

`site-config.js` holds `PORTFOLIO_SITE_URL` and `FORMSPREE_ENDPOINT`.

## Contact

- Email: magarsaibsa25@gmail.com
- WhatsApp / Phone: +251 934 874 799
- GitHub: https://github.com/Ibsa-M
- LinkedIn: https://linkedin.com/in/ibsa-magarsa-054b18367/
