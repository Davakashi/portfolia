"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { projects } from "@/data/projects";
import { sections, site } from "@/data/site";
import { prefersReducedMotion } from "@/lib/motion";
import { useUI } from "./ui-provider";

interface Item {
  label: string;
  group: "section" | "project" | "action" | "link";
  mark: string;
  run: () => void;
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

function goTo(id: string) {
  const el = document.getElementById(id);
  if (el)
    scrollTo({
      top: Math.max(0, el.getBoundingClientRect().top + scrollY - 70),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
}

export default function CommandPalette() {
  const { closePalette, openProject, toggleTheme, copyEmail } = useUI();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const all = useMemo<Item[]>(
    () => [
      ...sections
        .filter((s) => s.id !== "top")
        .map((s): Item => ({ label: cap(s.label), group: "section", mark: "#", run: () => goTo(s.id) })),
      ...projects.map(
        (p, i): Item => ({ label: p.title, group: "project", mark: "{}", run: () => openProject(i, null) })
      ),
      { label: "Toggle light / dark theme", group: "action", mark: "$", run: () => toggleTheme() },
      { label: "Copy email address", group: "action", mark: "$", run: copyEmail },
      {
        label: "Download CV",
        group: "action",
        mark: "$",
        run: () => {
          const a = document.createElement("a");
          a.href = site.cv;
          a.download = "";
          a.click();
        },
      },
      { label: "Open GitHub", group: "link", mark: "↗", run: () => open(site.github.url, "_blank", "noopener") },
      { label: "Open LinkedIn", group: "link", mark: "↗", run: () => open(site.linkedin.url, "_blank", "noopener") },
    ],
    [openProject, toggleTheme, copyEmail]
  );

  const q = query.trim().toLowerCase();
  const items = q ? all.filter((x) => `${x.label} ${x.group}`.toLowerCase().includes(q)) : all;

  const run = (it?: Item) => {
    if (!it) return;
    closePalette();
    it.run();
  };

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(t);
  }, []);

  // keep the active row in view
  useEffect(() => {
    const L = listRef.current;
    const a = L?.querySelector<HTMLElement>('[data-active="true"]');
    if (!L || !a) return;
    const top = a.offsetTop;
    const bottom = top + a.offsetHeight;
    if (top < L.scrollTop) L.scrollTop = top - 8;
    else if (bottom > L.scrollTop + L.clientHeight) L.scrollTop = bottom - L.clientHeight + 8;
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = items.length;
    if (e.key === "Escape") closePalette();
    else if (e.key === "ArrowDown" && n) {
      e.preventDefault();
      setActive((a) => (a + 1) % n);
    } else if (e.key === "ArrowUp" && n) {
      e.preventDefault();
      setActive((a) => (a - 1 + n) % n);
    } else if (e.key === "Enter" && n) {
      e.preventDefault();
      run(items[Math.min(active, n - 1)]);
    }
  };

  return (
    <div className="fixed inset-0 z-[850] flex items-start justify-center px-4 pt-[15vh] pb-4" onKeyDown={onKeyDown}>
      <div
        onClick={closePalette}
        className="absolute inset-0 bg-[rgba(5,8,14,.6)] backdrop-blur-[6px] [animation:fadeIn_.25s_ease_both]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-[620px] overflow-hidden rounded-[18px] border border-glowline bg-card2 shadow-[0_40px_100px_-30px_rgba(0,0,0,.7),0_0_70px_-30px_var(--cyan)] backdrop-blur-[24px] [animation:palIn_.35s_cubic-bezier(.2,.8,.2,1)_both]"
      >
        <div className="flex h-[60px] items-center gap-3 border-b border-line px-[18px]">
          <span className="font-mono text-[15px] text-cyan">&gt;</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Jump to a section, open a project, run an action"
            aria-label="Command"
            autoComplete="off"
            spellCheck={false}
            className="h-full min-w-0 flex-1 border-0 bg-transparent font-mono text-[15px] text-fg outline-none placeholder:text-muted"
          />
          <span className="rounded-md border border-line2 px-[7px] py-[3px] font-mono text-[11px] text-muted">esc</span>
        </div>
        <div ref={listRef} className="relative flex max-h-[min(52vh,420px)] flex-col gap-0.5 overflow-auto p-2">
          {items.map((it, i) => (
            <button
              key={it.label}
              type="button"
              data-pal=""
              data-active={String(i === active)}
              onClick={() => run(it)}
              onMouseMove={() => i !== active && setActive(i)}
              className="flex min-h-[46px] w-full items-center gap-3.5 rounded-[10px] border-0 bg-transparent px-3.5 text-left font-sans text-[15px] text-fg"
            >
              <span className="w-[22px] flex-none font-mono text-xs text-cyan">{it.mark}</span>
              <span className="min-w-0 flex-1">{it.label}</span>
              <span className="font-mono text-[11px] text-muted">{it.group}</span>
            </button>
          ))}
          {items.length === 0 && (
            <div className="px-3.5 py-7 font-mono text-[13px] text-muted">no match for &quot;{query}&quot;</div>
          )}
        </div>
        <div className="flex flex-wrap gap-[18px] border-t border-line px-[18px] py-3 font-mono text-[11px] text-muted">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
