"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Frame } from "./frame";
import { BRAND, NAV, MANIFESTO, APPROACH, WORK, MATERIALS, STATS, CLOSE } from "@/config";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* ── Nav ─────────────────────────────────────────────────────────── */
export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="relative z-10 shrink-0" aria-label={BRAND.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/img/logo.png"
            alt={BRAND.name}
            className="h-11 w-auto object-contain md:h-12"
          />
        </a>
        <div className="hidden items-center gap-9 mix-blend-difference md:flex">
          {NAV.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-[11px] uppercase tracking-[0.3em] text-plaster/80 transition-colors hover:text-plaster">
              {label}
            </a>
          ))}
        </div>
        <a href={`#${"studio"}`} className="text-[11px] uppercase tracking-[0.3em] text-plaster mix-blend-difference">
          {BRAND.city}
        </a>
      </nav>
    </header>
  );
}

/* ── Manifesto — words fill from stone to ink as they pass centre ── */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const split = new SplitText(bodyRef.current, { type: "words" });
      gsap.set(split.words, { color: "rgba(138,129,117,0.35)" });
      gsap.to(split.words, {
        color: "#1a1611",
        stagger: 0.4,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 72%", end: "bottom 62%", scrub: true },
      });
      gsap.from("[data-mani-eyebrow]", {
        opacity: 0, y: 20, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-plaster px-6 py-[22vh] md:px-10">
      <div className="mx-auto max-w-4xl">
        <p data-mani-eyebrow className="mb-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
          <span className="h-px w-10 bg-clay/50" /> {MANIFESTO.eyebrow}
        </p>
        <p ref={bodyRef} className="font-demeure text-[clamp(1.7rem,3.6vw,3rem)] font-light leading-[1.28]">
          {MANIFESTO.body}
        </p>
      </div>
    </section>
  );
}

/* ── Approach — a sticky title beside four numbered movements ─────── */
export function Approach() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
        gsap.from(step, {
          opacity: 0, y: 40, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: step, start: "top 82%" },
        });
        const rule = step.querySelector<HTMLElement>("[data-step-rule]");
        if (rule) {
          gsap.fromTo(rule, { scaleX: 0 }, {
            scaleX: 1, duration: 1.1, ease: "power2.inOut",
            scrollTrigger: { trigger: step, start: "top 82%" },
          });
        }
      });
      const t = gsap.utils.toArray<HTMLElement>("[data-approach-title] [data-line]");
      gsap.from(t, {
        yPercent: 120, duration: 0.9, stagger: 0.08, ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="approach" className="bg-plaster-deep px-6 py-[16vh] md:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-[0.85fr_1.15fr]">
        <div className="md:sticky md:top-[28vh] md:self-start">
          <p className="mb-7 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
            <span className="h-px w-10 bg-clay/50" /> {APPROACH.eyebrow}
          </p>
          <h2 data-approach-title className="font-demeure text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.04]">
            {APPROACH.title.map((l, i) => (
              <span key={i} className="block overflow-hidden">
                <span data-line className="inline-block">{l}</span>
              </span>
            ))}
          </h2>
        </div>
        <div className="flex flex-col">
          {APPROACH.steps.map((s) => (
            <div key={s.n} data-step className="border-t border-ink/12 py-9">
              <div className="flex items-baseline gap-6">
                <span className="font-demeure text-sm font-light text-clay">{s.n}</span>
                <div className="flex-1">
                  <h3 className="font-demeure text-2xl font-light md:text-3xl">{s.name}</h3>
                  <span data-step-rule className="mt-4 block h-px w-full origin-left bg-ink/15" />
                  <p className="mt-5 max-w-lg text-sm font-light leading-relaxed text-stone">{s.copy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Work — animated media: clip reveal + a curtain wipe + constant
      in-frame parallax so the photographs never sit still ──────────── */
function WorkMedia({
  src,
  label,
  aspect,
  parallax = 12,
}: {
  src?: string;
  label?: string;
  aspect: string;
  parallax?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const img = wrap.querySelector<HTMLElement>("[data-pimg]")!;
    const curtain = wrap.querySelector<HTMLElement>("[data-curtain]")!;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // the reveal: a clay curtain wipes up off the frame
      const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: "top 86%" } });
      tl.fromTo(wrap, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut" })
        .fromTo(curtain, { yPercent: 0 }, { yPercent: -101, duration: 1.1, ease: "power3.inOut" }, 0)
        .fromTo(img, { scale: 1.28 }, { scale: 1.12, duration: 1.4, ease: "power3.out" }, 0.15);
      // constant life: the photo drifts vertically within its frame as
      // the card travels through the viewport
      if (!reduced) {
        gsap.fromTo(
          img,
          { yPercent: -parallax },
          {
            yPercent: parallax,
            ease: "none",
            scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
    }, wrap);
    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${aspect}`}>
      {/* over-tall inner so it can parallax without exposing an edge */}
      <div data-pimg className="absolute -top-[12%] left-0 h-[124%] w-full will-change-transform">
        <Frame
          src={src}
          label={label}
          className="h-full w-full"
          imgClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
      </div>
      {/* the wipe curtain */}
      <div data-curtain aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-clay" />
      {/* hover tint */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/15" />
    </div>
  );
}

export function Work() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const t = gsap.utils.toArray<HTMLElement>("[data-work-title] [data-line]");
      gsap.from(t, {
        yPercent: 120, duration: 0.9, stagger: 0.08, ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      });
      // captions rise as each grid card settles
      gsap.utils.toArray<HTMLElement>("[data-work-cap]").forEach((cap) => {
        gsap.from(cap, {
          opacity: 0, y: 18, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: cap, start: "top 92%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="work" className="bg-plaster px-6 py-[16vh] md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
              <span className="h-px w-10 bg-clay/50" /> {WORK.eyebrow}
            </p>
            <h2 data-work-title className="font-demeure text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.04]">
              {WORK.title.map((l, i) => (
                <span key={i} className="block overflow-hidden">
                  <span data-line className="inline-block">{l}</span>
                </span>
              ))}
            </h2>
          </div>
        </div>

        {/* lead project */}
        <div className="group relative mb-6">
          <WorkMedia src={WORK.lead.img} label={WORK.lead.name} aspect="aspect-[16/9] w-full" parallax={9} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2/3 bg-gradient-to-t from-espresso/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-4 p-7 md:p-9">
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-clay-soft">{WORK.lead.tag}</p>
              <h3 className="mt-2 font-demeure text-3xl font-light text-plaster md:text-4xl">{WORK.lead.name}</h3>
            </div>
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-plaster/70">
              {WORK.lead.place} · {WORK.lead.year} · {WORK.lead.area}
              <span className="inline-block translate-x-0 text-clay-soft transition-transform duration-500 group-hover:translate-x-2" aria-hidden>→</span>
            </p>
          </div>
        </div>

        {/* grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {WORK.grid.map((p) => (
            <div key={p.name} className="group">
              <WorkMedia src={p.img} label={p.name} aspect="aspect-[4/5] w-full" parallax={14} />
              <div data-work-cap className="mt-4 flex items-baseline justify-between">
                <h3 className="font-demeure text-xl font-light">
                  {p.name}
                  <span className="ml-2 inline-block text-clay opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden>→</span>
                </h3>
                <span className="text-[10px] uppercase tracking-[0.25em] text-stone">{p.year}</span>
              </div>
              <p data-work-cap className="mt-1 text-[11px] uppercase tracking-[0.25em] text-stone">{p.place} · {p.area}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Materials — a pinned horizontal palette you walk through ─────── */
export function Materials() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const track = trackRef.current!;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      const scrollLen = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -scrollLen(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${scrollLen()}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="materials" className="relative overflow-hidden bg-espresso text-plaster">
      <div ref={trackRef} className="flex h-screen items-center gap-6 px-6 will-change-transform md:gap-8 md:px-10">
        {/* intro panel */}
        <div className="flex h-full w-[86vw] shrink-0 flex-col justify-center md:w-[38vw]">
          <p className="mb-7 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay-soft">
            <span className="h-px w-10 bg-clay/50" /> {MATERIALS.eyebrow}
          </p>
          <h2 className="font-demeure text-[clamp(2.4rem,5vw,4.2rem)] font-light leading-[1.04]">
            {MATERIALS.title.map((l, i) => (
              <span key={i} className="block">{l}</span>
            ))}
          </h2>
          <p className="mt-7 max-w-xs text-sm font-light leading-relaxed text-plaster/60">
            Six surfaces, chosen to age well and read warm at every hour. Scroll to walk the palette.
          </p>
        </div>
        {/* material panels */}
        {MATERIALS.items.map((m, i) => (
          <figure key={m.name} className="relative h-[68vh] w-[74vw] shrink-0 overflow-hidden md:w-[30vw]">
            <Frame src={m.img} label={m.name} tone={m.tone} className="h-full w-full" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-espresso/85 to-transparent p-6">
              <div>
                <h3 className="font-demeure text-2xl font-light text-plaster">{m.name}</h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-plaster/60">{m.note}</p>
              </div>
              <span className="font-demeure text-sm font-light text-clay-soft">0{i + 1}</span>
            </figcaption>
          </figure>
        ))}
        <div className="w-6 shrink-0 md:w-10" aria-hidden />
      </div>
    </section>
  );
}

/* ── Stats — numerals count up as they enter ─────────────────────── */
export function Stats() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-stat-value]").forEach((el) => {
        const end = Number(el.dataset.statValue || "0");
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.8, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => { el.firstChild!.textContent = String(Math.round(obj.v)); },
        });
      });
      gsap.from("[data-stat]", {
        opacity: 0, y: 30, duration: 0.9, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 78%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="studio" className="bg-plaster px-6 py-[16vh] md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-14 flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] text-clay">
          <span className="h-px w-10 bg-clay/50" /> {STATS.eyebrow}
        </p>
        <div className="grid gap-y-14 border-t border-ink/12 pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.items.map((s) => (
            <div key={s.label} data-stat className="flex flex-col">
              <span className="font-demeure text-[clamp(3rem,7vw,5.5rem)] font-light leading-none">
                <span data-stat-value={s.value}>0</span>
                <span className="text-clay">{s.suffix}</span>
              </span>
              <span className="mt-4 max-w-[12rem] text-[11px] uppercase tracking-[0.3em] text-stone">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Close — a finished room parallaxes behind the invitation ─────── */
export function Close() {
  const ref = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = ref.current!;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // parallax: the (over-tall) image drifts up + eases out its zoom as
      // the section scrolls through — a slow, cinematic settle
      if (!reduced) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -12, scale: 1.18 },
          {
            yPercent: 12, scale: 1.06, ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
      const t = gsap.utils.toArray<HTMLElement>("[data-close-title] [data-line]");
      gsap.from(t, {
        yPercent: 120, duration: 1, stagger: 0.1, ease: "power4.out",
        scrollTrigger: { trigger: section, start: "top 68%" },
      });
      gsap.from("[data-close-fade]", {
        opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 62%" },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative flex h-screen items-center justify-center overflow-hidden bg-espresso text-plaster">
      {/* parallax still — over-tall so it can drift without exposing an edge */}
      <div ref={imgRef} className="absolute inset-x-0 -top-[15%] h-[130%] will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={CLOSE.img} alt="" aria-hidden className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/55 to-espresso/70" />
      <div className="relative z-10 px-6 text-center">
        <p data-close-fade className="mb-8 flex items-center justify-center gap-4 text-[11px] uppercase tracking-[0.45em] text-clay-soft">
          <span className="h-px w-10 bg-clay/50" /> {CLOSE.eyebrow} <span className="h-px w-10 bg-clay/50" />
        </p>
        <h2 data-close-title className="font-demeure text-[clamp(2.6rem,8vw,6.5rem)] font-light leading-[1.02]">
          {CLOSE.title.map((l, i) => (
            <span key={i} className="block overflow-hidden">
              <span data-line className="inline-block">{l}</span>
            </span>
          ))}
        </h2>
        <p data-close-fade className="mx-auto mt-7 max-w-md text-sm font-light leading-relaxed text-plaster/70">
          {CLOSE.copy}
        </p>
        <a
          data-close-fade
          href={`mailto:${CLOSE.contact}`}
          className="mt-10 inline-flex items-center gap-3 border border-plaster/25 px-9 py-4 text-[11px] uppercase tracking-[0.35em] text-plaster transition-colors hover:border-clay hover:bg-clay hover:text-espresso"
        >
          {CLOSE.cta}
          <span aria-hidden>→</span>
        </a>
      </div>
    </section>
  );
}

/* ── Footer ──────────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="bg-plaster px-6 py-16 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 border-t border-ink/12 pt-10 md:flex-row">
        <a href="#top" className="font-demeure text-lg font-light tracking-[0.4em]">{BRAND.mark}</a>
        <p className="text-[11px] uppercase tracking-[0.3em] text-stone">{BRAND.email} · {BRAND.city}</p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-stone/70">{BRAND.footerNote}</p>
      </div>
    </footer>
  );
}
