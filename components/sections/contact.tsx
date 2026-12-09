"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

import { site } from "@/data/site";
import { useUI } from "../ui-provider";

type Status = { state: "idle" | "sending" } | { state: "sent"; to: string } | { state: "error"; message: string };

function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [openedAt] = useState(Date.now);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.state === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsed: Date.now() - openedAt }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong. Please email me directly.");
      form.reset();
      setStatus({ state: "sent", to: String(data.email) });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : String(err) });
    }
  };

  if (status.state === "sent")
    return (
      <div
        className="font-mono text-sm leading-[1.9] [animation:fadeUp_.5s_cubic-bezier(.2,.8,.2,1)_both]"
        role="status"
      >
        <div className="text-muted">
          <span className="text-green">$</span> send --message
        </div>
        <div className="text-muted">
          → connecting to inbox… <span className="text-green">ok</span>
        </div>
        <div className="mt-2 text-fg">
          <span className="text-green">✓</span> Message delivered.
        </div>
        <div className="text-muted">
          I&apos;ll reply to <span className="text-cyan">{status.to}</span> soon.
        </div>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="btn-outline mt-6 h-11 border-line2 px-[18px] font-mono text-[13px]"
        >
          send another
        </button>
      </div>
    );

  const sending = status.state === "sending";
  const label = "font-mono text-xs text-muted";
  return (
    <form onSubmit={submit} className="grid gap-[22px]">
      {/* Honeypot: hidden from people and screen readers, bots fill it in. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
        <label className="grid gap-2">
          <span className={label}>name</span>
          <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className="field" />
        </label>
        <label className="grid gap-2">
          <span className={label}>email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@company.com"
            className="field"
          />
        </label>
      </div>
      <label className="grid gap-2">
        <span className={label}>company &amp; role</span>
        <input name="company" maxLength={200} placeholder="e.g. Backend engineer at …" className="field" />
      </label>
      <label className="grid gap-2">
        <span className={label}>message</span>
        <textarea
          name="message"
          rows={5}
          maxLength={5000}
          placeholder="A few lines about what you have in mind"
          className="field h-auto min-h-[120px] resize-y py-3"
        />
      </label>
      <span data-magnetic="" className="magnetic block">
        <button
          type="submit"
          disabled={sending}
          className="btn-primary w-full justify-between px-[22px] shadow-[0_0_26px_-6px_var(--glow)]"
        >
          <span>{sending ? "$ sending…" : "$ send --message"}</span>
          <ArrowRight size={16} strokeWidth={2} />
        </button>
      </span>
      {status.state === "error" && (
        <p role="alert" className="-mt-2 font-mono text-[13px] text-[#F87171]">
          ✗ {status.message}
        </p>
      )}
    </form>
  );
}

export default function Contact() {
  const { copied, copyEmail } = useUI();
  const row = "glass flex items-center gap-4 rounded-[14px] backdrop-blur-none";
  const key = "w-[70px] flex-none font-mono text-xs text-muted";
  return (
    <section
      id="contact"
      data-section=""
      className="scroll-mt-20 pt-[clamp(80px,10vw,140px)] pb-[clamp(64px,8vw,96px)]"
    >
      <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-[clamp(48px,6vw,80px)]">
        <div data-stagger="90">
          <div data-reveal="" data-scramble="" className="section-label">
            {"06. contact()"}
          </div>
          <h2 data-reveal="mask" className="section-h2 text-[clamp(38px,5.4vw,68px)] leading-none tracking-[-.04em]">
            Let&apos;s work <span className="grad-text">together.</span>
          </h2>
          <p data-reveal="" className="mt-6 max-w-[44ch] text-[17px] text-muted">
            I&apos;m looking for full-time Frontend, Full-Stack or DevOps roles. Tell me a little about the team and the
            position, and I&apos;ll get back to you by email.
          </p>
          <div className="mt-10 grid gap-2.5">
            <div data-reveal="left" data-glow="" className={`${row} py-2.5 pr-2.5 pl-[18px]`}>
              <Mail size={20} strokeWidth={1.75} className="text-cyan" />
              <span className={key}>email</span>
              <a href={`mailto:${site.email}`} className="min-w-0 flex-1 text-fg [overflow-wrap:anywhere]">
                {site.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="btn-outline h-[38px] flex-none rounded-[9px] border-line2 px-3 font-mono text-xs"
              >
                {copied ? "copied ✓" : "copy"}
              </button>
            </div>
            {[
              { k: "github", Icon: Github, ...site.github },
              { k: "linkedin", Icon: Linkedin, ...site.linkedin },
            ].map(({ k, Icon, label, url }) => (
              <a
                key={k}
                data-reveal="left"
                data-glow=""
                href={url}
                target="_blank"
                rel="noopener"
                className={`${row} px-[18px] py-4 text-fg`}
              >
                <Icon size={20} strokeWidth={1.75} className="text-cyan" />
                <span className={key}>{k}</span>
                <span className="flex-1">{label}</span>
                <ArrowUpRight size={16} strokeWidth={2} className="text-muted" />
              </a>
            ))}
          </div>
        </div>

        <div data-reveal="right">
          <div
            data-glow=""
            className="rounded-3xl border border-line bg-card p-[clamp(24px,3.4vw,40px)] shadow-[var(--shadow),0_0_90px_-50px_var(--cyan)] backdrop-blur-[20px] backdrop-saturate-[140%]"
          >
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-7 font-mono text-xs text-muted">
        <span>
          © {new Date().getFullYear()} {site.name.join(" ")} · {site.location}
        </span>
        <span>built with next.js, go and too much coffee</span>
        <a href="#top" className="flex items-center gap-1.5">
          back to top ↑
        </a>
      </div>
    </footer>
  );
}
