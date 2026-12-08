/**
 * All text on the site lives here. Every figure has a source; keep it that way.
 *
 * The site presents Moaaz as an AI & data engineer (owner's decision, Dec 2026).
 * Game-development work is not shown as a role or a portfolio here.
 *
 *  - Sagora / Weddell data engineering role (Jun – Sep 2026), case study, MSc and
 *    skills: Moaaz's own LinkedIn profile (linkedin.com/in/moaaz-afzal-b5a242440),
 *    December 2026. The case study only states what that profile says publicly.
 *  - Leorus Games (Software Engineer, 2022 – 2025: applications and custom
 *    analytics dashboards; C# / .NET, Python, SQL, PostgreSQL, Firebase) and the
 *    MSc wording: given by Moaaz directly, December 2026.
 *  - Roles before 2022 and the BSc are deliberately not shown (owner, Dec 2026).
 *  - Projects: the public READMEs of his GitHub repos (smartstudy-app-rag,
 *    AppShelf-AI, bingo-ai-project) and the README of his private ULB benchmark
 *    repo (distributed-db-citus-vs-citus, not linked).
 *  - HitSeer AI: its public README and the live site (74,801 games on 8 Dec 2026, 31 MCP
 *    tools). Scraper: README and database of his private repo play-store-stale-games
 *    (29,679 games on 7 Dec 2026, not linked).
 *  - Team projects: SmartStudy (three people, named in its app) and the database
 *    benchmark (four people, named in its report).
 *  - Project images: Docs/project-images (how each one was made).
 */

export const profile = {
  name: "Moaaz Afzal",
  first: "Moaaz",
  last: "Afzal",
  title: "AI & Data Engineer",
  roles: ["data pipelines", "LLM extraction tools", "RAG systems", "ETL workflows", "analytics dashboards"],
  location: "Brussels, Belgium",
  email: "afzalmoaaz@gmail.com",
  photo: "img/moaaz.webp",
  tagline: "I turn messy documents into clean, structured data that people and AI agents can query.",
  about: [
    "I build data systems end to end: take raw files, clean and standardise them, pull out what matters with OCR and language models, and load it into a database that people and AI agents can rely on.",
    "In 2026 I worked as a data engineer at Sagora (Weddell) in Brussels, turning 19 million Belgian legal publications into structured data. Alongside, I'm doing a Master in Computer Science at ULB and VUB, specialising in Data Science and AI.",
    "Before that I spent seven years writing production software, most recently as a software engineer at Leorus Games, building applications and custom analytics dashboards. That is where the habit started: if it can't be measured, it isn't finished.",
  ],
} as const;

export const stats = [
  { value: 19, suffix: "M+", label: "legal publications classified" },
  { value: 14, suffix: "", label: "document categories in the classifier" },
  { value: 7, suffix: "", label: "LLMs benchmarked on a validated set" },
  { value: 7, suffix: "+", label: "years building production software" },
] as const;

export const pillars = [
  {
    tag: "01",
    title: "Data engineering",
    line: "Pipelines that take raw files to clean tables: Python and SQL ETL, relational modelling, PostgreSQL, data-quality checks, all reproducible in Docker.",
    tools: ["Python", "SQL", "PostgreSQL", "ETL", "Star schema", "Docker", "Git"],
    href: "#case",
  },
  {
    tag: "02",
    title: "AI & LLMs",
    line: "OCR on scanned documents, schema-based LLM extraction, retrieval-augmented generation with vector search, and the evaluation sets that show what works and what it costs.",
    tools: ["LLMs", "OCR", "RAG", "Embeddings", "Vertex AI", "LangChain", "Evaluation"],
    href: "#projects",
  },
  {
    tag: "03",
    title: "Analytics & applications",
    line: "Dashboards, benchmarks and the applications around the data, so the numbers reach the people who act on them.",
    tools: ["Dashboards", "Pandas", "C# / .NET", "Firebase", "FastAPI", "Streamlit"],
    href: "#projects",
  },
] as const;

/** The featured case study. Wording limited to what Moaaz's LinkedIn states publicly. */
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

export type CareerItem = { when: string; title: string; place: string; text: string; kind: "work" | "study"; stack?: string[] };

export const career: CareerItem[] = [
  {
    when: "2026",
    title: "Data Engineer",
    place: "Sagora Analytics (Weddell) · Brussels",
    text: "Jun – Sep 2026. End-to-end pipeline that turns Belgian legal publications into structured data: classification, OCR, LLM extraction, evaluation, database design and handover.",
    kind: "work",
    stack: ["Python", "SQL", "PostgreSQL", "OCR", "LLMs", "Docker"],
  },
  {
    when: "2025",
    title: "MSc Computer Science",
    place: "Université libre de Bruxelles & Vrije Universiteit Brussel",
    text: "Sep 2025 – Aug 2027. Specialisation in Data Science and Artificial Intelligence: machine learning, databases, AI agents.",
    kind: "study",
  },
  {
    when: "2022",
    title: "Software Engineer",
    place: "Leorus Games",
    text: "Jan 2022 – Jul 2025. Built applications and custom dashboards for analytics.",
    kind: "work",
    stack: ["C# / .NET", "Python", "SQL", "PostgreSQL", "Firebase"],
  },
];

export type Project = {
  title: string;
  kicker: string;
  blurb: string;
  stack: string[];
  /** 1200 x 750 in public/img/projects. `tag` says so when it does not show real data. */
  image: { src: string; alt: string; tag?: string };
  /** The first link is the one the whole card opens. */
  links?: { label: string; href: string }[];
  note?: string;
};

/** Order matters: the first four are the wide cards, the last three the small ones. */
export const projects: Project[] = [
  {
    title: "Legal deeds to structured data",
    kicker: "Data engineering · Sagora · 2026",
    blurb: "Classified 19M+ Belgian legal publications, then read ≈ 4M deeds with OCR and a language model into a fixed schema, validated against a hand-checked reference set and loaded into PostgreSQL.",
    stack: ["Python", "PostgreSQL", "OCR", "LLMs", "pytest"],
    image: {
      src: "img/projects/deeds.webp",
      alt: "A scanned French deed with the company, person, role and date highlighted, each connected to a field in a database record",
      tag: "Illustration",
    },
    links: [{ label: "Read the case study", href: "#case" }],
  },
  {
    title: "HitSeer AI: game market intelligence",
    kicker: "Data platform · AI agents · 2026",
    blurb: "Collects App Store, Google Play and Steam data into PostgreSQL: charts, releases, updates, studios and ads for 70,000+ games. GitHub Actions refreshes the live site about every hour. In the full app, AI agents query the database through an MCP server with 31 tools.",
    stack: ["Python", "PostgreSQL", "FastAPI", "React", "MCP", "GitHub Actions"],
    image: {
      src: "img/projects/hitseer.webp",
      alt: "HitSeer AI overview page: 75K games tracked, 24K studios and a bar chart of game releases per day",
    },
    links: [
      { label: "Live site", href: "https://hitseer-ai.web.app" },
      { label: "GitHub", href: "https://github.com/moaazafzal/hitseer-ai" },
    ],
  },
  {
    title: "SmartStudy: RAG tutor on Google Cloud",
    kicker: "RAG · Cloud · ULB team project · 2026",
    blurb: "A tutor for lecture PDFs. An upload triggers a Cloud Function that extracts and chunks the text, embeds it with Vertex AI and stores it in MongoDB Atlas Vector Search. A Streamlit app on Cloud Run answers with Gemini, cites the pages and builds quizzes.",
    stack: ["Cloud Run", "Cloud Functions", "Vertex AI", "Vector search", "LangChain", "Streamlit"],
    image: {
      src: "img/projects/smartstudy.webp",
      alt: "A lecture PDF, a cloud of points with the five nearest to a question highlighted, and an answer that cites the PDF page",
      tag: "Illustration",
    },
    links: [{ label: "GitHub", href: "https://github.com/moaazafzal/smartstudy-app-rag" }],
  },
  {
    title: "Play Store and App Store scraper",
    kicker: "Web scraping · Data collection · 2026",
    blurb: "Finds games that had no update since any date you pick. The stores can't be searched by date, so a crawler decides which page to open next, saves every result at once and continues where it stopped. 29,000+ games collected, with a dashboard, filters and Excel export.",
    stack: ["Python", "SQLite", "Streamlit", "Pandas", "Web scraping"],
    image: {
      src: "img/projects/scraper.webp",
      alt: "Results page of the scraper: a table of games not updated since a chosen date, with developer, last update, installs and ratings",
      tag: "Demo data",
    },
    note: "Private repository",
  },
  {
    title: "AppShelf AI: app-store data platform",
    kicker: "Data platform · 2026",
    blurb: "Scrapes Google Play and the App Store into PostgreSQL and finds apps that haven't been updated since a chosen date. Generic date-filter engine, background rescans and CSV / JSON export, behind a FastAPI service and a dashboard.",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Celery", "Redis", "Playwright"],
    image: {
      src: "img/projects/appshelf.webp",
      alt: "AppShelf AI dashboard with the number of matching apps, the date filter and the scan form",
      tag: "Demo data",
    },
    links: [{ label: "GitHub", href: "https://github.com/moaazafzal/AppShelf-AI" }],
  },
  {
    title: "Distributed database benchmark",
    kicker: "Advanced databases · ULB · 2025",
    blurb: "A reproducible YCSB benchmark of Citus (distributed PostgreSQL), a sharded MongoDB cluster and single-node PostgreSQL in Docker, from 1K to 1M records, with a Python script that turns raw runs into summaries and plots.",
    stack: ["PostgreSQL", "Citus", "MongoDB", "YCSB", "Docker", "Pandas"],
    image: {
      src: "img/projects/benchmark.webp",
      alt: "Bar chart of operations per second with 1M records and 8 threads: PostgreSQL 3,908, Citus 1,610, MongoDB 1,404",
    },
    note: "Course project, team of four",
  },
  {
    title: "Bingo vs AI: search and constraints",
    kicker: "Artificial intelligence · 2026",
    blurb: "Play Bingo against an AI that picks numbers with one of two strategies: Minimax look-ahead or a CSP-inspired constraint solver.",
    stack: ["Python", "Minimax", "CSP", "Pygame"],
    image: {
      src: "img/projects/bingo.webp",
      alt: "Two 5 by 5 Bingo boards in mid-game: the player has completed 1 line, the AI 4",
    },
    links: [{ label: "GitHub", href: "https://github.com/moaazafzal/bingo-ai-project" }],
  },
];

export const skillGroups = [
  { name: "Data & AI", items: ["Python", "SQL", "PostgreSQL", "ETL pipelines", "Star schema / DBML", "Data quality", "OCR", "LLM extraction & evaluation", "AI agents", "Analytics & LiveOps", "Docker", "pytest", "Claude Code"] },
  { name: "LLMs & machine learning", items: ["RAG", "Vector search", "Embeddings", "LangChain", "Vertex AI / Gemini", "Machine learning"] },
  { name: "Cloud & applications", items: ["Google Cloud", "MongoDB Atlas", "Firebase", "FastAPI", "Celery / Redis", "Streamlit", "C# / .NET", "Pandas", "Dashboards", "Git"] },
] as const;

export const skills = [
  "Python", "SQL", "PostgreSQL", "ETL", "OCR", "LLMs", "RAG", "Docker", "Git", "pytest",
  "Pandas", "Star schema", "Data quality", "AI agents", "Machine learning", "Vector search",
  "Embeddings", "LangChain", "Vertex AI", "Cloud Run", "MongoDB", "Firebase", "FastAPI",
  "Celery", "Redis", "Streamlit", "C#", ".NET", "Gemini", "Dashboards", "Claude Code", "Analytics", "LiveOps",
] as const;

export const links = {
  email: "mailto:afzalmoaaz@gmail.com",
  linkedin: "https://www.linkedin.com/in/moaaz-afzal-b5a242440/",
  github: "https://github.com/moaazafzal",
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Case study", href: "#case" },
  { label: "Projects", href: "#projects" },
  { label: "Career", href: "#career" },
  { label: "Play", href: "#play" },
] as const;
