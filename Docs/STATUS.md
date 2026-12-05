# Status

_Last updated: 2026-12-05_

## Done

- Full one-page site: hero point cloud, about, pillars, Sagora case study, career timeline, work tabs (Studio 5, Mobile 12, Web 8, XR & Sim 2, Roblox 1), toolbox and skill sphere, reviews, "Sort the Deeds" game, contact, Ask panel.
- Checked at 1440×900 and 390×844: no horizontal overflow, no console errors, game and Ask panel work with mouse, keyboard and touch.
- Deploys to GitHub Pages from `main` through GitHub Actions.

## Owner to confirm

- **Aqua Games** role and dates are shown as "Game Developer & Founder, 2021 – 2025". Correct them in `career` in `src/data/content.ts` if they differ.
- **Sagora dates**: the site follows LinkedIn (Jun – Sep 2026). One older CV says 06/2022.
- **Open to work**: not stated on the site, because the LinkedIn setting is visible to recruiters only.

## Ideas for later

- Custom domain (then change `base` in `vite.config.ts` and the URLs in `index.html`).
- Short video loops in the work cards instead of still images.
- A downloadable CV without private details.
- Light theme toggle.
