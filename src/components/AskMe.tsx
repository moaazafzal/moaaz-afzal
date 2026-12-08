import { useEffect, useRef, useState } from "react";
import { links } from "../data/content";

/**
 * A small "ask me" assistant that answers from this site's own content.
 * No AI model and no server: questions are matched against keyword intents.
 * It says so in its first message, so nobody mistakes it for a chatbot.
 */

type Answer = { text: string; link?: { label: string; href: string } };
type Intent = { keys: string[]; answer: Answer };

const INTENTS: Intent[] = [
  {
    keys: ["sagora", "weddell", "legal", "deed", "moniteur", "internship", "case study", "pipeline", "etl"],
    answer: {
      text: "In 2026 I worked as a data engineer at Sagora (Weddell) in Brussels. I built an end-to-end pipeline that classified 19M+ Belgian legal publications into 14 categories, read the deeds with OCR and language models, and loaded them into a database I designed. I compared seven LLMs and brought the estimated cost for about 4 million deeds down to around €2,000.",
      link: { label: "Read the case study", href: "#case" },
    },
  },
  {
    keys: ["data engineer", "data", "database", "postgres", "sql", "warehouse", "schema", "quality"],
    answer: {
      text: "I build data systems end to end: Python and SQL ETL, relational modelling (star schema, DBML), PostgreSQL, data-quality checks and Docker. My main project so far is the Sagora legal-deeds pipeline; I also built HitSeer AI, which collects app-store data into PostgreSQL around the clock, and benchmarked Citus, sharded MongoDB and PostgreSQL with a ULB course team.",
      link: { label: "See projects", href: "#projects" },
    },
  },
  {
    keys: ["ai", "llm", "gpt", "gemini", "rag", "vector", "embedding", "ocr", "machine learning", "ml", "model", "agent"],
    answer: {
      text: "On the AI side: OCR and schema-based LLM extraction with a validated evaluation set (Sagora), SmartStudy, a RAG tutor on Google Cloud built in a ULB team with Vertex AI embeddings and MongoDB Atlas Vector Search, an MCP server that lets AI agents query HitSeer's database, and a Minimax / CSP game AI.",
      link: { label: "See projects", href: "#projects" },
    },
  },
  {
    keys: ["project", "projects", "built", "github", "portfolio", "smartstudy", "appshelf", "bingo", "benchmark"],
    answer: {
      text: "Seven projects are on this page: the Sagora legal-deeds pipeline, HitSeer AI (game market intelligence, live online), SmartStudy (RAG on Google Cloud), a Play Store and App Store scraper, AppShelf AI (app-store data platform with FastAPI, PostgreSQL and Celery), a distributed database benchmark and a Bingo AI.",
      link: { label: "Projects", href: "#projects" },
    },
  },
  {
    keys: ["hitseer", "scraper", "scraping", "scrape", "crawler", "play store", "app store", "mcp", "market"],
    answer: {
      text: "Two of my projects collect app-store data. HitSeer AI tracks 70,000+ games from the App Store, Google Play and Steam in PostgreSQL and refreshes its live site about every hour. The scraper finds games that had no update since a chosen date, with 29,000+ games collected so far.",
      link: { label: "See projects", href: "#projects" },
    },
  },
  {
    keys: ["leorus", "before", "previous", "experience", "software engineer", "dashboard", "analytics", ".net", "c#", "firebase"],
    answer: {
      text: "From 2022 to 2025 I was a software engineer at Leorus Games, building applications and custom analytics dashboards with C# / .NET, Python, SQL, PostgreSQL and Firebase.",
      link: { label: "Career", href: "#career" },
    },
  },
  {
    keys: ["study", "studies", "education", "master", "msc", "ulb", "vub", "university", "degree"],
    answer: {
      text: "I'm doing an MSc in Computer Science at ULB and VUB in Brussels (Sep 2025 – Aug 2027), specialising in Data Science and AI: machine learning, databases, AI agents.",
      link: { label: "Career & education", href: "#career" },
    },
  },
  {
    keys: ["skill", "skills", "stack", "tech", "tools", "python", "cloud", "docker", "claude", "liveops"],
    answer: {
      text: "Python, SQL, PostgreSQL, ETL, Docker, Git, pytest and Claude Code for data engineering, plus analytics and LiveOps; OCR, LLM extraction and evaluation, RAG, vector search and LangChain for AI; Google Cloud, MongoDB Atlas, Firebase, FastAPI, Streamlit and C# / .NET around them.",
      link: { label: "Toolbox", href: "#skills" },
    },
  },
  {
    keys: ["hire", "available", "job", "work with", "freelance", "contract", "open to", "opportunit", "role", "position"],
    answer: {
      text: "For data engineering and AI roles, the quickest way to reach me is email. I'm based in Brussels.",
      link: { label: "Email me", href: links.email },
    },
  },
  {
    keys: ["contact", "email", "mail", "reach", "linkedin", "message"],
    answer: {
      text: "Email afzalmoaaz@gmail.com, or find me on LinkedIn and GitHub. Links are at the bottom of the page.",
      link: { label: "Contact", href: "#contact" },
    },
  },
  {
    keys: ["where", "location", "based", "live", "brussels", "belgium", "country"],
    answer: { text: "I'm based in Brussels, Belgium." },
  },
  {
    keys: ["speak", "languages", "english", "french", "dutch", "urdu"],
    answer: { text: "English (C1), Urdu (native), and beginner French and Dutch." },
  },
  {
    keys: ["mini game", "sort", "play", "fun", "classifier"],
    answer: { text: "Try Sort the Deeds: route Belgian journal headings into the right bin before they land. It's the first job my pipeline does, 19 million times.", link: { label: "Play it", href: "#play" } },
  },
  {
    keys: ["hello", "hi", "hey", "salut", "hallo"],
    answer: { text: "Hi! Ask me about my data engineering work, my AI projects, my studies or how to reach me." },
  },
];

const SUGGESTIONS = ["What did you build at Sagora?", "Which AI projects have you built?", "What are you studying?", "How can I hire you?"];

function answerFor(q: string): Answer {
  const s = q.toLowerCase();
  const words = s.split(/[^a-z0-9#.+]+/);
  let best: Intent | null = null;
  let bestScore = 0;
  for (const it of INTENTS) {
    let score = 0;
    for (const k of it.keys) {
      // short keys ("ai", "ml", "hi") must be whole words, or "available" would match "ai"
      const hit = k.length <= 3 ? words.includes(k) : s.includes(k);
      if (hit) score += k.length > 4 ? 2 : 1;
    }
    if (score > bestScore) {
      best = it;
      bestScore = score;
    }
  }
  return best
    ? best.answer
    : { text: "I don't have an answer for that one here. Send me an email and I'll reply myself.", link: { label: "Email me", href: links.email } };
}

type Msg = { from: "me" | "you"; text: string; link?: Answer["link"] };

export default function AskMe() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "me", text: "Hi, I'm Moaaz's site. Ask me anything about his work. I answer from this page's own content, instantly. No AI model, no tracking." },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const ask = (q: string) => {
    if (!q.trim()) return;
    const a = answerFor(q);
    setMsgs((m) => [...m, { from: "you", text: q }, { from: "me", text: a.text, link: a.link }]);
    setInput("");
  };

  const follow = (href: string) => {
    if (href.startsWith("#")) setOpen(false);
  };

  return (
    <>
      <button className={`ask-fab ${open ? "is-open" : ""}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="ask-panel">
        <span className="ask-dot" />
        {open ? "Close" : "Ask about me"}
      </button>
      <div id="ask-panel" className={`ask-panel ${open ? "is-open" : ""}`} role="dialog" aria-label="Ask about Moaaz" aria-hidden={!open}>
        <div className="ask-head">
          <img src={`${import.meta.env.BASE_URL}img/moaaz-256.webp`} alt="" width={36} height={36} />
          <div>
            <b>Ask about Moaaz</b>
            <span>Answers from this site · instant</span>
          </div>
        </div>
        <div className="ask-list" ref={listRef}>
          {msgs.map((m, i) => (
            <div key={i} className={`ask-msg ${m.from}`}>
              <p>{m.text}</p>
              {m.link && (
                <a href={m.link.href} onClick={() => follow(m.link!.href)} target={m.link.href.startsWith("#") ? undefined : "_blank"} rel="noreferrer">
                  {m.link.label} →
                </a>
              )}
            </div>
          ))}
        </div>
        <div className="ask-chips">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => ask(s)} tabIndex={open ? 0 : -1}>
              {s}
            </button>
          ))}
        </div>
        <form
          className="ask-form"
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a question…" aria-label="Your question" tabIndex={open ? 0 : -1} />
          <button type="submit" aria-label="Send" tabIndex={open ? 0 : -1}>
            ↑
          </button>
        </form>
      </div>
    </>
  );
}
