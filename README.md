# Moaaz Afzal: portfolio

Personal site of Moaaz Afzal, AI & data engineer in Brussels.

**Live:** https://moaazafzal.github.io/moaaz-afzal/

One page about data and AI work: ETL pipelines, OCR and LLM extraction, RAG, databases and analytics. The featured case study is the Sagora legal-deeds pipeline.

## What's on the page

| Section | What it does |
| --- | --- |
| Hero | Three.js point cloud that turns from random noise into stacked "tables" as you scroll (messy data into structure) |
| About | Photo, short story, count-up stats |
| What I do | Three pillars: data engineering, AI & LLMs, analytics & applications |
| Case study | Sagora pipeline in six steps (classify, select, read, extract, validate, load); the line fills as you scroll |
| Projects | Seven cards with a picture each: Sagora pipeline, HitSeer AI, SmartStudy (RAG on Google Cloud), Play Store and App Store scraper, AppShelf AI, distributed database benchmark, Bingo AI |
| Career | Timeline of jobs and degrees |
| Toolbox | Skill groups plus a sphere of tools you can drag |
| Playground | "Sort the Deeds", a small canvas game: route Belgian journal headings (FR/NL/DE) into the right bin, like the classifier does |
| Contact | Email, copy button, LinkedIn, GitHub |
| Ask about me | Floating Q&A panel. It matches keywords against the site's own text. No AI model, no server, no tracking |

## Run it

```bash
npm install
npm run dev       # http://localhost:5173/moaaz-afzal/
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/ locally
```

Node 20.19+ or 22.12+ (Vite 8).

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: it builds with Node 22 and publishes `dist/` to GitHub Pages. Pages source must stay set to **GitHub Actions** (Settings → Pages).

The site lives under `/moaaz-afzal/`, set by `base` in `vite.config.ts`. If the repo is renamed or a custom domain is added, change `base` and the absolute URLs in `index.html` (canonical, `og:url`, `og:image`).

## Where things are

```
index.html                     meta tags, fonts, favicon
public/                        static files (favicon, og.jpg, img/moaaz.webp, img/projects/)
Docs/brand/                    LinkedIn cover image (HTML source, render script, PNG); not part of the site build
Docs/project-images/           source of the project pictures (cards.html, raw screenshots, scripts); not part of the site build
src/data/content.ts            ALL text: profile, stats, pillars, case study, projects, career, skills, links
src/three/ParticleField.ts     hero point cloud (shader, noise → lattice morph)
src/components/Sections.tsx    page sections
src/components/Chrome.tsx      loader, cursor, nav, scroll progress
src/components/SortGame.tsx    "Sort the Deeds" canvas game
src/components/AskMe.tsx       local Q&A panel (intents + answers)
src/components/SkillSphere.tsx draggable tool sphere
src/styles/main.css            all styles (dark theme, breakpoints 1024 / 820 / 560)
src/App.tsx                    scene setup, Lenis smooth scroll, GSAP scroll animations
```

To change text, edit `src/data/content.ts`. Ask-panel answers live in `src/components/AskMe.tsx` and should stay in line with that file.

Project pictures: edit `Docs/project-images/cards.html`, then render them into `public/img/projects/`:

```bash
PUPPETEER=/path/to/node_modules/puppeteer-core node Docs/project-images/render.cjs          # all, or add ids: hitseer bingo
```

It needs `puppeteer-core` (not a project dependency), a local Chrome and `cwebp`. `raw.cjs` and `bingo_shot.py` in the same folder retake the screenshots.

`public/og.jpg` is the link-preview image (1200×630). After changing the hero, retake it from the built site.

More notes for whoever works on this next: [Docs/AGENTS.md](Docs/AGENTS.md) and [Docs/STATUS.md](Docs/STATUS.md).

## Credits

Inspired by the layout ideas of [red1-for-hek/portfolio-website](https://github.com/red1-for-hek/portfolio-website) (MIT). No code or assets were copied; everything here is written from scratch.
