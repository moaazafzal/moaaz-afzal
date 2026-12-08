import { useEffect, useState } from "react";
import { career, caseStudy, links, pillars, profile, projects, skillGroups, skills, stats } from "../data/content";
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
          <span className="pulse" /> {profile.title} · {profile.location}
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
            See the case study
          </a>
          <a className="btn" href="#projects">
            Browse projects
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
            Messy data in, <em>trusted answers</em> out.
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
          From raw files to answers you can trust.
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
          From software engineering to data and AI.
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
              {c.stack && (
                <ul className="chips tl-chips">
                  {c.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              <span className="tl-kind mono">{c.kind === "study" ? "education" : "work"}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- projects */

export function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Projects
        </p>
        <h2 className="h2" data-reveal>
          Things I've built with data and AI.
        </h2>
        <div className="proj-grid">
          {projects.map((p, i) => (
            <article className={`proj-card ${i < 4 ? "wide" : ""} ${p.links ? "linked" : ""}`} key={p.title} data-reveal>
              <div className="proj-img">
                <img src={asset(p.image.src)} alt={p.image.alt} width={1200} height={750} loading="lazy" decoding="async" />
                {p.image.tag && <span className="proj-tag mono">{p.image.tag}</span>}
              </div>
              <div className="proj-body">
                <span className="proj-kicker mono">{p.kicker}</span>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                <ul className="chips">
                  {p.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className={`proj-cta ${p.links ? "" : "muted"}`}>
                  {p.links
                    ? p.links.map((l) => {
                        const local = l.href.startsWith("#");
                        return (
                          <a
                            href={l.href}
                            key={l.href}
                            aria-label={`${l.label}: ${p.title}`}
                            {...(local ? {} : { target: "_blank", rel: "noreferrer" })}
                          >
                            {l.label} {local ? "→" : "↗"}
                          </a>
                        );
                      })
                    : p.note}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="work-note" data-reveal>
          More code on{" "}
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- skills */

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
          {skillGroups.map((g) => (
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
    { label: "Email", href: links.email },
  ];
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <p className="eyebrow" data-reveal>
          Contact
        </p>
        <h2 className="contact-big" data-reveal>
          Got messy data? <br />
          Let's talk.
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
