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
    keys: ["data", "engineer", "pipeline", "etl", "sagora", "weddell", "legal", "deed", "moniteur", "ocr", "llm", "postgres", "sql"],
    answer: {
      text: "In 2026 I worked as a data engineer at Sagora (Weddell) in Brussels. I built an end-to-end pipeline that classified 19M+ Belgian legal publications into 14 categories, read the deeds with OCR and language models, and loaded them into a database I designed. I compared seven LLMs and brought the estimated cost for about 4 million deeds down to around €2,000.",
      link: { label: "Read the case study", href: "#case" },
    },
  },
  {
    keys: ["game", "games", "unity", "mobile", "android", "ios", "play store", "installs", "c#"],
    answer: {
      text: "Seven years in Unity and C#: 100+ mobile games shipped for publishers and clients, the biggest with 10M+ installs on Google Play, plus browser games and a Roblox experience. Since 2026 I also run my own studio, Pixel Harbor Studio, with five games live.",
      link: { label: "See the games", href: "#work" },
    },
  },
  {
    keys: ["studio", "pixel harbor", "own game", "indie"],
    answer: {
      text: "Pixel Harbor Studio is my own indie studio. Shard Drone, Lumenwatch, Combward, Gate Rush and Fluid It Up! are live on Google Play; I designed, built, tested and published each one.",
      link: { label: "Studio games", href: "#work" },
    },
  },
  {
    keys: ["xr", "vr", "mixed reality", "quest", "simulation", "openxr", "training", "warehouse", "fleet"],
    answer: {
      text: "I build VR / XR simulations in Unity with OpenXR, the XR Interaction Toolkit and AR Foundation: Workshop MR (mixed reality safety training) and Fleetfloor (a warehouse robot-fleet simulator). Both run in a browser too.",
      link: { label: "Try them", href: "#work" },
    },
  },
  {
    keys: ["study", "studies", "education", "master", "msc", "ulb", "vub", "university", "degree", "bachelor"],
    answer: {
      text: "I'm doing an MSc in Computer Science at ULB and VUB in Brussels (2025 – 2027), specialising in Data Science and AI. Before that, a BSc in Computer Science at GC University Lahore, with a thesis on machine-learning speaker recognition.",
      link: { label: "Career & education", href: "#career" },
    },
  },
  {
    keys: ["skill", "skills", "stack", "tech", "tools", "language", "python", "typescript"],
    answer: {
      text: "Data side: Python, SQL, PostgreSQL, ETL, OCR, LLM extraction and evaluation, Docker, pytest. Game side: Unity, C#, Three.js, TypeScript, Luau, Blender, OpenXR, plus ads, purchases and analytics.",
      link: { label: "Skills", href: "#skills" },
    },
  },
  {
    keys: ["hire", "available", "job", "work with", "freelance", "contract", "open to", "opportunit", "rate", "price"],
    answer: {
      text: "For data engineering or AI roles, and for Unity or game projects, the quickest way to reach me is email. I'm based in Brussels.",
      link: { label: "Email me", href: links.email },
    },
  },
  {
    keys: ["contact", "email", "mail", "reach", "linkedin", "github", "message"],
    answer: {
      text: "Email moaazafzal@gmail.com, or find me on LinkedIn and GitHub. Links are at the bottom of the page.",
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
    keys: ["review", "client", "fiverr", "rating", "testimonial"],
    answer: {
      text: "On Fiverr I have a 5.0 rating from 118 client reviews, mostly Unity development, ads and in-app purchase integration.",
      link: { label: "Read some", href: "#reviews" },
    },
  },
  {
    keys: ["mini game", "sort", "play", "fun", "game on this"],
    answer: { text: "Try Sort the Deeds: route Belgian journal headings into the right bin before they land.", link: { label: "Play it", href: "#play" } },
  },
  {
    keys: ["hello", "hi", "hey", "salut", "hallo"],
    answer: { text: "Hi! Ask me about my data engineering work, my games, my studies or how to reach me." },
  },
];

const SUGGESTIONS = ["What did you build at Sagora?", "Which games have you shipped?", "How can I hire you?", "What are you studying?"];

function answerFor(q: string): Answer {
  const s = q.toLowerCase();
  let best: Intent | null = null;
  let bestScore = 0;
  for (const it of INTENTS) {
    let score = 0;
    for (const k of it.keys) if (s.includes(k)) score += k.length > 4 ? 2 : 1;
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
          <img src={`${import.meta.env.BASE_URL}img/moaaz.webp`} alt="" width={36} height={36} />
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
