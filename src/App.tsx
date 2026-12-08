import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ParticleField } from "./three/ParticleField";
import { Cursor, Loader, Nav, Progress } from "./components/Chrome";
import { About, CaseStudy, Career, Contact, Hero, Pillars, Play, Projects, Skills } from "./components/Sections";
import AskMe from "./components/AskMe";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<ParticleField | null>(null);
  const [ready, setReady] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 3D field
  useEffect(() => {
    const canvas = canvasRef.current!;
    let field: ParticleField | null = null;
    try {
      const mobile = window.innerWidth < 760;
      field = new ParticleField(canvas, { count: mobile ? 3600 : 9000, reducedMotion: reduced });
      fieldRef.current = field;
    } catch {
      canvas.style.display = "none"; // no WebGL: the page still works
    }
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 2500))]).then(() => setReady(true));
    return () => field?.dispose();
  }, [reduced]);

  // smooth scroll + scroll-driven animation
  useLayoutEffect(() => {
    if (!ready) return;
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    // in-page links (including ones rendered later, e.g. in the Ask panel)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const el = id === "#top" ? document.body : document.querySelector<HTMLElement>(id);
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { offset: id === "#top" ? 0 : -70 });
      else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    };
    document.addEventListener("click", onClick);
    if (!reduced) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      const field = fieldRef.current;
      // intro
      const tl = gsap.timeline({ delay: 0.55 });
      if (field) tl.to(field.introUniform, { value: 1, duration: 2.2, ease: "power3.out" }, 0);
      tl.from("[data-split] .ch", { yPercent: 110, opacity: 0, duration: 1, ease: "power4.out", stagger: 0.035 }, 0.15)
        .from("[data-hero]", { y: 24, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.5)
        .from(".nav", { y: -30, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.6);

      // particles: noise → structure across the hero and about sections
      if (field) {
        ScrollTrigger.create({
          trigger: "#top",
          start: "top top",
          endTrigger: "#about",
          end: "center center",
          scrub: true,
          onUpdate: (s) => field.setProgress(s.progress),
        });
        // fade the scene out while "What I do" comes in, then stop rendering it
        ScrollTrigger.create({
          trigger: "#what",
          start: "top bottom",
          end: "top 15%",
          scrub: true,
          onUpdate: (s) => {
            canvasRef.current!.style.opacity = String(1 - s.progress);
            field.setVisible(s.progress < 0.999);
          },
          onLeave: () => field.setVisible(false),
          onEnterBack: () => field.setVisible(true),
        });
      }

      // generic reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform,opacity", // a leftover inline transform would block the CSS hover lift
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // count-ups
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(o.v).toString()),
        });
      });

      // pipeline: fill line and light steps as you scroll through it
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
      gsap.fromTo(
        ".pipeline-fill",
        { scaleX: 0, scaleY: 0 },
        {
          scaleX: 1,
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-pipeline]",
            start: "top 75%",
            end: "bottom 45%",
            scrub: true,
            onUpdate: (s) => steps.forEach((st, i) => st.classList.toggle("lit", s.progress >= i / steps.length)),
          },
        },
      );

      // timeline line
      gsap.fromTo(
        ".timeline-fill",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-timeline]", start: "top 70%", end: "bottom 60%", scrub: true } },
      );
    });

    return () => {
      ctx.revert();
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [ready, reduced]);

  // split hero letters before animating (render-time split keeps SSR-free and simple)
  useLayoutEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
      if (el.dataset.done) return;
      const text = el.textContent || "";
      el.innerHTML = text
        .split("")
        .map((c) => `<span class="ch-wrap"><span class="ch">${c === " " ? "&nbsp;" : c}</span></span>`)
        .join("");
      el.dataset.done = "1";
    });
  }, []);

  return (
    <>
      <Loader done={ready} />
      <Cursor />
      <Progress />
      <canvas ref={canvasRef} className="field" aria-hidden />
      <div className="grain" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <About />
        <Pillars />
        <CaseStudy />
        <Projects />
        <Career />
        <Skills />
        <Play />
        <Contact />
      </main>
      <AskMe />
    </>
  );
}
