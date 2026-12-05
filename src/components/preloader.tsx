"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRAND } from "@/config";

/**
 * The overture. A warm-dark curtain with the studio wordmark and a soft
 * rule drawing open, then it lifts to reveal the empty room. Ceremony
 * before the space — the pause before a door opens onto a finished home.
 */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = rootRef.current!;
    if (reduced) {
      setGone(true);
      return;
    }
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        window.__lenis?.start();
        setGone(true);
      },
    });
    tl.to({}, { duration: 0.2 })
      .fromTo("[data-pl-mark]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" })
      .fromTo("[data-pl-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, "-=0.75")
      .fromTo("[data-pl-sub]", { opacity: 0 }, { opacity: 1, duration: 0.8 }, "-=1")
      .to("[data-pl-inner]", { opacity: 0, y: -20, duration: 0.55, ease: "power2.in" }, "+=0.35")
      .to(root, { yPercent: -100, duration: 0.95, ease: "power4.inOut" }, "-=0.1");

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso">
      <div data-pl-inner className="flex flex-col items-center px-8 text-center">
        <p data-pl-mark className="font-demeure text-3xl font-light tracking-[0.55em] text-plaster md:text-4xl">
          {BRAND.mark}
        </p>
        <span data-pl-rule className="mt-6 block h-px w-44 origin-left bg-clay/60" />
        <p data-pl-sub className="mt-6 text-[10px] uppercase tracking-[0.45em] text-stone">
          {BRAND.discipline} · {BRAND.city}
        </p>
      </div>
    </div>
  );
}
