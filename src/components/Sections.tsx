import { useEffect, useState } from "react";
import { career, caseStudy, links, pillars, profile, reviews, skills, stats, work, workTabs, type WorkTab } from "../data/content";
import SkillSphere from "./SkillSphere";
import SortGame from "./SortGame";

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;

/* ------------------------------------------------------------------ hero */

export function Hero() {
  const [role, setRole] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <p className="kicker" data-hero>
          <span className="pulse" /> {profile.location}
        </p>
        <h1 className="hero-name" aria-label={profile.name}>
          <span className="line" data-split>
            {profile.first}
          </span>
          <span className="line outline" data-split>
            {profile.last}
          </span>
        </h1>
        <p className="hero-role" data-hero>
          <span className="hero-role-fixed">I build</span>
          <span className="hero-role-swap" key={role}>
            {profile.roles[role]}
          </span>
        </p>
        <p className="hero-tag" data-hero>
          {profile.tagline}
        </p>
        <div className="hero-cta" data-hero>
          <a className="btn btn-accent" href="#case">
            See the data case study
          </a>
          <a className="btn" href="#work">
            Browse my games
          </a>
        </div>
      </div>
      <div className="hero-caption" data-hero>
        <span>scroll</span>
        <i />
        <span className="mono">noise → structure</span>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- about */

export function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div className="about-photo" data-reveal>
          <img src={asset(profile.photo)} alt="Moaaz Afzal" width={440} height={440} loading="lazy" />
          <div className="about-photo-tag mono">Brussels · MSc CS @ ULB & VUB</div>
        </div>
        <div>
          <p className="eyebrow" data-reveal>
            About me
          </p>
          <h2 className="h2" data-reveal>
            Two crafts, <em>one habit</em>: measure everything.
          </h2>
          {profile.about.map((p, i) => (
            <p className="lead" key={i} data-reveal>
              {p}
            </p>
          ))}
        </div>
      </div>
      <div className="wrap stats">
        {stats.map((s) => (
          <div className="stat" key={s.label} data-reveal>
            <b>
              <span data-count={s.value}>0</span>
              {s.suffix}
            </b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- pillars */

export function Pillars() {
  return (
    <section className="section" id="what">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          What I do
        </p>
        <h2 className="h2" data-reveal>
          Three kinds of work, one engineer.
        </h2>
        <div className="pillars">
          {pillars.map((p) => (
            <a className="pillar" href={p.href} key={p.tag} data-reveal>
              <span className="pillar-tag mono">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.line}</p>
              <ul className="chips">
                {p.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <span className="pillar-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ case study */

export function CaseStudy() {
  return (
    <section className="section case" id="case">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          {caseStudy.kicker}
        </p>
        <h2 className="h2 case-title" data-reveal>
          {caseStudy.title}
        </h2>
        <p className="lead case-summary" data-reveal>
          {caseStudy.summary}
        </p>

        <div className="pipeline" data-pipeline>
          <div className="pipeline-track">
            <div className="pipeline-fill" />
          </div>
          {caseStudy.steps.map((s, i) => (
            <div className="pipe-step" key={s.k} data-step>
              <span className="pipe-node">{String(i + 1).padStart(2, "0")}</span>
              <h4>{s.k}</h4>
              <p>{s.v}</p>
            </div>
          ))}
        </div>

        <div className="case-results">
          {caseStudy.results.map((r) => (
            <div className="case-result" key={r.label} data-reveal>
              <b>{r.value}</b>
              <span>{r.label}</span>
            </div>
          ))}
        </div>

        <div className="case-bottom">
          <ul className="case-points">
            {caseStudy.points.map((p) => (
              <li key={p} data-reveal>
                {p}
              </li>
            ))}
          </ul>
          <aside className="case-aside" data-reveal>
            <span className="quote-mark">“</span>
            <p>{caseStudy.recommendation}</p>
            <ul className="chips">
              {caseStudy.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- career */

export function Career() {
  return (
    <section className="section" id="career">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Career & education
        </p>
        <h2 className="h2" data-reveal>
          From game studios in Lahore to data in Brussels.
        </h2>
        <div className="timeline" data-timeline>
          <div className="timeline-line">
            <div className="timeline-fill" />
          </div>
          {career.map((c, i) => (
            <article className={`tl-item ${i % 2 ? "right" : "left"} ${c.kind}`} key={c.title + c.place} data-reveal>
              <span className="tl-dot" />
              <span className="tl-when mono">{c.when}</span>
              <h3>{c.title}</h3>
              <h4>{c.place}</h4>
              <p>{c.text}</p>
              <span className="tl-kind mono">{c.kind === "study" ? "education" : "work"}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ work */

export function Work() {
  const [tab, setTab] = useState<WorkTab>("Studio");
  const items = work[tab];
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="work-head">
          <div>
            <p className="eyebrow" data-reveal>
              Selected work
            </p>
            <h2 className="h2" data-reveal>
              Games and simulations you can play right now.
            </h2>
          </div>
          <div className="tabs" role="tablist" data-reveal>
            {workTabs.map((t) => (
              <button key={t} role="tab" aria-selected={t === tab} className={t === tab ? "on" : ""} onClick={() => setTab(t)}>
                {t} <sup>{work[t].length}</sup>
              </button>
            ))}
          </div>
        </div>
        <div className={`work-grid ${items[0].shape}`} key={tab}>
          {items.map((w, i) => (
            <a className={`work-card ${w.shape}`} href={w.url} target="_blank" rel="noreferrer" key={w.title} style={{ animationDelay: `${i * 60}ms` }}>
              <div className="work-img">
                <img src={asset(w.image)} alt={w.title} loading="lazy" />
                {w.badge && <span className="badge">{w.badge} installs</span>}
              </div>
              <div className="work-body">
                <div className="work-title">
                  {w.icon && <img className="work-icon" src={asset(w.icon)} alt="" loading="lazy" width={40} height={40} />}
                  <div>
                    <h3>{w.title}</h3>
                    <span className="mono">{w.kind}</span>
                  </div>
                </div>
                {w.blurb && <p>{w.blurb}</p>}
                <span className="work-cta">{w.cta} ↗</span>
              </div>
            </a>
          ))}
        </div>
        <p className="work-note" data-reveal>
          Install counts are Google Play's public buckets (floors), except Arcade Dairy (App Store, my own figure). More in my{" "}
          <a href={links.gamePortfolio} target="_blank" rel="noreferrer">
            game developer portfolio
          </a>{" "}
          and on my studio site,{" "}
          <a href={links.studio} target="_blank" rel="noreferrer">
            Pixel Harbor Studio
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- skills */

const SKILL_GROUPS = [
  { name: "Data & AI", items: ["Python", "SQL", "PostgreSQL", "ETL pipelines", "Star schema / DBML", "OCR", "LLM extraction & evaluation", "Docker", "pytest", "AI agents"] },
  { name: "Games & 3D", items: ["Unity", "C#", "Three.js", "TypeScript / React", "Luau (Roblox)", "Blender", "Shaders"] },
  { name: "XR & product", items: ["OpenXR", "XR Interaction Toolkit", "AR Foundation", "AdMob & mediation", "In-app purchases", "Analytics & LiveOps"] },
];

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap skills-grid">
        <div>
          <p className="eyebrow" data-reveal>
            Toolbox
          </p>
          <h2 className="h2" data-reveal>
            Tools I reach for.
          </h2>
          {SKILL_GROUPS.map((g) => (
            <div className="skill-group" key={g.name} data-reveal>
              <h3 className="mono">{g.name}</h3>
              <ul className="chips">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div data-reveal>
          <SkillSphere items={skills} />
          <p className="sphere-hint mono">drag to spin</p>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- reviews */

export function Reviews() {
  const row = [...reviews, ...reviews];
  return (
    <section className="section reviews" id="reviews">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Clients say
        </p>
        <h2 className="h2" data-reveal>
          5.0 from 118 reviews on{" "}
          <a href={links.fiverr} target="_blank" rel="noreferrer">
            Fiverr
          </a>
          .
        </h2>
      </div>
      <div className="marquee" aria-label="Client reviews">
        <div className="marquee-track">
          {row.map((r, i) => (
            <figure className="review" key={i} aria-hidden={i >= reviews.length}>
              <span className="stars" aria-label="5 stars">
                ★★★★★
              </span>
              <blockquote>{r.quote}</blockquote>
              <figcaption className="mono">
                {r.name} · {r.country}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ play */

export function Play() {
  return (
    <section className="section" id="play">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Playground
        </p>
        <h2 className="h2" data-reveal>
          Can you beat a classifier?
        </h2>
        <div data-reveal>
          <SortGame />
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- contact */

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = links.email;
    }
  };
  const socials = [
    { label: "LinkedIn", href: links.linkedin },
    { label: "GitHub", href: links.github },
    { label: "Fiverr", href: links.fiverr },
    { label: "Upwork", href: links.upwork },
    { label: "Pixel Harbor Studio", href: links.studio },
  ];
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Contact
        </p>
        <h2 className="contact-big" data-reveal>
          Have data to tame <br />
          or a game to ship?
        </h2>
        <div className="contact-row" data-reveal>
          <a className="btn btn-accent btn-lg" href={links.email}>
            {profile.email}
          </a>
          <button className="btn btn-lg" onClick={copy}>
            {copied ? "Copied ✓" : "Copy email"}
          </button>
        </div>
        <ul className="socials" data-reveal>
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer">
                {s.label} <span>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} Moaaz Afzal</span>
        <span className="mono">React · TypeScript · Three.js · GSAP</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
