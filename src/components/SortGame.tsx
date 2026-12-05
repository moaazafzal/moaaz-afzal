import { useCallback, useEffect, useRef, useState } from "react";

/**
 * "Sort the Deeds": headings from the Belgian official journal fall down three
 * lanes; route each one into the right bin before it lands.
 *  ← / →  move the lowest card · ↓ drop it · 1 2 3 or tap a bin to send it there.
 */

type Bin = 0 | 1 | 2;
const BINS = [
  { name: "Incorporation", color: "#c8ff4d" },
  { name: "Director change", color: "#7cc7ff" },
  { name: "Something else", color: "#ff8a65" },
] as const;

const HEADINGS: { text: string; lang: string; bin: Bin }[] = [
  { text: "Constitution", lang: "FR", bin: 0 },
  { text: "Oprichting", lang: "NL", bin: 0 },
  { text: "Gründung", lang: "DE", bin: 0 },
  { text: "Nouvelle personne morale", lang: "FR", bin: 0 },
  { text: "Nieuwe rechtspersoon", lang: "NL", bin: 0 },
  { text: "Démissions - Nominations", lang: "FR", bin: 1 },
  { text: "Ontslagen - Benoemingen", lang: "NL", bin: 1 },
  { text: "Rücktritte - Ernennungen", lang: "DE", bin: 1 },
  { text: "Nomination administrateur", lang: "FR", bin: 1 },
  { text: "Benoeming bestuurder", lang: "NL", bin: 1 },
  { text: "Siège social", lang: "FR", bin: 2 },
  { text: "Maatschappelijke zetel", lang: "NL", bin: 2 },
  { text: "Dissolution", lang: "FR", bin: 2 },
  { text: "Ontbinding", lang: "NL", bin: 2 },
  { text: "Modification des statuts", lang: "FR", bin: 2 },
  { text: "Statutenwijziging", lang: "NL", bin: 2 },
  { text: "Kapitaal - Aandelen", lang: "NL", bin: 2 },
  { text: "Dénomination", lang: "FR", bin: 2 },
];

type Card = { id: number; text: string; lang: string; bin: Bin; lane: number; x: number; y: number; vy: number; drop: boolean };
type Pop = { x: number; y: number; text: string; color: string; t: number };
type Phase = "ready" | "playing" | "over";

const BEST_KEY = "moaaz.sortdeeds.best";

export default function SortGame() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [hud, setHud] = useState({ score: 0, lives: 3, combo: 1, sorted: 0, wrong: 0 });
  const [best, setBest] = useState<number>(() => Number(localStorage.getItem(BEST_KEY) || 0));

  const game = useRef({
    cards: [] as Card[],
    pops: [] as Pop[],
    score: 0,
    lives: 3,
    combo: 1,
    sorted: 0,
    wrong: 0,
    spawnIn: 0,
    elapsed: 0,
    nextId: 1,
    shake: 0,
    flash: [0, 0, 0] as number[],
    w: 800,
    h: 500,
    inView: true,
    last: 0,
  });
  const phaseRef = useRef<Phase>("ready");
  phaseRef.current = phase;

  const laneX = (lane: number) => {
    const g = game.current;
    return (g.w / 3) * lane + g.w / 6;
  };

  const lowest = () => {
    const g = game.current;
    let pick: Card | null = null;
    for (const c of g.cards) if (!pick || c.y > pick.y) pick = c;
    return pick;
  };

  const start = useCallback(() => {
    const g = game.current;
    Object.assign(g, { cards: [], pops: [], score: 0, lives: 3, combo: 1, sorted: 0, wrong: 0, spawnIn: 0.2, elapsed: 0, shake: 0 });
    setHud({ score: 0, lives: 3, combo: 1, sorted: 0, wrong: 0 });
    setPhase("playing");
    const wrap = wrapRef.current;
    if (wrap) {
      wrap.focus({ preventScroll: true });
      // bring the whole board (bins included) into view
      const lenis = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement, o: object) => void } }).__lenis;
      const off = -Math.max(0, (window.innerHeight - wrap.offsetHeight) / 2);
      if (lenis) lenis.scrollTo(wrap, { offset: off });
      else wrap.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, []);

  const move = (dir: -1 | 1) => {
    const c = lowest();
    if (c) c.lane = Math.max(0, Math.min(2, c.lane + dir));
  };
  const sendTo = (bin: Bin) => {
    const c = lowest();
    if (!c) return;
    c.lane = bin;
    c.drop = true;
  };

  // keyboard, only while playing and the game has focus / is in view
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phaseRef.current !== "playing" || !game.current.inView) return;
      const k = e.key;
      if (k === "ArrowLeft" || k === "a") move(-1);
      else if (k === "ArrowRight" || k === "d") move(1);
      else if (k === "ArrowDown" || k === "s" || k === " ") {
        const c = lowest();
        if (c) c.drop = true;
      } else if (k === "1" || k === "2" || k === "3") sendTo((Number(k) - 1) as Bin);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // pause when scrolled away
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (game.current.inView = e.isIntersecting), { threshold: 0.35 });
    if (wrapRef.current) io.observe(wrapRef.current);
    return () => io.disconnect();
  }, []);

  // resize
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ro = new ResizeObserver(() => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      game.current.w = r.width;
      game.current.h = r.height;
      canvas.getContext("2d")!.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  // main loop
  useEffect(() => {
    let raf = 0;
    const ctx = canvasRef.current!.getContext("2d")!;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const g = game.current;
      const dt = Math.min(0.05, (now - (g.last || now)) / 1000);
      g.last = now;
      if (phaseRef.current === "playing" && g.inView) update(dt);
      draw(ctx, now / 1000);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function update(dt: number) {
    const g = game.current;
    g.elapsed += dt;
    const level = 1 + g.sorted / 8;
    const binTop = g.h - binHeight(g.h);

    g.spawnIn -= dt;
    if (g.spawnIn <= 0 && g.cards.length < 4) {
      const h = HEADINGS[Math.floor(Math.random() * HEADINGS.length)];
      const lane = Math.floor(Math.random() * 3);
      g.cards.push({ id: g.nextId++, ...h, lane, x: laneX(lane), y: -40, vy: 0, drop: false });
      g.spawnIn = Math.max(0.75, 2.3 - level * 0.18) * (0.8 + Math.random() * 0.4);
    }

    const baseSpeed = (38 + level * 9) * (g.h / 500);
    for (const c of g.cards) {
      c.x += (laneX(c.lane) - c.x) * Math.min(1, dt * 16);
      const target = c.drop ? baseSpeed * 9 : baseSpeed;
      c.vy += (target - c.vy) * Math.min(1, dt * 6);
      c.y += c.vy * dt;
    }

    const landed = g.cards.filter((c) => c.y + cardH(g.h) / 2 >= binTop);
    if (landed.length) {
      for (const c of landed) {
        const ok = c.lane === c.bin;
        g.flash[c.lane] = 1;
        if (ok) {
          const pts = 10 * g.combo;
          g.score += pts;
          g.combo = Math.min(8, g.combo + 1);
          g.sorted += 1;
          g.pops.push({ x: laneX(c.lane), y: binTop - 10, text: `+${pts}`, color: BINS[c.lane].color, t: 0 });
        } else {
          g.lives -= 1;
          g.combo = 1;
          g.wrong += 1;
          g.shake = 0.35;
          g.pops.push({ x: laneX(c.lane), y: binTop - 10, text: `✕ ${BINS[c.bin].name}`, color: "#ff5d5d", t: 0 });
        }
      }
      g.cards = g.cards.filter((c) => !landed.includes(c));
      setHud({ score: g.score, lives: g.lives, combo: g.combo, sorted: g.sorted, wrong: g.wrong });
      if (g.lives <= 0) {
        setPhase("over");
        setBest((b) => {
          const nb = Math.max(b, g.score);
          localStorage.setItem(BEST_KEY, String(nb));
          return nb;
        });
      }
    }
    g.pops.forEach((p) => (p.t += dt));
    g.pops = g.pops.filter((p) => p.t < 1);
    g.flash = g.flash.map((f) => Math.max(0, f - dt * 3));
    g.shake = Math.max(0, g.shake - dt);
  }

  function draw(ctx: CanvasRenderingContext2D, t: number) {
    const g = game.current;
    const { w, h } = g;
    ctx.save();
    ctx.clearRect(0, 0, w, h);
    if (g.shake > 0) ctx.translate((Math.random() - 0.5) * 10 * g.shake, 0);

    // lanes
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i % 2 ? "rgba(255,255,255,0.025)" : "rgba(255,255,255,0.012)";
      ctx.fillRect((w / 3) * i, 0, w / 3, h);
    }
    // falling grid lines (subtle motion)
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    const off = (t * 30) % 40;
    for (let y = off; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // bins
    const bh = binHeight(h);
    const top = h - bh;
    BINS.forEach((b, i) => {
      const x = (w / 3) * i + 8;
      const bw = w / 3 - 16;
      ctx.fillStyle = hexA(b.color, 0.1 + g.flash[i] * 0.35);
      roundRect(ctx, x, top + 6, bw, bh - 14, 12);
      ctx.fill();
      ctx.strokeStyle = hexA(b.color, 0.65);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = b.color;
      ctx.font = `600 ${Math.max(11, Math.min(15, w / 48))}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(b.name, x + bw / 2, top + bh / 2 - 2);
      ctx.fillStyle = "rgba(236,235,230,0.4)";
      ctx.font = `500 ${Math.max(9, Math.min(11, w / 70))}px "JetBrains Mono", monospace`;
      ctx.fillText(`[${i + 1}]`, x + bw / 2, top + bh / 2 + 16);
    });

    // cards
    const low = lowest();
    const ch = cardH(h);
    for (const c of g.cards) {
      const cw = Math.min(w / 3 - 18, 240);
      const x = c.x - cw / 2;
      const y = c.y - ch / 2;
      const active = c === low && phaseRef.current === "playing";
      ctx.fillStyle = active ? "#f4f3ee" : "#d9d8d2";
      ctx.shadowColor = active ? "rgba(200,255,77,0.45)" : "transparent";
      ctx.shadowBlur = active ? 18 : 0;
      roundRect(ctx, x, y, cw, ch, 10);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#0a0b0d";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.font = `600 ${Math.max(9, Math.min(11, w / 72))}px "JetBrains Mono", monospace`;
      ctx.fillText(c.lang, x + 12, y + 9);
      ctx.font = `600 ${Math.max(11, Math.min(15, w / 52))}px Inter, sans-serif`;
      wrapText(ctx, c.text, x + 12, y + 24, cw - 24, Math.max(13, Math.min(18, w / 44)));
      if (active) {
        ctx.strokeStyle = "#c8ff4d";
        ctx.lineWidth = 2;
        roundRect(ctx, x - 1, y - 1, cw + 2, ch + 2, 11);
        ctx.stroke();
      }
    }

    // pops
    for (const p of g.pops) {
      ctx.globalAlpha = 1 - p.t;
      ctx.fillStyle = p.color;
      ctx.font = `700 16px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(p.text, p.x, p.y - p.t * 40);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  const onCanvasPointer = (e: React.PointerEvent) => {
    if (phase !== "playing") return;
    const r = (e.target as HTMLCanvasElement).getBoundingClientRect();
    const lane = Math.max(0, Math.min(2, Math.floor(((e.clientX - r.left) / r.width) * 3))) as Bin;
    sendTo(lane);
  };

  const accuracy = hud.sorted + hud.wrong ? Math.round((hud.sorted / (hud.sorted + hud.wrong)) * 100) : 0;

  return (
    <div className="game" ref={wrapRef} tabIndex={-1} aria-label="Sort the Deeds mini game">
      <div className="game-hud">
        <span>
          Score <b>{hud.score}</b>
        </span>
        <span>
          Combo <b>×{hud.combo}</b>
        </span>
        <span className="lives" aria-label={`${hud.lives} lives`}>
          {[0, 1, 2].map((i) => (
            <i key={i} className={i < hud.lives ? "on" : ""} />
          ))}
        </span>
        <span>
          Best <b>{best}</b>
        </span>
      </div>
      <canvas ref={canvasRef} className="game-canvas" onPointerDown={onCanvasPointer} />
      {phase !== "playing" && (
        <div className="game-overlay">
          {phase === "ready" ? (
            <>
              <h3>Sort the Deeds</h3>
              <p>
                Headings from Belgium's official journal fall in French, Dutch and German. Route each one into the right bin
                before it lands. This is the first job my pipeline does, 19 million times.
              </p>
              <p className="game-keys">
                <kbd>←</kbd> <kbd>→</kbd> move · <kbd>↓</kbd> drop · <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> or tap a lane to send
              </p>
            </>
          ) : (
            <>
              <h3>{hud.score >= best && hud.score > 0 ? "New best!" : "Game over"}</h3>
              <p className="game-result">
                <b>{hud.score}</b> points · {hud.sorted} sorted · accuracy <b>{accuracy}%</b>
              </p>
              <p>A pipeline can't get tired. You can. Another round?</p>
            </>
          )}
          <button className="btn btn-accent" onClick={start}>
            {phase === "ready" ? "Start sorting" : "Play again"}
          </button>
        </div>
      )}
    </div>
  );
}

const binHeight = (h: number) => Math.max(64, h * 0.17);
const cardH = (h: number) => Math.max(66, Math.min(86, h * 0.16));

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number) {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const word of words) {
    const test = line ? line + " " + word : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lh;
    } else line = test;
  }
  ctx.fillText(line, x, yy);
}

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
