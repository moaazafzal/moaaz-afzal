import { useEffect, useRef, useState } from "react";
import { links, nav } from "../data/content";

/* -------- loader: a short count while fonts and the 3D scene get ready -------- */
export function Loader({ done }: { done: boolean }) {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const target = done ? 100 : Math.min(92, ((t - t0) / 1400) * 92);
      // ceil, not round: rounding stalls a few points short of the target
      setN((v) => Math.min(100, Math.max(v, Math.ceil(v + (target - v) * 0.18))));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [done]);
  useEffect(() => {
    if (n >= 100) {
      const id = setTimeout(() => setGone(true), 650);
      return () => clearTimeout(id);
    }
  }, [n]);
  if (gone) return null;
  return (
    <div className={`loader ${n >= 100 ? "out" : ""}`} aria-hidden>
      <div className="loader-grid">
        {Array.from({ length: 9 }).map((_, i) => (
          <i key={i} style={{ animationDelay: `${(i % 3) * 90 + Math.floor(i / 3) * 90}ms` }} />
        ))}
      </div>
      <div className="loader-count mono">{String(n).padStart(3, "0")}</div>
      <div className="loader-name">Moaaz Afzal</div>
    </div>
  );
}

/* -------- cursor: dot + trailing ring, desktop pointers only -------- */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement;
      const hot = !!t.closest("a, button, .work-card, .sphere, canvas.game-canvas");
      ring.current?.classList.toggle("hot", hot);
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return (
    <>
      <div className="cursor-dot" ref={dot} aria-hidden />
      <div className="cursor-ring" ref={ring} aria-hidden />
    </>
  );
}

/* -------- nav -------- */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => {
      const el = document.querySelector(n.href);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  return (
    <header className={`nav ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <a href="#top" className="nav-logo" aria-label="Moaaz Afzal, back to top">
        <span className="logo-mark" aria-hidden>
          {Array.from({ length: 4 }).map((_, i) => (
            <i key={i} />
          ))}
        </span>
        <span>
          Moaaz<b>.</b>
        </span>
      </a>
      <nav aria-label="Main">
        <ul>
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className={active === n.href ? "on" : ""} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav-right">
        <a className="nav-link-ext" href={links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="btn btn-small btn-accent" href="#contact" onClick={() => setOpen(false)}>
          Let's talk
        </a>
        <button className="nav-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}

/* -------- scroll progress bar -------- */
export function Progress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <div className="progress" ref={bar} aria-hidden />;
}
