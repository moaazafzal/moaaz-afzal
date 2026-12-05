# Notes for agents and developers

Read this before changing the site. It applies to any tool or person.

## Rules

1. **Facts come from public sources only.** The text in `src/data/content.ts` is based on the public LinkedIn profile, the owner's CV and the store listings. Do not add internal numbers from Sagora/Weddell work (accuracy scores, client names, internal file names). The case study states only what LinkedIn already says publicly.
2. **No private data.** No phone number, home address, date of birth or CV download. The email shown is the public work address.
3. **Install counts** are Google Play bucket floors ("1M+", "500K+") as shown on the store. The headline "22M+" is the sum of those floors for listed games. If you add or remove a game with a badge, recompute it and update `stats` in `content.ts`, the `index.html` meta description and the Ask answers.
4. **Ask panel is local.** `AskMe.tsx` matches keywords; it must never call an external API or LLM, and its first message says so. Keep answers in sync with `content.ts`.
5. **Original work only.** Do not copy code or assets from the reference portfolio or from other sites. Game images in `public/img/` are the owner's own store art.
6. **Base path.** Everything is served under `/moaaz-afzal/`. Use `import.meta.env.BASE_URL` (the `asset()` helper in `Sections.tsx`) for files in `public/`.
7. **Performance.** The hero renders 9,000 points on desktop and 3,600 on phones, and stops rendering once "What I do" is on screen. Keep it that way; check `prefers-reduced-motion` still works after animation changes.
8. **Text must never overflow.** After layout changes, check 1440×900, 1024×768 and 390×844 (mobile). The hero name lines are `white-space: nowrap`; keep their font size small enough for 360 px wide phones.

## Checking a change

```bash
npm run build && npm run preview -- --port 4317
```

Then open http://localhost:4317/moaaz-afzal/ at desktop and phone sizes. Things to look at: hero intro, scroll morph, case-study line fill, work tabs, the game (start it and sort a few cards), the Ask panel (tap a suggestion), contact links, and that the page has no horizontal scroll.

## Publishing

Push to `main`. GitHub Actions builds and deploys to Pages in about a minute. Check the Actions tab if the live site does not update.
