import { marquee, skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" data-section="" className="scroll-mt-20 py-[clamp(80px,10vw,140px)]">
      <div className="wrap">
        <div data-stagger="90">
          <div data-reveal="" data-scramble="" className="section-label">
            02. &lt;skills /&gt;
          </div>
          <h2 data-reveal="mask" className="section-h2">
            The <span className="grad-text">stack</span> I work in.
          </h2>
        </div>
        <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-4">
          {skillGroups.map((g) => (
            <div key={g.folder} data-reveal="" data-glow="" className="glass rounded-[20px] px-6 py-[26px]">
              <div className="flex justify-between font-mono text-[13px]">
                <span className="text-fg">{g.folder}</span>
                <span className="text-muted">{String(g.items.length).padStart(2, "0")}</span>
              </div>
              <div data-stagger={g.stagger} className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} data-reveal="pop">
                    <span className="chip">{s}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        data-reveal=""
        aria-hidden="true"
        className="mt-[72px] overflow-hidden border-y border-line py-[22px] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
      >
        <div className="flex w-max gap-12 font-display text-[clamp(22px,3vw,32px)] font-medium tracking-[-.02em] whitespace-nowrap text-muted [animation:marquee_38s_linear_infinite]">
          {[0, 1].flatMap((copy) =>
            marquee.flatMap((m) => [
              <span key={`${copy}-${m}`}>{m}</span>,
              <span key={`${copy}-${m}/`} className="text-cyan">
                /
              </span>,
            ])
          )}
        </div>
      </div>
    </section>
  );
}
