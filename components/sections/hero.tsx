import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";

import { site } from "@/data/site";
import { Kbd } from "../chrome";
import { Particles, Terminal, Typewriter } from "../hero-motion";

const ease = "cubic-bezier(.2,.8,.2,1)";

export default function Hero() {
  // letters animate in one by one across both lines: 1.05s start, 40ms stagger
  let li = 0;
  const letter = (ch: string, accent = false) => (
    <span
      key={li}
      aria-hidden="true"
      className={`inline-block ${accent ? "text-cyan" : ""}`}
      style={{ animation: `letterIn .8s ${ease} ${(1.05 + li++ * 0.04).toFixed(2)}s both` }}
    >
      {ch}
    </span>
  );
  const words = site.tagline.flatMap(({ text, tone }) => text.split(" ").map((w) => ({ w, tone })));

  return (
    <section id="top" data-section="" className="relative flex min-h-svh items-center overflow-hidden pt-[132px] pb-24">
      <Particles />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(640px_circle_at_var(--mx,68%)_var(--my,40%),var(--glow2),transparent_60%)]"
      />

      <div data-hero-inner="" className="wrap relative w-full will-change-[transform,opacity]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-center gap-[clamp(56px,7vw,96px)]">
          <div className="flex flex-col items-start">
            <div
              className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(34,197,94,.35)] bg-[rgba(34,197,94,.08)] py-[7px] pr-3.5 pl-3 font-mono text-xs text-fg"
              style={{ animation: `fadeUp .7s ${ease} .9s both` }}
            >
              <span className="relative inline-block size-2">
                <span className="absolute inset-0 rounded-full bg-green [animation:ping_1.8s_cubic-bezier(0,0,.2,1)_infinite]" />
                <span className="absolute inset-0 rounded-full bg-green shadow-[0_0_10px_var(--green)]" />
              </span>
              {site.availability}
            </div>

            <p className="mt-9 mb-2.5 font-mono text-sm text-muted [animation:fadeUp_.6s_ease_1s_both]">
              <span className="text-cyan">&gt;</span> hello, world. I&apos;m
            </p>
            <h1
              aria-label={site.name.join(" ")}
              className="m-0 flex flex-col font-display text-[clamp(42px,6.4vw,88px)] leading-[.98] font-semibold tracking-[-.05em] text-fg"
            >
              <span className="flex">{[...site.name[0]].map((c) => letter(c))}</span>
              <span className="flex">
                {[...site.name[1]].map((c) => letter(c))}
                {letter(".", true)}
              </span>
            </h1>

            <div className="mt-5 flex min-h-[1.6em] items-center gap-2.5 font-mono text-[clamp(16px,2vw,22px)] font-medium [animation:fadeUp_.6s_ease_1.55s_both]">
              <span className="text-muted">~/</span>
              <Typewriter />
              <span className="-ml-1.5 h-[1.1em] w-0.5 bg-cyan shadow-[0_0_8px_var(--cyan)] [animation:blink_1s_steps(1)_infinite]" />
            </div>

            <p className="mt-6 max-w-[30ch] font-display text-[clamp(20px,2.2vw,26px)] leading-[1.35] tracking-[-.015em] text-fg">
              {words.map(({ w, tone }, i) => (
                <span key={i}>
                  <span
                    className={`inline-block ${tone === "accent" ? "text-cyan" : tone === "muted" ? "text-muted" : ""}`}
                    style={{ animation: `wordIn .6s ${ease} ${(1.7 + i * 0.06).toFixed(2)}s both` }}
                  >
                    {w}
                  </span>{" "}
                </span>
              ))}
            </p>

            <div className="mt-10 flex flex-wrap gap-3.5" style={{ animation: `fadeUp .7s ${ease} 2.35s both` }}>
              <span data-magnetic="" className="magnetic inline-block">
                <a href="#projects" className="btn-primary">
                  View projects
                  <ArrowRight size={16} strokeWidth={2} />
                </a>
              </span>
              <span data-magnetic="" className="magnetic inline-block">
                <a href={site.cv} download className="btn-secondary">
                  <Download size={16} strokeWidth={2} />
                  Download CV
                </a>
              </span>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-[22px] gap-y-2 font-mono text-xs text-muted [animation:fadeUp_.7s_ease_2.45s_both]">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} strokeWidth={1.75} />
                {site.location}
              </span>
              {site.heroMeta.map((m) => (
                <span key={m}>{m}</span>
              ))}
              <span data-desk="">
                press{" "}
                <span className="text-cyan">
                  <Kbd />
                </span>{" "}
                to jump anywhere
              </span>
            </div>
          </div>

          <div
            className="relative w-full max-w-[460px] justify-self-end pb-24"
            style={{ animation: `fadeUp 1s ${ease} 1.3s both` }}
          >
            <div data-speed="-0.06">
              <div className="glass relative rounded-[26px] p-2.5 shadow-[var(--shadow),0_0_80px_-40px_var(--cyan)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[18px]">
                  <Image
                    src={site.photo.src}
                    alt={site.photo.alt}
                    fill
                    priority
                    sizes="(max-width: 1040px) 90vw, 460px"
                    className="object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute top-[22px] right-[22px] rounded-lg border border-line bg-card2 px-2.5 py-[5px] font-mono text-[11px] text-muted">
                  {site.photo.tag}
                </div>
              </div>
            </div>
            <div data-speed="0.07" className="absolute bottom-0 left-[clamp(-72px,-6vw,-8px)] w-[min(370px,94%)]">
              <div className="overflow-hidden rounded-[14px] border border-[rgba(0,229,255,.28)] bg-[rgba(8,11,20,.92)] shadow-[0_30px_60px_-20px_rgba(0,0,0,.6),0_0_40px_-18px_#00E5FF] backdrop-blur-[14px]">
                <div className="flex items-center gap-[7px] border-b border-[rgba(148,163,184,.14)] px-3.5 py-[11px]">
                  <span className="size-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="size-2.5 rounded-full bg-[#28C840]" />
                  <span className="ml-2 font-mono text-[11px] text-[#6B7280]">zsh — davakashi@ub</span>
                </div>
                <Terminal />
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] tracking-[.12em] text-muted [animation:fadeUp_.8s_ease_2.6s_both]"
      >
        <span className="flex h-[34px] w-[22px] justify-center rounded-xl border-[1.5px] border-line2 pt-1.5">
          <span className="h-[7px] w-[3px] rounded-sm bg-cyan [animation:scrollDot_1.8s_ease-in-out_infinite]" />
        </span>
        scroll
      </a>
    </section>
  );
}
