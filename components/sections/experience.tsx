import Image from "next/image";
import { GraduationCap } from "lucide-react";

import { experiences } from "@/data/experiences";
import { education } from "@/data/site";

export function Experience() {
  return (
    <section id="experience" data-section="" className="scroll-mt-20 py-[clamp(80px,10vw,140px)]">
      <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-[clamp(48px,6vw,88px)]">
        <div data-stagger="90" className="sticky top-[120px]">
          <div data-reveal="" data-scramble="" className="section-label">
            {"04. experience.log"}
          </div>
          <h2 data-reveal="mask" className="section-h2">
            Where I&apos;ve <span className="grad-text">shipped.</span>
          </h2>
          <p data-reveal="" className="mt-6 max-w-[40ch] text-base text-muted">
            Product work, a DevOps internship at Khan Bank, QA at Erxes, and a lot of 48-hour weekends.
          </p>
        </div>

        <div id="timeline" className="relative pl-11">
          <div className="absolute top-2 bottom-2 left-[9px] w-0.5 rounded-sm bg-line" />
          <div
            data-tl-fill=""
            className="absolute top-2 bottom-2 left-[9px] w-0.5 origin-top rounded-sm bg-[linear-gradient(180deg,var(--cyan),var(--violet))] shadow-[0_0_12px_var(--cyan)] [transform:scaleY(0)]"
          />
          {experiences.map((x, i) => (
            <div key={x.role} data-tl="" className={`relative ${i < experiences.length - 1 ? "pb-14" : ""}`}>
              <span data-dot="" className="absolute top-1.5 -left-[41px] size-4 rounded-full" />
              <div className="font-mono text-xs text-cyan">{x.period}</div>
              <div className="mt-3.5 flex items-center gap-3.5">
                <span
                  className="relative flex size-[52px] flex-none overflow-hidden rounded-xl border border-line2"
                  style={{ background: x.logoBg, padding: x.logoPadding }}
                >
                  <span className="relative size-full">
                    <Image src={x.logo} alt={x.logoAlt} fill sizes="52px" className="object-contain" />
                  </span>
                </span>
                <div className="min-w-0">
                  <h3 className="m-0 font-display text-2xl leading-[1.2] font-semibold tracking-[-.02em]">{x.role}</h3>
                  <div className="mt-0.5 text-[15px] text-muted">{x.company}</div>
                </div>
              </div>
              {x.paragraphs.map((p, k) => (
                <p key={k} className={`${k ? "mt-2.5" : "mt-3"} max-w-[52ch] text-[15px] text-muted`}>
                  {p}
                </p>
              ))}
              {x.tech.length > 0 && (
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {x.tech.map((t) => (
                    <span key={t} className="tag rounded-md px-[9px] py-1 text-[11.5px]">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" data-section="" className="scroll-mt-20 pb-[clamp(80px,10vw,140px)]">
      <div className="wrap">
        <div
          data-reveal=""
          data-glow=""
          className="glass grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] items-center gap-8 rounded-[22px] p-[clamp(28px,4vw,44px)] shadow-card"
        >
          <div className="flex items-start gap-5">
            <span className="flex size-[52px] flex-none items-center justify-center rounded-[14px] border border-glowline bg-glow2 text-cyan">
              <GraduationCap size={24} strokeWidth={1.75} />
            </span>
            <div>
              <div className="font-mono text-[13px] text-cyan">05. education.md</div>
              <h3 className="mt-2.5 font-display text-[clamp(24px,2.8vw,32px)] leading-[1.15] font-semibold tracking-[-.03em]">
                {education.degree}
              </h3>
              <div className="mt-1.5 text-muted">
                {education.school} · {education.years} · GPA {education.gpa}
              </div>
            </div>
          </div>
          <div className="grid gap-3 text-[15px]">
            {education.rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[76px_1fr] gap-3">
                <span className="pt-[3px] font-mono text-xs text-cyan">{r.label}</span>
                <span>{r.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
