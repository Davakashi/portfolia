import { about } from "@/data/site";

// Go snippet for the code card; colours are the fixed syntax palette from the design
const K = ({ children }: { children: React.ReactNode }) => <span className="text-[#C084FC]">{children}</span>;
const T = ({ children }: { children: React.ReactNode }) => <span className="text-[#00E5FF]">{children}</span>;
const F = ({ children }: { children: React.ReactNode }) => <span className="text-[#FDE68A]">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-[#86EFAC]">{children}</span>;

const code = (
  <>
    <K>type</K> <T>Developer</T> <K>struct</K> {"{"}
    {"\n    Name  "}
    <T>string</T>
    {"\n    Base  "}
    <T>string</T>
    {"\n    Stack []"}
    <T>string</T>
    {"\n    Open  "}
    <T>bool</T>
    {"\n}\n\n"}
    <K>func</K> <F>main</F>
    {"() {\n    d := Developer{\n        Name:  "}
    <S>&quot;Davakashi&quot;</S>
    {",\n        Base:  "}
    <S>&quot;Ulaanbaatar&quot;</S>
    {",\n        Stack: []"}
    <T>string</T>
    {"{"}
    <S>&quot;Go&quot;</S>, <S>&quot;Next.js&quot;</S>, <S>&quot;K8s&quot;</S>
    {"},\n        Open:  "}
    <K>true</K>, <span className="text-[#6B7280]">{"// let's talk"}</span>
    {"\n    }; d."}
    <F>Ship</F>
    {"()\n}"}
  </>
);

export default function About() {
  return (
    <section id="about" data-section="" className="scroll-mt-20 py-[clamp(96px,12vw,160px)]">
      <div className="wrap">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-start gap-[clamp(48px,6vw,88px)]">
          <div data-stagger="90">
            <div data-reveal="" data-scramble="" className="section-label">
              {"01. // about"}
            </div>
            <h2 data-reveal="mask" className="section-h2">
              I ship real products, <span className="grad-text">end to end.</span>
            </h2>
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                data-reveal=""
                className={`${i ? "mt-4" : "mt-7"} max-w-[58ch] text-[17px] text-pretty text-muted`}
              >
                {p}
              </p>
            ))}
            <div className="mt-10 grid border-t border-line">
              {about.principles.map((r, i) => (
                <div
                  key={r.title}
                  data-reveal="left"
                  className="grid grid-cols-[56px_1fr] gap-4 border-b border-line py-5"
                >
                  <span className="pt-[3px] font-mono text-[13px] text-cyan">[{String(i + 1).padStart(2, "0")}]</span>
                  <div>
                    <div className="font-display text-[19px] font-semibold tracking-[-.01em]">{r.title}</div>
                    <div className="mt-1 text-[15px] text-muted">{r.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div data-stagger="120" className="flex flex-col gap-5">
            <div data-reveal="right">
              <div className="overflow-hidden rounded-[18px] border border-line bg-[rgba(8,11,20,.9)] shadow-card backdrop-blur-[14px] transition-[border-color,box-shadow] duration-[350ms] hover:border-glowline hover:shadow-[var(--shadow),0_0_50px_-20px_#00E5FF]">
                <div className="flex items-center justify-between border-b border-[rgba(148,163,184,.14)] px-4 py-3 font-mono text-xs text-[#6B7280]">
                  <span className="flex gap-4">
                    <span className="border-b border-[#00E5FF] pb-0.5 text-[#E5E7EB]">main.go</span>
                    <span>stack.ts</span>
                  </span>
                  <span>Go 1.22</span>
                </div>
                <pre className="m-0 overflow-x-auto py-5 font-mono text-[13px] leading-[1.8] text-[#E5E7EB]">
                  <code className="grid grid-cols-[44px_1fr]">
                    <span className="pr-4 text-right text-[#4B5563] select-none">
                      {Array.from({ length: 14 }, (_, i) => i + 1).join("\n")}
                    </span>
                    <span>{code}</span>
                  </code>
                </pre>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {about.stats.map((s) => (
                <div key={s.label} data-reveal="" data-glow="" className="glass rounded-2xl px-[18px] py-[22px]">
                  <div className="font-display text-[clamp(32px,4vw,44px)] leading-none font-semibold tracking-[-.04em]">
                    <span data-count={s.value} data-dec={s.decimals}>
                      {s.value.toFixed(s.decimals)}
                    </span>
                    {s.plus && <span className="text-cyan">+</span>}
                  </div>
                  <div className="mt-2.5 font-mono text-xs leading-normal text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
