/**
 * All text on the site lives here. Every figure has a source; keep it that way.
 *
 *  - Data engineering role (Sagora / Weddell, Jun–Sep 2026), education and
 *    skills: Moaaz's own LinkedIn profile (linkedin.com/in/moaaz-afzal-b5a242440),
 *    December 2026. Only what that profile states publicly is used here.
 *  - Earlier jobs and the BSc: Moaaz's CVs (data engineering CV, Sep 2026).
 *  - Mobile games, install buckets, studio games, web games, XR projects,
 *    Fiverr rating and review quotes: the previous portfolio
 *    (github.com/moaazafzal/moaazafzal-Game-Developer, lib/content.ts), which
 *    sourced each one from the live store / Fiverr / Playgama pages.
 *    Play reports installs in buckets ("1M+"): those are floors.
 *  - "22M+ installs" = sum of the Google Play bucket floors listed below
 *    (Arcade Dairy's owner-reported 2M+ is NOT included: it has no Play page).
 *  - Rift Safari: the live Roblox experience, place 113199103459213.
 */

export const profile = {
  name: "Moaaz Afzal",
  first: "Moaaz",
  last: "Afzal",
  roles: ["data pipelines", "mobile games", "LLM extraction tools", "XR simulations", "browser games"],
  location: "Brussels, Belgium",
  email: "moaazafzal@gmail.com",
  photo: "img/moaaz.webp",
  tagline: "I turn messy data into structure, and ideas into games people actually play.",
  intro:
    "Data engineer and game developer based in Brussels. I build pipelines that read millions of documents with OCR and language models, and I have spent seven years shipping Unity games, browser games and VR / XR simulations.",
  about: [
    "I started as a Unity developer in Lahore and spent seven years shipping games: more than a hundred for publishers and clients, a few of them with millions of players, and since 2026 the titles of my own studio, Pixel Harbor Studio.",
    "Games taught me to care about what users actually do, so I moved closer to the data. I am now doing a Master in Computer Science at ULB and VUB, specialising in Data Science and AI, and in 2026 I worked as a data engineer at Sagora (Weddell), turning 19 million Belgian legal publications into structured, searchable data.",
    "What connects both: I like systems that you can measure. A pipeline that reports how accurate it is. A game whose retention curve tells you what to fix next.",
  ],
} as const;

export const stats = [
  { value: 19, suffix: "M+", label: "legal publications classified" },
  { value: 100, suffix: "+", label: "games shipped" },
  { value: 22, suffix: "M+", label: "Google Play installs on listed games" },
  { value: 118, suffix: "", label: "five-star client reviews (5.0)" },
] as const;

export const pillars = [
  {
    tag: "01",
    title: "Data engineering & AI",
    line: "ETL pipelines, database design, OCR on scanned documents, LLM extraction and the evaluation that proves it works.",
    tools: ["Python", "SQL", "PostgreSQL", "ETL", "OCR", "LLM evaluation", "Docker"],
    href: "#case",
  },
  {
    tag: "02",
    title: "Games",
    line: "Unity mobile games from prototype to store, browser games, and a Roblox experience. Ads, purchases, analytics and LiveOps included.",
    tools: ["Unity", "C#", "Three.js", "Luau", "AdMob", "IAP", "Analytics"],
    href: "#work",
  },
  {
    tag: "03",
    title: "VR / XR & simulation",
    line: "Mixed reality safety training and a warehouse robot-fleet simulator, both playable in the browser.",
    tools: ["OpenXR", "XR Interaction Toolkit", "AR Foundation", "WebGL", "Simulation"],
    href: "#work",
  },
] as const;

/** The featured data-engineering case study. Wording limited to what Moaaz's LinkedIn states publicly. */
export const caseStudy = {
  kicker: "Featured case study · Sagora (Weddell) · Jun – Sep 2026",
  title: "Belgian legal deeds, from scanned PDFs to structured data",
  summary:
    "Belgium publishes every company decision in its official journal, the Moniteur belge, mostly as scanned PDFs. I designed and built an end-to-end pipeline that turns those publications into structured, searchable data: who founded a company, who joined or left its board.",
  steps: [
    { k: "Classify", v: "19M+ publications sorted into 14 document categories" },
    { k: "Select", v: "≈ 4M deeds in scope: incorporations and director changes" },
    { k: "Read", v: "Digital and scanned PDFs, OCR where needed" },
    { k: "Extract", v: "A language model fills a fixed schema per deed" },
    { k: "Validate", v: "Checked against a manually validated reference set" },
    { k: "Load", v: "A relational database designed for the warehouse" },
  ],
  results: [
    { value: "19M+", label: "publications classified into 14 categories" },
    { value: "7", label: "LLMs evaluated for accuracy and cost" },
    { value: "≈ €2,000", label: "estimated cost to extract ≈ 4M deeds" },
  ],
  points: [
    "Designed the database that stores what each deed says: companies, people, mandates, ownership.",
    "Built and manually validated a reference dataset to measure extraction quality, then compared seven LLMs on it.",
    "Optimised the approach until reading the whole population fit a budget of about €2,000.",
    "Documented the complete pipeline so the team could take it over.",
  ],
  recommendation: "Letter of recommendation from Lucien Poivre, co-founder and administrator of Sagora Analytics.",
  stack: ["Python", "PostgreSQL", "ETL", "Star schema", "DBML", "OCR", "LLMs", "pytest"],
} as const;

export type CareerItem = { when: string; title: string; place: string; text: string; kind: "work" | "study" };

export const career: CareerItem[] = [
  {
    when: "2026",
    title: "Data Engineer",
    place: "Sagora Analytics (Weddell) · Brussels",
    text: "Jun – Sep 2026. End-to-end pipeline that turns Belgian legal publications into structured data: classification, OCR, LLM extraction, evaluation, database design and handover.",
    kind: "work",
  },
  {
    when: "2026",
    title: "Founder",
    place: "Pixel Harbor Studio",
    text: "My own indie studio. Five games designed, built, tested and published on Google Play in 2026, from first prototype to ads, purchases and store review.",
    kind: "work",
  },
  {
    when: "2025",
    title: "MSc Computer Science",
    place: "Université libre de Bruxelles & Vrije Universiteit Brussel",
    text: "Sep 2025 – Aug 2027. Specialisation in Data Science and Artificial Intelligence: machine learning, databases, AI agents.",
    kind: "study",
  },
  {
    when: "2021",
    title: "Game Developer & Founder",
    place: "Aqua Games",
    text: "2021 – 2025. Shipped mobile games with global publishers in Unity / C#, with event tracking, funnels and KPIs driving onboarding, balance, retention and monetisation.",
    kind: "work",
  },
  {
    when: "2021",
    title: "Team Lead & Senior Game Developer",
    place: "Arcadian Lab · Lahore",
    text: "Jan – Jun 2021. Led several titles from concept to release, mentored developers, improved quality and runtime performance.",
    kind: "work",
  },
  {
    when: "2018",
    title: "Game Developer",
    place: "Husain Tech Lab · Lahore",
    text: "2018 – 2020. Gameplay systems and internal monitoring tools; profiling, runtime analytics and retention trends.",
    kind: "work",
  },
  {
    when: "2014",
    title: "BSc Computer Science",
    place: "GC University · Lahore",
    text: "2014 – 2018. Thesis: a machine-learning speaker recognition system (voice feature extraction and classification).",
    kind: "study",
  },
];

export type WorkItem = {
  title: string;
  kind: string;
  blurb?: string;
  image: string;
  icon?: string;
  url: string;
  badge?: string;
  cta: string;
  shape: "wide" | "square";
};

export const workTabs = ["Studio", "Mobile", "Web", "XR & Sim", "Roblox"] as const;
export type WorkTab = (typeof workTabs)[number];

export const work: Record<WorkTab, WorkItem[]> = {
  Studio: [
    { title: "Shard Drone: Idle Shooter", kind: "Idle space shooter", blurb: "Auto-shoot crystals, dodge Warden bosses and cross 10 worlds to rescue Princess Lumi.", image: "img/studio/shard-drone.webp", icon: "img/studio/shard-drone-icon.webp", url: "https://play.google.com/store/apps/details?id=com.aq.sharddrone", cta: "Google Play", shape: "wide" },
    { title: "Lumenwatch: Merge Defense TD", kind: "Merge tower defense", blurb: "Aim the lantern beam, merge jar guardians and keep the valley lit until dawn.", image: "img/studio/lumenwatch.webp", icon: "img/studio/lumenwatch-icon.webp", url: "https://play.google.com/store/apps/details?id=com.aquagames.lumenwatch", cta: "Google Play", shape: "wide" },
    { title: "Combward: Bee Tower Defense", kind: "Bee tower defense", blurb: "Build the honeycomb, merge brood into bees and turn the comb to meet each raid.", image: "img/studio/combward.webp", icon: "img/studio/combward-icon.webp", url: "https://play.google.com/store/apps/details?id=com.aquagames.combward", cta: "Google Play", shape: "wide" },
    { title: "Gate Rush: Idle Tycoon", kind: "Idle tycoon", blurb: "Board passengers, upgrade every gate and grow a transport empire across 36 destinations.", image: "img/studio/gate-rush.webp", icon: "img/studio/gate-rush-icon.webp", url: "https://play.google.com/store/apps/details?id=com.aq.gaterushtycoon", cta: "Google Play", shape: "wide" },
    { title: "Fluid It Up!", kind: "Color puzzle", blurb: "Tap a bottle, watch it splash and fill every crate with the matching color. 150 levels.", image: "img/studio/fluid-it-up.webp", icon: "img/studio/fluid-it-up-icon.webp", url: "https://play.google.com/store/apps/details?id=com.aquagames.bottleup", cta: "Google Play", shape: "wide" },
  ],
  Mobile: [
    { title: "Airplane Game Flight Simulator", kind: "Simulation", image: "img/games/airplane-sim.webp", url: "https://play.google.com/store/apps/details?id=com.al.airport", badge: "10M+", cta: "Google Play", shape: "square" },
    { title: "Rush Run (Need to pee)", kind: "Casual", image: "img/games/toilet-rush.webp", url: "https://play.google.com/store/apps/details?id=com.leorus.rushrun", badge: "5M+", cta: "Google Play", shape: "square" },
    { title: "Animal Rescue - Zoo Safari", kind: "Action", image: "img/games/animal-rescue.webp", url: "https://play.google.com/store/apps/details?id=com.al.animalrescue", badge: "5M+", cta: "Google Play", shape: "square" },
    { title: "Arcade Dairy", kind: "Simulation", image: "img/games/farm-cash.webp", url: "https://apps.apple.com/app/id6450735142", badge: "2M+", cta: "App Store", shape: "square" },
    { title: "Emoji Puzzle: Fun Emoji Games", kind: "Puzzle", image: "img/games/emoji-link.webp", url: "https://play.google.com/store/apps/details?id=com.leorus.guess.emoji.puzzle", badge: "1M+", cta: "Google Play", shape: "square" },
    { title: "Popcorn Games: Corn Pop", kind: "Casual", image: "img/games/perfect-popcorn.webp", url: "https://play.google.com/store/apps/details?id=com.lg.perfectpopcorn", badge: "1M+", cta: "Google Play", shape: "square" },
    { title: "4x4 Offroad Jeep Simulator", kind: "Simulation", image: "img/games/offroad-master.webp", url: "https://play.google.com/store/apps/details?id=com.lg.midnightmadness", badge: "50K+", cta: "Google Play", shape: "square" },
    { title: "Smoothie Maker: Juice Game", kind: "Simulation", image: "img/games/juice-master.webp", url: "https://play.google.com/store/apps/details?id=com.lg.smoothiediy", badge: "50K+", cta: "Google Play", shape: "square" },
    { title: "Animal Hunting: Deer Game", kind: "Action", image: "img/games/hunting-season.webp", url: "https://play.google.com/store/apps/details?id=com.leorus.shotguns.shooting.hunter.deer.hunting.sniper", badge: "10K+", cta: "Google Play", shape: "square" },
    { title: "Satismind: Organize Mini Game", kind: "Puzzle", image: "img/games/pack-it-up.webp", url: "https://play.google.com/store/apps/details?id=com.lg.satismind.organize.tiny.game", badge: "10K+", cta: "Google Play", shape: "square" },
    { title: "Screw Game 3D: Jam Pin Puzzle", kind: "Puzzle", image: "img/games/screw-jam.webp", url: "https://play.google.com/store/apps/details?id=com.lg.screw.puzzle.nuts.bolts.game", badge: "10K+", cta: "Google Play", shape: "square" },
    { title: "Color Block Tank Shooter", kind: "Puzzle", image: "img/games/block-cannon.webp", url: "https://play.google.com/store/apps/details?id=com.lg.colorblock.tank.shooter.puzzle", cta: "Google Play", shape: "square" },
  ],
  Web: [
    { title: "Royal Room Poker", kind: "Poker", image: "img/web/royal-room-poker.webp", url: "https://moaazafzal.github.io/poker-proto/", cta: "Play now", shape: "wide" },
    { title: "Ink Fighter", kind: "Shooter", image: "img/web/ink-fighter.webp", url: "https://moaazafzal.github.io/ink-fighter/", cta: "Play now", shape: "wide" },
    { title: "Shadow Ninja RPG", kind: "Adventure RPG", image: "img/web/shadow-ninja-rpg.webp", url: "https://playgama.com/game/shadow-ninja-rpg-enemy-legends", cta: "Play on Playgama", shape: "wide" },
    { title: "Merge House Tycoon", kind: "Merge strategy", image: "img/web/merge-house-tycoon.webp", url: "https://playgama.com/game/merge-house-tycoon-property-empire", cta: "Play on Playgama", shape: "wide" },
    { title: "Water Sort Master", kind: "Puzzle", image: "img/web/water-sort-master.webp", url: "https://playgama.com/game/water-sort-master-color-puzzle", cta: "Play on Playgama", shape: "wide" },
    { title: "Save Princess", kind: "Puzzle adventure", image: "img/web/save-princess.webp", url: "https://playgama.com/game/save-princess", cta: "Play on Playgama", shape: "wide" },
    { title: "Kitty Rescue Rush", kind: "Skill arcade", image: "img/web/kitty-rescue-rush.webp", url: "https://playgama.com/game/kitty-rescue-rush", cta: "Play on Playgama", shape: "wide" },
    { title: "Survival Rush 2D", kind: "Arcade survival", image: "img/web/survival-rush.webp", url: "https://playgama.com/game/survival-rush-2d-black-white-dodge", cta: "Play on Playgama", shape: "wide" },
  ],
  "XR & Sim": [
    { title: "Workshop MR", kind: "Mixed reality safety training", blurb: "Three stations, eight procedures: lockout / tagout, pump maintenance, fire response. Mistakes caught live, scored and debriefed. Runs in the browser too.", image: "img/xr/loto.webp", url: "https://moaazafzal.github.io/moaazafzal-Game-Developer/play/workshop-mr/", cta: "Try in browser", shape: "wide" },
    { title: "Fleetfloor", kind: "Warehouse & robot fleet simulator", blurb: "Lay out a warehouse, run a shift of orders with collision-free robots, rewind any minute and compare two layouts on the same orders.", image: "img/sims/fleetfloor-run.webp", url: "https://moaazafzal.github.io/moaazafzal-Game-Developer/play/fleetfloor/", cta: "Try in browser", shape: "wide" },
  ],
  Roblox: [
    { title: "Rift Safari", kind: "Co-op creature rescue · Roblox", blurb: "An original Roblox experience: explore biomes with friends, calm wild creatures and grow a sanctuary. Luau, Rojo and Blender-made creatures.", image: "img/roblox/rift-safari.webp", icon: "img/roblox/rift-safari-icon.webp", url: "https://www.roblox.com/games/113199103459213", cta: "Play on Roblox", shape: "wide" },
  ],
};

export const skills = [
  "Python", "SQL", "PostgreSQL", "ETL", "OCR", "LLMs", "Docker", "Git", "pytest",
  "Pandas", "Star schema", "Data quality", "AI agents", "Machine learning",
  "Unity", "C#", "Three.js", "TypeScript", "React", "Luau", "Blender",
  "OpenXR", "AR Foundation", "WebGL", "AdMob", "IAP", "Analytics", "LiveOps",
] as const;

export const reviews = [
  { quote: "An absolute genius of a unity coder! I've done multiple orders and each one has been exceptional.", name: "stevevaj", country: "Australia" },
  { quote: "He expertly integrated AdMob, Unity Ads and in app purchases into my Unity game with great attention to detail. Everything works flawlessly.", name: "showtimerivas", country: "United States" },
  { quote: "In simple terms, he knows what he is doing. The best part is that he is organized.", name: "mnassar75", country: "Turkey" },
  { quote: "Moaaz helped me integrate Google AdMob and went above and beyond with the implementation. This guy is Pro.", name: "vzz376", country: "Sweden" },
  { quote: "Best dev I've hired in a very long time.", name: "kieronl566", country: "United Kingdom" },
  { quote: "Moaaz is an absolute pleasure to work with. He exceeded my expectations in numerous ways.", name: "n7soarchangel", country: "United States" },
  { quote: "Moaaz made the process simple and was able to bring my vision to life.", name: "sw33tr00tsceo", country: "United States" },
  { quote: "Thank you so much. Moaaz did far more than expected. Will order again!", name: "g4ut4m4", country: "Austria" },
] as const;

export const links = {
  email: "mailto:moaazafzal@gmail.com",
  linkedin: "https://www.linkedin.com/in/moaaz-afzal-b5a242440/",
  github: "https://github.com/moaazafzal",
  fiverr: "https://www.fiverr.com/amoaaz",
  upwork: "https://www.upwork.com/freelancers/~015926411804dbd9d8",
  studio: "https://pixelharborstudio.web.app",
  gamePortfolio: "https://moaazafzal.github.io/moaazafzal-Game-Developer/",
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Case study", href: "#case" },
  { label: "Career", href: "#career" },
  { label: "Work", href: "#work" },
  { label: "Play", href: "#play" },
] as const;
