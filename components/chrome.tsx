"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";

import { sections } from "@/data/site";
import { useUI } from "./ui-provider";

const D_PATH = "M18 10 H40 A30 30 0 0 1 40 70 H18 Z";

/** The gradient "D" mark. `id` must be unique per page (it names the SVG gradient). */
export function Glyph({ id, size, ...rest }: { id: string; size: number } & React.SVGProps<SVGPathElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" className="overflow-visible">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--cyan)" />
          <stop offset="1" stopColor="var(--violet)" />
        </linearGradient>
      </defs>
      <path d={D_PATH} fill={`url(#${id})`} {...rest} />
    </svg>
  );
}

/** "⌘K" on Apple platforms, "Ctrl K" elsewhere. */
export function Kbd() {
  const [k, setK] = useState("⌘K");
  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) setK("Ctrl K");
  }, []);
  return <>{k}</>;
}

/** One-time ~1.5s intro: D draws, fills, brackets slide in, loader bar, fade out. */
export function Intro() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1700);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-bg [animation:introOut_.45s_cubic-bezier(.4,0,.2,1)_1.1s_forwards]"
    >
      <div className="flex flex-col items-center gap-[22px]">
        <div className="flex items-center gap-1.5 font-mono text-[44px] text-cyan">
          <span className="[animation:bracketL_.45s_cubic-bezier(.2,.8,.2,1)_.55s_both]">&lt;</span>
          <span className="drop-shadow-[0_0_18px_var(--glow)]">
            <Glyph
              id="dg-intro"
              size={76}
              stroke="url(#dg-intro)"
              strokeWidth={3}
              strokeDasharray={240}
              style={{
                fillOpacity: 0,
                animation: "drawD .6s cubic-bezier(.6,0,.2,1) both, fillD .35s ease .55s forwards",
              }}
            />
          </span>
          <span className="[animation:bracketR_.45s_cubic-bezier(.2,.8,.2,1)_.55s_both]">/&gt;</span>
        </div>
        <div className="h-0.5 w-[120px] overflow-hidden rounded-sm bg-line">
          <div className="h-full origin-left bg-[image:var(--grad)] [animation:introBar_1s_cubic-bezier(.6,0,.2,1)_both]" />
        </div>
      </div>
    </div>
  );
}

/** Fixed background: drifting grid, three blurred orbs, noise overlay. */
export function Ambient() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -inset-16 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_20%,transparent_75%)] bg-[size:64px_64px] [background-image:linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] [animation:drift_24s_linear_infinite]" />
      <div className="absolute -top-[10%] -right-[8%] size-[46vw] max-h-[720px] max-w-[720px] rounded-full bg-[var(--orb1)] blur-[110px] [animation:float1_22s_ease-in-out_infinite]" />
      <div className="absolute top-[40%] -left-[14%] size-[42vw] max-h-[640px] max-w-[640px] rounded-full bg-[var(--orb2)] blur-[120px] [animation:float2_26s_ease-in-out_infinite]" />
      <div className="absolute right-[10%] -bottom-[20%] size-[34vw] max-h-[520px] max-w-[520px] rounded-full bg-[var(--orb2)] opacity-70 blur-[120px] [animation:float1_30s_ease-in-out_infinite_reverse]" />
      <div className="absolute inset-0 [background-image:var(--noise)] opacity-[var(--noiseop)] mix-blend-overlay" />
    </div>
  );
}

/** Right-side section index (≥1360px). Active item is set by <Effects />. */
export function Rail() {
  return (
    <nav
      data-rail=""
      aria-label="Section index"
      className="fixed top-1/2 right-6 z-[400] flex -translate-y-1/2 flex-col items-end gap-1"
    >
      {sections.map((s, i) => (
        <a
          key={s.id}
          data-railitem=""
          href={`#${s.id}`}
          aria-label={s.label}
          className="flex items-center justify-end gap-2.5 py-[5px] font-mono text-[11px] text-muted"
        >
          <span data-raillabel="">
            <span className="text-cyan">{String(i).padStart(2, "0")}</span> {s.label}
          </span>
          <span data-railbar="" />
        </a>
      ))}
    </nav>
  );
}

const navItems = sections.filter((s) => s.nav);

export function Nav() {
  const { theme, toggleTheme, menuOpen, setMenuOpen, openPalette } = useUI();
  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[500] px-[clamp(12px,3vw,28px)] py-3.5">
        <nav className="pointer-events-auto mx-auto flex h-[60px] max-w-[1200px] items-center justify-between gap-4 rounded-2xl border border-line bg-card pr-2.5 pl-[18px] shadow-card backdrop-blur-[18px] backdrop-saturate-150">
          <a
            href="#top"
            aria-label="Davakashi, home"
            className="flex items-center gap-2.5 font-mono text-sm font-medium text-fg"
          >
            <Glyph id="dg-nav" size={22} />
            <span>
              davakashi<span className="text-cyan">.dev</span>
            </span>
          </a>
          <div data-desk="" className="flex items-center gap-1 font-mono text-[13px]">
            {navItems.map((s) => (
              <a
                key={s.id}
                data-navlink=""
                href={`#${s.id}`}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-muted transition-colors duration-200 hover:text-fg"
              >
                <span
                  data-navdot=""
                  className="size-1 rounded-full bg-cyan opacity-0 transition-opacity duration-200"
                />
                {s.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              data-desk=""
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              className="btn-outline glowy h-10 gap-2 pr-2 pl-3 font-mono text-xs text-muted hover:text-fg"
            >
              <Search size={15} strokeWidth={2} />
              <span className="rounded-[5px] border border-line2 px-1.5 py-0.5 text-[11px]">
                <Kbd />
              </span>
            </button>
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label="Toggle light and dark mode"
              className="btn-outline glowy size-10"
            >
              {theme === "dark" ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
            </button>
            <a
              data-desk=""
              href="#contact"
              className="flex h-10 items-center gap-2 rounded-[10px] border border-glowline bg-[image:var(--grad)] bg-[length:0%_100%] bg-left bg-no-repeat px-4 font-mono text-[13px] font-medium text-cyan shadow-[0_0_18px_-8px_var(--glow)] transition-[background-size,color,box-shadow] duration-[450ms,300ms,300ms] ease-[cubic-bezier(.7,0,.2,1)] hover:bg-[length:100%_100%] hover:text-on hover:shadow-[0_0_28px_-4px_var(--glow)]"
            >
              hire_me()
            </a>
            <button
              data-mob=""
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="btn-outline size-10"
            >
              <Menu size={18} strokeWidth={1.75} />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[700] flex flex-col bg-card2 px-6 py-7 backdrop-blur-[24px] [animation:fadeUp_.35s_cubic-bezier(.2,.8,.2,1)_both]"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[13px] text-cyan">{"// menu"}</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="btn-outline size-11"
            >
              <X size={18} strokeWidth={1.75} />
            </button>
          </div>
          <div className="mt-10 flex flex-col gap-1 font-display text-[38px] font-semibold tracking-[-.03em]">
            {navItems.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-3.5 py-1.5 text-fg"
                style={{ animation: `fadeUp .55s cubic-bezier(.2,.8,.2,1) ${0.08 + i * 0.06}s both` }}
              >
                <span className="font-mono text-[13px] text-cyan">{String(i + 1).padStart(2, "0")}</span>
                {s.label[0].toUpperCase() + s.label.slice(1)}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
