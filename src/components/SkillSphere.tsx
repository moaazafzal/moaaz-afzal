import { useEffect, useRef } from "react";

/** Skills on a slowly turning sphere. Drag (or swipe) to spin it. Plain DOM text: crisp and readable by screen readers. */
export default function SkillSphere({ items }: { items: readonly string[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const box = boxRef.current!;
    const n = items.length;
    // Fibonacci sphere
    const pts = items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r };
    });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ax = 0.0016;
    let ay = reduced ? 0 : 0.0032;
    let dragging = false;
    let lx = 0;
    let ly = 0;
    let raf = 0;
    let visible = true;

    const rotate = (p: { x: number; y: number; z: number }, rx: number, ry: number) => {
      const cy = Math.cos(ry), sy = Math.sin(ry);
      const x1 = p.x * cy - p.z * sy;
      const z1 = p.x * sy + p.z * cy;
      const cx = Math.cos(rx), sx = Math.sin(rx);
      const y2 = p.y * cx - z1 * sx;
      const z2 = p.y * sx + z1 * cx;
      p.x = x1;
      p.y = y2;
      p.z = z2;
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const R = Math.min(box.clientWidth, box.clientHeight) * 0.42;
      if (!dragging) {
        ax += (0.0016 - ax) * 0.02;
        ay += ((reduced ? 0 : 0.0032) - ay) * 0.02;
      }
      pts.forEach((p, i) => {
        rotate(p, ax, ay);
        const el = tagRefs.current[i];
        if (!el) return;
        const s = (p.z + 2) / 3; // 0.33 .. 1
        el.style.transform = `translate(-50%, -50%) translate3d(${p.x * R}px, ${p.y * R}px, 0) scale(${0.65 + s * 0.5})`;
        el.style.opacity = String(0.18 + s * 0.82);
        el.style.zIndex = String(Math.round(s * 100));
      });
    };
    raf = requestAnimationFrame(frame);

    const down = (e: PointerEvent) => {
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
      box.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      ay = (e.clientX - lx) * 0.004;
      ax = -(e.clientY - ly) * 0.004;
      lx = e.clientX;
      ly = e.clientY;
    };
    const up = () => (dragging = false);
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
    };
  }, [items]);

  return (
    <div className="sphere" ref={boxRef} aria-label="Skills">
      {items.map((s, i) => (
        <span key={s} ref={(el) => {
            tagRefs.current[i] = el;
          }} className={`sphere-tag ${i % 4 === 0 ? "hot" : ""}`}>
          {s}
        </span>
      ))}
    </div>
  );
}
