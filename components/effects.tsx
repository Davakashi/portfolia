"use client";

import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "@/lib/motion";

const SCRAMBLE = "!<>-_/[]{}=+*^?#01";

/** Section label "decode": chars scramble and resolve left to right (~750ms). */
function scramble(el: HTMLElement, delay: number) {
  const node = el.childNodes.length === 1 && el.firstChild?.nodeType === 3 ? el.firstChild : null;
  if (!node || el.dataset.scr) return;
  el.dataset.scr = "1";
  const fin = node.nodeValue ?? "";
  const t0 = performance.now() + delay;
  const f = (t: number) => {
    const p = (t - t0) / 750;
    if (p >= 1.35) return void (node.nodeValue = fin);
    let o = "";
    for (let i = 0; i < fin.length; i++) {
      const th = i / fin.length;
      o +=
        fin[i] === " " || p >= th + 0.35
          ? fin[i]
          : p >= th - 0.2
            ? SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0]
            : " ";
    }
    node.nodeValue = o;
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

function countUp(el: HTMLElement) {
  const end = parseFloat(el.dataset.count ?? "0");
  const dec = +(el.dataset.dec ?? 0);
  const t0 = performance.now();
  const f = (t: number) => {
    const p = Math.min(1, (t - t0) / 1500);
    el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(dec);
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

/**
 * Page-wide motion, driven by data attributes in the markup:
 * data-reveal / data-stagger / data-scramble / data-count, data-speed (parallax),
 * data-tl + #timeline (timeline fill), data-section (active nav + rail),
 * data-glow, data-tilt, data-magnetic, plus the progress bar and custom cursor.
 */
export default function Effects() {
  const barRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rm = prefersReducedMotion();
    const fine = matchMedia("(pointer: fine)").matches;
    const html = document.documentElement;
    const timers: number[] = [];
    let mx = -999,
      my = -999,
      rx = -999,
      ry = -999,
      hoverState = "",
      raf = 0,
      cRaf = 0;
    let curGlow: HTMLElement | null = null,
      curTilt: HTMLElement | null = null,
      curMag: HTMLElement | null = null;

    // --- reveal on scroll ---
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((g) => {
      const step = +(g.dataset.stagger ?? 70);
      [...g.querySelectorAll<HTMLElement>("[data-reveal]")]
        .filter((el) => el.closest("[data-stagger]") === g)
        .forEach((el, i) => (el.dataset.delay = String(i * step)));
    });
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const counters = document.querySelectorAll<HTMLElement>("[data-count]");
    let io: IntersectionObserver | undefined, cio: IntersectionObserver | undefined;
    if (rm) reveals.forEach((el) => el.setAttribute("data-in", ""));
    else {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target as HTMLElement;
            const d = +(el.dataset.delay ?? 0);
            el.style.transitionDelay = d + "ms";
            el.setAttribute("data-in", "");
            if (el.hasAttribute("data-scramble")) scramble(el, d);
            io!.unobserve(el);
            timers.push(window.setTimeout(() => (el.style.transitionDelay = ""), d + 1500));
          }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
      );
      reveals.forEach((el) => io!.observe(el));
      cio = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            countUp(e.target as HTMLElement);
            cio!.unobserve(e.target);
          }),
        { threshold: 0.6 }
      );
      counters.forEach((el) => {
        el.textContent = (0).toFixed(+(el.dataset.dec ?? 0));
        cio!.observe(el);
      });
    }

    // --- scroll-driven work, throttled to one rAF ---
    const hero = document.getElementById("top");
    const heroInner = document.querySelector<HTMLElement>("[data-hero-inner]");
    const tl = document.getElementById("timeline");
    const tlFill = document.querySelector<HTMLElement>("[data-tl-fill]");
    const update = () => {
      const y = scrollY;
      const vh = innerHeight;
      const max = html.scrollHeight - vh;
      if (heroInner && !rm) {
        const p = Math.min(1, Math.max(0, y / vh));
        heroInner.style.transform = `translate3d(0,${(p * 90).toFixed(1)}px,0) scale(${(1 - p * 0.05).toFixed(4)})`;
        heroInner.style.opacity = (1 - p * 0.95).toFixed(3);
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      if (!rm)
        document.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
          const r = el.parentElement!.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          el.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * +el.dataset.speed!).toFixed(1)}px,0)`;
        });
      if (tl && tlFill) {
        const r = tl.getBoundingClientRect();
        const mark = vh * 0.62;
        tlFill.style.transform = `scaleY(${rm ? 1 : Math.min(1, Math.max(0, (mark - r.top) / r.height))})`;
        tl.querySelectorAll("[data-tl]").forEach((it) => {
          if (rm || it.getBoundingClientRect().top + 14 <= mark) it.setAttribute("data-in", "");
        });
      }
      let cur = "top";
      document.querySelectorAll("[data-section]").forEach((s) => {
        if (s.getBoundingClientRect().top < vh * 0.4) cur = s.id;
      });
      document
        .querySelectorAll("[data-railitem]")
        .forEach((a) => a.toggleAttribute("data-active", a.getAttribute("href") === "#" + cur));
      if (cur === "education") cur = "experience";
      document
        .querySelectorAll("[data-navlink]")
        .forEach((a) => a.toggleAttribute("data-active", a.getAttribute("href") === "#" + cur));
    };
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          update();
        });
    };

    // --- pointer: cursor, hero spotlight, glow borders, tilt, magnetic ---
    const resetGlow = () => {
      curGlow?.style.setProperty("--go", "0");
      curGlow = null;
    };
    const resetTilt = () => {
      if (!curTilt) return;
      curTilt.style.transform = "";
      curTilt.style.setProperty("--z", "1");
      curTilt.style.setProperty("--go", "0");
      curTilt = null;
    };
    const resetMag = () => {
      if (curMag) curMag.style.transform = "";
      curMag = null;
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      html.toggleAttribute("data-cursor", fine && !rm && e.pointerType === "mouse");
      const t = e.target instanceof Element ? e.target : null;
      hoverState = !t
        ? ""
        : t.closest("[data-tilt]")
          ? "view"
          : t.closest("a,button,select,label,[role=button]")
            ? "link"
            : "";
      if (hero) {
        const r = hero.getBoundingClientRect();
        if (e.clientY < r.bottom) {
          hero.style.setProperty("--mx", e.clientX - r.left + "px");
          hero.style.setProperty("--my", e.clientY - r.top + "px");
        }
      }
      if (rm || !fine || !t) return;

      const g = t.closest<HTMLElement>("[data-glow]");
      if (curGlow && curGlow !== g) resetGlow();
      if (g) {
        const r = g.getBoundingClientRect();
        g.style.setProperty("--gx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
        g.style.setProperty("--gy", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
        g.style.setProperty("--go", "1");
        curGlow = g;
      }

      const tilt = t.closest<HTMLElement>("[data-tilt]");
      if (curTilt && curTilt !== tilt) resetTilt();
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const k = r.width > 700 ? 0.45 : 1;
        tilt.style.transform = `perspective(1100px) rotateX(${((0.5 - py) * 7 * k).toFixed(2)}deg) rotateY(${((px - 0.5) * 9 * k).toFixed(2)}deg) translateZ(0)`;
        tilt.style.setProperty("--z", "1.06");
        tilt.style.setProperty("--go", "1");
        tilt.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
        tilt.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
        curTilt = tilt;
      }

      const m = t.closest<HTMLElement>("[data-magnetic]");
      if (curMag && curMag !== m) resetMag();
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px,${((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1)}px)`;
        curMag = m;
      }
    };
    const onLeave = () => {
      mx = my = -999;
      resetTilt();
      resetMag();
      resetGlow();
    };
    // a card that opens the modal must drop its tilt first, or the FLIP starts from a rotated rect
    const onDown = () => resetTilt();

    const cursorFrame = () => {
      cRaf = requestAnimationFrame(cursorFrame);
      const d = dotRef.current;
      const r = ringRef.current;
      if (!d || !r || mx < -900) return;
      if (rx < -900) {
        rx = mx;
        ry = my;
      }
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      d.style.transform = `translate3d(${mx}px,${my}px,0)`;
      r.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0) translate(-50%,-50%)`;
      if (r.dataset.state !== hoverState) r.dataset.state = hoverState;
    };

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    update();
    if (!rm) cursorFrame();

    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(cRaf);
      timers.forEach(clearTimeout);
      io?.disconnect();
      cio?.disconnect();
      html.removeAttribute("data-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={barRef}
        className="pointer-events-none fixed inset-x-0 top-0 z-[600] h-0.5 origin-left [transform:scaleX(0)] bg-[image:var(--grad)] shadow-[0_0_12px_var(--cyan)]"
      />
      <div
        data-cur=""
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[900] -mt-[3px] -ml-[3px] size-1.5 rounded-full bg-cyan shadow-[0_0_10px_var(--cyan)]"
      />
      <div
        data-cur=""
        data-ring=""
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[899] items-center justify-center rounded-full border-[1.5px] border-glowline"
      >
        <span data-ringlabel="" className="font-mono text-[11px] tracking-[.08em] text-cyan">
          open
        </span>
      </div>
    </>
  );
}
