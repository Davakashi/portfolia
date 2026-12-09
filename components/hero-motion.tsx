"use client";

import { useEffect, useRef, useState } from "react";

import { site } from "@/data/site";
import { prefersReducedMotion } from "@/lib/motion";

/** Deletes and retypes the role titles. Static first role under reduced motion. */
export function Typewriter() {
  const roles = site.roles;
  const [text, setText] = useState(roles[0]);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ri = 0,
      ci = roles[0].length,
      del = true,
      t: number;
    const step = () => {
      let wait: number;
      if (del) {
        ci--;
        setText(roles[ri].slice(0, ci) || "​");
        if (ci <= 0) {
          del = false;
          ri = (ri + 1) % roles.length;
          wait = 300;
        } else wait = 32;
      } else {
        ci++;
        setText(roles[ri].slice(0, ci));
        if (ci >= roles[ri].length) {
          del = true;
          wait = 2400;
        } else wait = 60 + Math.random() * 50;
      }
      t = window.setTimeout(step, wait);
    };
    t = window.setTimeout(step, 4200);
    return () => clearTimeout(t);
  }, [roles]);
  return <span className="grad-text">{text}</span>;
}

const Caret = () => (
  <span className="ml-0.5 inline-block h-3.5 w-[7px] bg-[#00E5FF] align-[-2px] [animation:blink_1s_steps(1)_infinite]" />
);
const Prompt = () => <span className="text-[#22C55E]">$ </span>;

/** zsh window that types the terminal lines from data/site.ts. */
export function Terminal() {
  const lines = site.terminal;
  const [done, setDone] = useState(0);
  const [typing, setTyping] = useState<string | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return setDone(lines.length);
    let t: number;
    const next = (i: number) => {
      if (i >= lines.length) return;
      const cmd = lines[i].cmd;
      setTyping("");
      let k = 0;
      const type = () => {
        setTyping(cmd.slice(0, ++k));
        if (k < cmd.length) t = window.setTimeout(type, 40 + Math.random() * 55);
        else
          t = window.setTimeout(() => {
            setTyping(null);
            setDone(i + 1);
            t = window.setTimeout(() => next(i + 1), 420);
          }, 280);
      };
      t = window.setTimeout(type, 220);
    };
    t = window.setTimeout(() => next(0), 1900);
    return () => clearTimeout(t);
  }, [lines]);

  return (
    <div className="min-h-[176px] px-4 whitespace-pre-wrap pt-3.5 pb-4 font-mono text-[12.5px] leading-[1.75] text-[#E5E7EB]">
      {lines.slice(0, done).map((l) => (
        <div key={l.cmd}>
          <div>
            <Prompt />
            {l.cmd}
          </div>
          <div>
            <span className="text-[#00E5FF]">→</span>{" "}
            <span className="text-[#9CA3AF]">
              {"dot" in l && <span className="text-[#22C55E]">● </span>}
              {l.out}
            </span>
          </div>
        </div>
      ))}
      {typing !== null && (
        <div>
          <Prompt />
          {typing}
          <Caret />
        </div>
      )}
      {done === lines.length && (
        <div>
          <Prompt />
          <Caret />
        </div>
      )}
    </div>
  );
}

const rgb = (v: string) => {
  const h = (v.trim() || "#00E5FF").replace("#", "");
  const n = parseInt(h.length === 3 ? [...h].map((x) => x + x).join("") : h, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
};

/** Canvas particle network behind the hero; links to and repels from the cursor. */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const rm = prefersReducedMotion();
    let w = 0,
      h = 0,
      raf = 0,
      visible = true,
      mx = -999,
      my = -999,
      pc = "",
      pc2 = "";
    let pts: { x: number; y: number; vx: number; vy: number; r: number }[] = [];

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      pc = rgb(cs.getPropertyValue("--cyan"));
      pc2 = rgb(cs.getPropertyValue("--violet"));
    };
    const resize = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, Math.max(28, (w * h) / 15000)));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.3 + 0.6,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const br = c.getBoundingClientRect();
      const x0 = mx - br.left;
      const y0 = my - br.top;
      if (!rm)
        for (const p of pts) {
          p.x += p.vx;
          p.y += p.vy;
          const dx = p.x - x0;
          const dy = p.y - y0;
          const d = Math.hypot(dx, dy);
          if (d < 120 && d > 0) {
            p.x += (dx / d) * 0.7;
            p.y += (dy / d) * 0.7;
          }
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) {
            ctx.strokeStyle = `rgba(${pc},${(1 - d / 120) * 0.22})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - x0, a.y - y0);
        if (dm < 170) {
          ctx.strokeStyle = `rgba(${pc2},${(1 - dm / 170) * 0.5})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(x0, y0);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(${pc},0.75)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    readColors();
    resize();
    // repaint colours when the theme flips
    const mo = new MutationObserver(() => {
      readColors();
      if (rm) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const onResize = () => {
      resize();
      if (rm) draw();
    };
    addEventListener("resize", onResize);

    if (rm) {
      draw();
      return () => {
        mo.disconnect();
        removeEventListener("resize", onResize);
      };
    }

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onLeave = () => (mx = my = -999);
    // pause when the hero is offscreen
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (visible) draw();
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      removeEventListener("resize", onResize);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 size-full [mask-image:radial-gradient(ellipse_75%_70%_at_60%_45%,#000_30%,transparent_80%)]"
    />
  );
}
