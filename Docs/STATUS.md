# Status

_Last updated: 2026-12-08_

## Done

- One-page site positioned as **AI & Data Engineer**: hero point cloud, about with stats, three pillars (data engineering, AI & LLMs, analytics & applications), Sagora case study, seven projects, career timeline, toolbox and skill sphere, "Sort the Deeds" game, contact, Ask panel.
- Game-developer material removed on the owner's request (2026-12-05): game work tabs, studio, store links, install counts, Fiverr reviews, Fiverr/Upwork/studio links, Games & 3D and XR skill groups.
- Career: Data Engineer at Sagora (Jun – Sep 2026), MSc ULB & VUB (Sep 2025 – Aug 2027), Software Engineer at Leorus Games (Jan 2022 – Jul 2025: applications and analytics dashboards; C# / .NET, Python, SQL, PostgreSQL, Firebase). Roles before 2022 and the BSc are not shown (owner's request, 2026-12-05).
- Photo is the LinkedIn profile photo; contact email is afzalmoaaz@gmail.com (same as LinkedIn).
- 2026-12-08: HitSeer AI (links to the live site and GitHub) and the Play Store and App Store scraper (private repo, no link) added; every project has a picture; SmartStudy and the benchmark are marked as team projects; the Ask panel knows the new projects. Section checked at 1440, 1024, 820, 390 and 360 px.
- Checked at 1440×900 and 390×844: no horizontal overflow, no console errors, game and Ask panel work with mouse, keyboard and touch.
- Deploys to GitHub Pages from `main` through GitHub Actions.

## LinkedIn (done 2026-12-05, network not notified)

- Headline: "Data & AI Engineer | Python · SQL · PostgreSQL · ETL | LLM extraction, RAG & evaluation | MSc Computer Science (Data Science & AI) @ ULB & VUB".
- About rewritten (data and AI focus, mentions Leorus 2022–2025 and links this site).
- Projects added: SmartStudy (RAG on Google Cloud) and AppShelf AI, each with its GitHub link. Added 2026-12-08: HitSeer AI (Dec 2026 – present, link to the live site) and Play Store and App Store scraper (May – Dec 2026, picture with demo data), five skills each. Nothing was posted.
- Featured: this site (first), then the Medium article on detecting AI lies.
- Experience: Software Engineer, Leorus Games (company page linked), Jan 2022 – Jul 2025, "Built applications and custom dashboards for analytics", skills C#, .NET Framework, Python, SQL, PostgreSQL, Firebase. Headline kept, network not notified.
- Licenses & certifications: five DataCamp course statements of accomplishment (Introduction to SQL Oct 2025, Understanding Data Engineering Oct 2025, Intermediate SQL Jan 2026, Joining Data in SQL Feb 2026, Introduction to Relational Databases in SQL Jun 2026), each with credential ID, credential URL and skills. Share-to-feed prompts skipped. DataCamp shows 0 exam certifications; the site does not list these courses yet.
- Cover image: `Docs/brand/linkedin-banner.png` (1584 × 396). Source `linkedin-banner.html`, re-render with `node Docs/brand/render-banner.cjs` (needs puppeteer-core and Chrome). The text starts at x = 500 because the profile photo covers the bottom-left corner.
- Not changed on purpose: Education, languages, posts, the Sagora entry. A website field on contact info is no longer offered to free accounts, so the site is linked from Featured and About instead.

## Owner to confirm

- **LinkedIn leftovers**: two templated "open-source project" posts (suggest deleting); VUB start date shows Sep 2026 while ULB shows Sep 2025; the Sagora role says "Full-time"; Leorus has no employment type or location set; company name there is "Sagora Finance" vs "Sagora Analytics (Weddell)" here; no languages section; default profile URL (custom one possible).

- **Sagora dates**: the site follows LinkedIn (Jun – Sep 2026). One CV says 06/2022 – present.
- **Open to work**: not stated on the site, because the LinkedIn setting is visible to recruiters only.

## Keep up to date

- HitSeer grows every hour: the card says 70,000+ games (74,801 on 2026-12-08). Its free hosting serves 360 MB a day; if the live link ever fails because of that, link only to GitHub.
- Scraper: 29,679 games on 2026-12-07.

## Ideas for later

- Make the database benchmark repo public so its card can link to it.
- A live demo link for SmartStudy (the Cloud Run URL returned HTTP 500 on 2026-12-05, so it is not linked).
- Custom domain (then change `base` in `vite.config.ts` and the URLs in `index.html`).
- A downloadable CV without private details.
