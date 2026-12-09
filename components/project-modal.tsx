"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";

import { projects } from "@/data/projects";
import { prefersReducedMotion } from "@/lib/motion";
import { useUI } from "./ui-provider";

const pad = (n: number) => String(n).padStart(2, "0");

// FLIP keyframes: from the clicked card's rect to the modal's own rect
function flip(el: HTMLElement, o: DOMRect): Keyframe[] {
  const r = el.getBoundingClientRect();
  return [
    {
      transform: `translate(${o.left - r.left}px,${o.top - r.top}px) scale(${o.width / r.width},${o.height / r.height})`,
      opacity: 0.3,
      borderRadius: "22px",
    },
    { transform: "none", opacity: 1, borderRadius: "24px" },
  ];
}

export default function ProjectModal() {
  const { project, closeProject, stepProject, projectOrigin, projectDir } = useUI();
  const modalRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const shown = useRef<number | null>(null);

  const i = project ?? 0;
  const p = projects[i];
  const n = projects.length;

  // open: expand from the card; switch: slide content in the direction of travel
  useLayoutEffect(() => {
    const el = modalRef.current;
    if (!el || prefersReducedMotion()) return;
    if (shown.current === null) {
      if (projectOrigin.current) {
        el.animate(flip(el, projectOrigin.current), { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" });
        backdropRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
      }
    } else if (shown.current !== i) {
      el.scrollTop = 0;
      [imgRef.current, bodyRef.current].forEach((node, k) =>
        node?.animate(
          [
            { opacity: 0, transform: `translateX(${projectDir.current * 36}px)` },
            { opacity: 1, transform: "none" },
          ],
          { duration: 520, delay: k * 70, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
        )
      );
    }
    shown.current = i;
  }, [i, projectOrigin, projectDir]);

  const close = () => {
    const el = modalRef.current;
    if (closing.current) return;
    if (el && projectOrigin.current && !prefersReducedMotion()) {
      closing.current = true;
      const a = el.animate(flip(el, projectOrigin.current).reverse(), {
        duration: 340,
        easing: "cubic-bezier(.4,0,.2,1)",
        fill: "forwards",
      });
      backdropRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 340, fill: "forwards" });
      a.onfinish = closeProject;
    } else closeProject();
  };
  const closeRef = useRef(close);
  closeRef.current = close;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      else if (e.key === "ArrowRight") stepProject(1);
      else if (e.key === "ArrowLeft") stepProject(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [stepProject]);

  useEffect(() => modalRef.current?.focus(), []);

  const prev = projects[(i - 1 + n) % n];
  const next = projects[(i + 1) % n];
  const psr = p.problem && [
    ["problem", p.problem],
    ["solution", p.solution],
    ["result", p.result],
  ];

  return (
    <div className="fixed inset-0 z-[800] flex items-center justify-center p-[clamp(12px,3vw,40px)]">
      <div ref={backdropRef} onClick={close} className="absolute inset-0 bg-[rgba(5,8,14,.72)] backdrop-blur-[10px]" />
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        tabIndex={-1}
        className="relative max-h-[calc(100vh-48px)] w-full max-w-[1000px] origin-top-left overflow-auto rounded-3xl border border-glowline bg-bg2 shadow-[0_40px_120px_-30px_rgba(0,0,0,.7),0_0_80px_-40px_var(--cyan)] outline-none"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="btn-outline sticky top-4 z-[2] float-right mt-4 mr-4 size-11 rounded-xl border-line2 bg-card2"
        >
          <X size={18} strokeWidth={2} />
        </button>
        <div ref={imgRef} className="relative aspect-[21/9] border-b border-line">
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            sizes="(max-width: 1000px) 100vw, 1000px"
            className="object-cover"
          />
        </div>
        <div ref={bodyRef} className="p-[clamp(24px,4vw,48px)]">
          <div className="font-mono text-xs text-muted">
            <span className="text-cyan">{pad(i + 1)}</span> / {p.kicker}
          </div>
          <h3 className="mt-3.5 font-display text-[clamp(32px,4.4vw,52px)] leading-[1.02] font-semibold tracking-[-.04em]">
            {p.title}
          </h3>
          <p className="mt-3.5 max-w-[60ch] text-[17px] text-muted">{p.summary}</p>
          <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-px overflow-hidden rounded-[14px] border border-line bg-line">
            {[
              ["role", p.role],
              ["status", p.status],
              ["context", p.context],
            ].map(([k, v]) => (
              <div key={k} className="bg-bg2 px-4 py-3.5">
                <div className="font-mono text-[11px] text-muted">{k}</div>
                <div className="mt-1 text-[15px]">{v}</div>
              </div>
            ))}
          </div>
          {psr && (
            <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
              {psr.map(([k, v]) => (
                <div key={k}>
                  <div className="font-mono text-xs text-cyan">{"// " + k}</div>
                  <p className="mt-2 text-[15px]">{v}</p>
                </div>
              ))}
            </div>
          )}
          {p.features.length > 0 && (
            <>
              <div className="mt-8 font-mono text-xs text-cyan">{"// features"}</div>
              <ul className="mt-3 grid list-none gap-2.5 p-0">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[15px]">
                    <span className="font-mono text-cyan">→</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="mt-8 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <span key={s} className="tag px-[11px] py-1.5 text-fg">
                {s}
              </span>
            ))}
          </div>
          {p.url && (
            <a
              href={p.url}
              target="_blank"
              rel="noopener"
              className="btn-primary mt-8 h-[50px] gap-2.5 px-[22px] shadow-none"
            >
              Visit {p.urlLabel} <ArrowUpRight size={14} strokeWidth={2} />
            </a>
          )}
          <div className="mt-11 flex items-center justify-between gap-3 border-t border-line pt-[22px]">
            <button
              type="button"
              onClick={() => stepProject(-1)}
              aria-label="Previous project"
              className="btn-outline min-h-11 gap-2.5 border-line2 px-3.5 font-mono text-[13px]"
            >
              <span>←</span>
              <span data-desk="">{prev.title}</span>
            </button>
            <span className="font-mono text-xs text-muted">
              {pad(i + 1)} / {pad(n)}
            </span>
            <button
              type="button"
              onClick={() => stepProject(1)}
              aria-label="Next project"
              className="btn-outline min-h-11 gap-2.5 border-line2 px-3.5 font-mono text-[13px]"
            >
              <span data-desk="">{next.title}</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
