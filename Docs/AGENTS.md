# Notes for agents and developers

Read this before changing the site. It applies to any tool or person.

## Rules

1. **Positioning: AI & data engineer.** The owner decided (Dec 2026) that this site presents him as an AI and data engineer only. Do not add game-development roles, game portfolios, store links, install counts, Fiverr/Upwork links or game client reviews. The timeline starts at Leorus Games (2022); roles before 2022 and the BSc are deliberately left out.
2. **Facts come from the owner's own sources.** LinkedIn (public text), his CV, what he told us directly, and the READMEs of his own GitHub repos. Do not add internal numbers from Sagora/Weddell work (accuracy scores, client names, internal file names). The case study states only what LinkedIn already says publicly.
3. **No private data.** No phone number, home address, date of birth or CV download. The email shown is the public work address.
4. **Private repos are not linked.** The distributed database benchmark and the scraper (play-store-stale-games) are private, so their cards have a note and no link. Only link repos that are public.
5. **Ask panel is local.** `AskMe.tsx` matches keywords; it must never call an external API or LLM, and its first message says so. Keep answers in sync with `content.ts`. Keys of 3 letters or fewer match whole words only.
6. **Original work only.** Do not copy code or assets from the reference portfolio or other sites.
7. **Base path.** Everything is served under `/moaaz-afzal/`. Use `import.meta.env.BASE_URL` (the `asset()` helper in `Sections.tsx`) for files in `public/`.
8. **Performance.** The hero renders 9,000 points on desktop and 3,600 on phones, and stops rendering once "What I do" is on screen. Check `prefers-reduced-motion` still works after animation changes.
9. **Text must never overflow.** After layout changes, check 1440×900, 1024×768 and 390×844 (mobile). The hero name lines are `white-space: nowrap`; keep their font size small enough for 360 px wide phones.

10. **Project pictures are honest.** Every project has one (1200 × 750, `image` in `content.ts`, sources in `Docs/project-images`). Screenshots show the real app. Use demo data for the two scrapers, never their real databases. Pictures with demo data or drawings carry a `tag` ("Demo data", "Illustration"). The Sagora picture uses invented names; never use real deeds or internal screens.
11. **Team work is named as such.** SmartStudy (three people) and the database benchmark (four people) were team projects.
12. **Project grid.** Desktop: four wide cards, then three small ones. Two columns up to 1024 px, with the last card across. With another number of projects, adjust `wide` in `Sections.tsx` and the `:last-child` rules in `main.css`.

## Checking a change

```bash
npm run build && npm run preview -- --port 4317
```

Then open http://localhost:4317/moaaz-afzal/ at desktop and phone sizes. Look at: hero intro, scroll morph, stats count-up, case-study line fill, project cards, timeline, toolbox, the game (start it and sort a few cards), the Ask panel (tap a suggestion), contact links, and that the page has no horizontal scroll.

## Publishing

Push to `main`. GitHub Actions builds and deploys to Pages in about a minute. Check the Actions tab if the live site does not update.
