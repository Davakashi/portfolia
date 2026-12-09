"use client";

import Image from "next/image";
import { ArrowRight, Trophy } from "lucide-react";

import { projects, type Project } from "@/data/projects";
import { useUI } from "../ui-provider";

const pad = (n: number) => String(n).padStart(2, "0");

function Card({ p, i }: { p: Project; i: number }) {
  const { openProject } = useUI();
  const open = (el: HTMLElement) => openProject(i, el.getBoundingClientRect());
  const big = p.kicker === "hackathon";

  const props = {
    "data-tilt": "",
    "data-glow": "",
    role: "button",
    tabIndex: 0,
    "aria-label": `Open ${p.title} details`,
    onClick: (e: React.MouseEvent<HTMLDivElement>) => open(e.currentTarget),
    onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(e.currentTarget);
      }
    },
  };

  if (!big)
    return (
      <div
        {...props}
        className="glass card-hover flex h-full flex-col-reverse justify-end gap-6 rounded-[22px] p-7 shadow-card"
      >
        <div>
          <div className="font-mono text-xs text-muted">
            <span className="text-cyan">{pad(i + 1)}</span> / {p.kicker}
          </div>
          <h3 className="mt-3 font-display text-[26px] font-semibold tracking-[-.03em]">{p.title}</h3>
          <p className="mt-2 text-[15px] text-muted">{p.blurb}</p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-line">
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            sizes="(max-width: 1040px) 100vw, 560px"
            className="object-cover"
          />
        </div>
      </div>
    );

  const rows = [
    ["built", p.blurb],
    ["event", p.context],
    ["result", p.status],
    ["role", p.role],
  ];
  return (
    <div {...props} className="glass card-hover flex h-full flex-col overflow-hidden rounded-[22px] shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <div data-speed="0.04" className="absolute inset-x-0 -inset-y-[6%]">
          <div className="absolute inset-0 [transform:scale(var(--z,1))] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]">
            <Image
              src={p.image}
              alt={p.imageAlt}
              fill
              sizes="(max-width: 1040px) 100vw, 590px"
              className="object-cover"
            />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(360px_circle_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,.10),transparent_60%)] opacity-[var(--go,0)] transition-opacity duration-300" />
        <span className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-line bg-card2 px-[11px] py-1.5 font-mono text-[11px] text-fg">
          <Trophy size={12} strokeWidth={2} className="text-cyan" />
          {p.status}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex justify-between font-mono text-xs text-muted">
          <span>
            <span className="text-cyan">{pad(i + 1)}</span> / {p.kicker}
          </span>
          <span>{p.year}</span>
        </div>
        <h3 className="mt-4 font-display text-[28px] leading-[1.1] font-semibold tracking-[-.03em]">{p.title}</h3>
        <div className="mt-[18px] grid gap-2.5 text-[15px]">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[76px_1fr] gap-3">
              <span className="pt-[3px] font-mono text-xs text-cyan">{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
        <div data-stagger="60" className="mt-[22px] flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} data-reveal="left" className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-1.5 pt-6 font-mono text-[13px]">
          view details <ArrowRight size={14} strokeWidth={2} />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" data-section="" className="scroll-mt-20 py-[clamp(80px,10vw,140px)]">
      <div className="wrap">
        <div data-stagger="90" className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div data-reveal="" data-scramble="" className="section-label">
              {"03. projects[]"}
            </div>
            <h2 data-reveal="mask" className="section-h2">
              Selected <span className="grad-text">work.</span>
            </h2>
          </div>
          <p data-reveal="" className="m-0 max-w-[36ch] text-base text-muted">
            Problem, solution, result. Open any card for the full breakdown.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] gap-5">
          {projects.map((p, i) => (
            <article key={p.slug} data-reveal="">
              <Card p={p} i={i} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
