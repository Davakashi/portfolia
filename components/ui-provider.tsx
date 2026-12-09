"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

import { site } from "@/data/site";
import { prefersReducedMotion } from "@/lib/motion";
import CommandPalette from "./command-palette";
import ProjectModal from "./project-modal";

type Theme = "dark" | "light";
type Point = { clientX?: number; clientY?: number };

interface UI {
  theme: Theme;
  toggleTheme: (from?: Point) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  paletteOpen: boolean;
  openPalette: () => void;
  closePalette: () => void;
  project: number | null;
  /** origin = card rect to FLIP-expand from; null opens without the expand */
  openProject: (index: number, origin: DOMRect | null) => void;
  closeProject: () => void;
  stepProject: (dir: 1 | -1) => void;
  projectOrigin: React.RefObject<DOMRect | null>;
  projectDir: React.RefObject<1 | -1>;
  copied: boolean;
  copyEmail: () => void;
}

const Ctx = createContext<UI | null>(null);

export const useUI = () => {
  const ui = useContext(Ctx);
  if (!ui) throw new Error("useUI must be used inside <UIProvider>");
  return ui;
};

export function UIProvider({ children, projectCount }: { children: React.ReactNode; projectCount: number }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [project, setProject] = useState<number | null>(null);
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);
  const projectOrigin = useRef<DOMRect | null>(null);
  const projectDir = useRef<1 | -1>(1);
  const timers = useRef<{ toast?: number; copy?: number }>({});

  useEffect(() => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark"), []);

  const toggleTheme = useCallback(
    (from: Point = {}) => {
      const next: Theme = theme === "dark" ? "light" : "dark";
      const html = document.documentElement;
      const apply = () => {
        html.dataset.theme = next;
        try {
          localStorage.setItem("dv-theme", next);
        } catch {}
      };
      if (!document.startViewTransition || prefersReducedMotion()) {
        apply();
        setTheme(next);
        return;
      }
      // circle reveal from the click point
      const x = from.clientX || innerWidth - 40;
      const y = from.clientY || 40;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const vt = document.startViewTransition(apply);
      vt.ready.then(() =>
        html.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
        )
      );
      vt.finished.then(() => setTheme(next));
    },
    [theme]
  );

  const openPalette = useCallback(() => {
    setMenuOpen(false);
    setProject(null);
    setPaletteOpen(true);
  }, []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  const openProject = useCallback((index: number, origin: DOMRect | null) => {
    projectOrigin.current = origin;
    setProject(index);
  }, []);
  const closeProject = useCallback(() => setProject(null), []);
  const stepProject = useCallback(
    (dir: 1 | -1) => {
      projectDir.current = dir;
      projectOrigin.current = null;
      setProject((p) => ((p ?? 0) + dir + projectCount) % projectCount);
    },
    [projectCount]
  );

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(site.email).catch(() => {});
    setCopied(true);
    setToast("Email copied to clipboard");
    clearTimeout(timers.current.toast);
    clearTimeout(timers.current.copy);
    timers.current.toast = window.setTimeout(() => setToast(""), 2400);
    timers.current.copy = window.setTimeout(() => setCopied(false), 2000);
  }, []);

  // global shortcuts: ⌘K / Ctrl+K toggles the palette, "/" opens it, Esc closes the menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const inField = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? "");
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (paletteOpen) closePalette();
        else openPalette();
      } else if (e.key === "/" && !inField && !paletteOpen) {
        e.preventDefault();
        openPalette();
      } else if (e.key === "Escape") setMenuOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [openPalette, closePalette, paletteOpen]);

  useEffect(() => {
    document.body.style.overflow = paletteOpen || project !== null ? "hidden" : "";
  }, [paletteOpen, project]);

  const ui: UI = {
    theme,
    toggleTheme,
    menuOpen,
    setMenuOpen,
    paletteOpen,
    openPalette,
    closePalette,
    project,
    openProject,
    closeProject,
    stepProject,
    projectOrigin,
    projectDir,
    copied,
    copyEmail,
  };

  return (
    <Ctx.Provider value={ui}>
      {children}
      {paletteOpen && <CommandPalette />}
      {project !== null && <ProjectModal />}
      {toast && (
        <div role="status" className="fixed bottom-7 left-1/2 z-[950] -translate-x-1/2">
          <div className="flex items-center gap-2.5 whitespace-nowrap rounded-xl border border-[rgba(34,197,94,.45)] bg-card2 px-[18px] py-3 font-mono text-[13px] text-fg shadow-[0_20px_50px_-20px_rgba(0,0,0,.6),0_0_30px_-12px_#22C55E] backdrop-blur-[18px] [animation:fadeUp_.4s_cubic-bezier(.2,.8,.2,1)_both]">
            <span className="text-green">✓</span>
            {toast}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
