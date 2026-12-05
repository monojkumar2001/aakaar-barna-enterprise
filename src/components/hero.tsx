"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { HERO } from "@/config";
import { unlockVideo } from "@/lib/unlock-video";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * The composition. A tall pinned scene scrubs the film frame-perfectly —
 * an empty shell gains light, then structure, then furniture, then the
 * warm life of an evening. An all-intra encode + a lerp ticker (gated on
 * readyState) keeps the seek silky. Serif beats mask through at fixed
 * points of the build, and a HUD label steps across the four movements
 * of the room: STRUCTURE → SURFACES → FURNITURE → LIFE.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const stageRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current!;
    const video = videoRef.current!;

    let duration = 0;
    let target = 0;
    let current = 0;
    // the film never auto-plays — it rests on its first frame (the empty
    // shell) and only advances as you scroll, seeking frame by frame.

    const onMeta = () => {
      duration = video.duration || 0;
    };
    const onCanPlay = () => {
      setReady(true);
    };
    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("canplay", onCanPlay);
    if (video.readyState >= 1) onMeta();
    if (video.readyState >= 3) setReady(true);

    let stageIdx = -1;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        if (duration) target = self.progress * (duration - 0.06);
        // step the HUD stage label across the four movements
        const i = Math.min(HERO.stages.length - 1, Math.floor(self.progress * HERO.stages.length));
        if (i !== stageIdx && stageRef.current) {
          stageIdx = i;
          stageRef.current.textContent = HERO.stages[i];
          gsap.fromTo(stageRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
        }
        if (barRef.current) barRef.current.style.transform = `scaleY(${self.progress})`;
      },
    });

    // seeking while the file still downloads aborts the fetch every frame
    const tick = () => {
      if (!duration || video.readyState < 2) return;
      current += (target - current) * 0.14;
      if (Math.abs(video.currentTime - current) > 0.005) video.currentTime = current;
    };
    gsap.ticker.add(tick);
    // mobile browsers won't decode a video that has never played
    const releaseVideo = unlockVideo(video);

    const ctx = gsap.context(() => {
      // opening headline — char reveal with blur
      const split = new SplitText(titleRef.current, { type: "chars, words" });
      const intro = gsap.timeline({ delay: 0.35 });
      intro
        .fromTo(
          split.chars,
          { opacity: 0, yPercent: 60, filter: "blur(10px)" },
          { opacity: 1, yPercent: 0, filter: "blur(0px)", stagger: 0.03, duration: 1.1, ease: "power3.out" }
        )
        .fromTo("[data-hero-underline]", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, "-=0.7")
        .fromTo("[data-hero-fade]", { opacity: 0, y: 22 }, { opacity: 1, y: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" }, "-=0.8");

      // scrub choreography — head out, beats mask through, reveal in
      const scrub = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: true },
      });
      scrub.to("[data-hero-head]", { opacity: 0, y: -40, duration: 0.06 }, 0.05);
      scrub.to("[data-cue]", { opacity: 0, duration: 0.04 }, 0.04);

      HERO.beats.forEach((b, i) => {
        const lines = gsap.utils.toArray<HTMLElement>(`[data-beat="${i}"] [data-line]`);
        scrub
          .fromTo(lines, { yPercent: 120 }, { yPercent: 0, stagger: 0.02, duration: 0.05 }, b.at[0])
          .to(lines, { yPercent: -120, stagger: 0.02, duration: 0.05 }, b.at[1]);
      });

      const reveal = gsap.utils.toArray<HTMLElement>("[data-reveal] [data-line]");
      scrub.fromTo(reveal, { yPercent: 120 }, { yPercent: 0, stagger: 0.03, duration: 0.06 }, 0.86);
      scrub.fromTo("[data-reveal-sub]", { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.92);
      scrub.to("[data-hud]", { opacity: 0, duration: 0.04 }, 0.95);
    }, section);

    return () => {
      gsap.ticker.remove(tick);
      releaseVideo();
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("canplay", onCanPlay);
      trigger.kill();
      ctx.revert();
    };
  }, []);

  const titleNodes = HERO.title.map((line, i) => {
    const parts = line.split(new RegExp(`(${HERO.italic})`, "i"));
    return (
      <span key={i} className="block">
        {parts.map((p, j) =>
          p.toLowerCase() === HERO.italic.toLowerCase() ? (
            <span key={j} className="italic text-clay-soft">{p}</span>
          ) : (
            <span key={j}>{p}</span>
          )
        )}
      </span>
    );
  });

  return (
    <section ref={sectionRef} id="top" className="relative h-[440vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-espresso">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/img/poster.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        <video
          ref={videoRef}
          src="/assets/video/room.mp4"
          muted
          playsInline
          preload="auto"
          aria-label="An empty luxury apartment being composed into a fully furnished home — light, structure, furniture and evening"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />
        {/* scrim — light-touch: darken the top (nav) and bottom (cue) edges
            only, and let the room stay bright through the middle. The radial
            pool + text-shadows carry legibility for the centre type. */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-espresso/60 via-transparent to-espresso/65" />

        {/* opening */}
        <div data-hero-head className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[min(90vw,860px)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(20,17,13,0.8),rgba(20,17,13,0.42)_45%,transparent_72%)]"
          />
          <div data-hero-fade className="relative mb-7 flex items-center gap-5">
            <span className="h-px w-12 bg-clay/60" />
            <p className="whitespace-nowrap text-[11px] uppercase tracking-[0.55em] text-clay-soft">
              {HERO.eyebrow}
            </p>
            <span className="h-px w-12 bg-clay/60" />
          </div>
          <h1 ref={titleRef} className="font-demeure text-[clamp(2.6rem,7vw,6rem)] font-light leading-[1.02] text-plaster [text-shadow:0_2px_40px_rgba(20,17,13,0.85)]">
            {titleNodes}
          </h1>
          <span data-hero-underline className="mt-6 block h-px w-40 origin-center scale-x-0 bg-clay/70" />
          <p data-hero-fade className="mt-7 max-w-md text-sm font-light leading-relaxed text-plaster/85 [text-shadow:0_1px_18px_rgba(20,17,13,0.9)]">
            {HERO.sub}
          </p>
        </div>

        {/* the beats mask through as the room fills */}
        {HERO.beats.map((b, i) => (
          <div key={i} data-beat={i} className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
            <h2 className="font-demeure text-[clamp(1.8rem,4.6vw,3.6rem)] font-light leading-[1.12] text-plaster">
              {b.lines.map((l, j) => (
                <span key={j} className="block overflow-hidden">
                  <span data-line className="inline-block [text-shadow:0_2px_30px_rgba(20,17,13,0.9)]">
                    {l}
                  </span>
                </span>
              ))}
            </h2>
          </div>
        ))}

        {/* the reveal */}
        <div data-reveal className="pointer-events-none absolute inset-x-0 bottom-[12%] z-10 text-center">
          <span className="block overflow-hidden">
            <span data-line className="inline-block font-demeure text-[clamp(2.2rem,7.5vw,6.2rem)] font-light [text-shadow:0_2px_40px_rgba(20,17,13,0.9)] text-plaster">
              {HERO.reveal}
            </span>
          </span>
          <p data-reveal-sub className="mt-4 text-[11px] uppercase tracking-[0.45em] text-clay-soft opacity-0">
            {HERO.revealSub}
          </p>
        </div>

        {/* HUD: stage label + progress hairline */}
        <div data-hud className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex [text-shadow:0_1px_16px_rgba(20,17,13,0.9)]">
          <span className="text-[9px] uppercase tracking-[0.4em] text-plaster/60">Now composing</span>
          <span ref={stageRef} className="font-demeure text-3xl font-light tracking-[0.15em] text-plaster">
            {HERO.stages[0]}
          </span>
          <div className="mt-2 h-32 w-px bg-plaster/25">
            <span ref={barRef} className="block h-full w-full origin-top scale-y-0 bg-clay" />
          </div>
        </div>

        {/* scroll cue */}
        <div data-cue data-hero-fade className="absolute bottom-9 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 [text-shadow:0_1px_16px_rgba(20,17,13,0.9)]">
          <span className="text-[10px] uppercase tracking-[0.5em] text-plaster/70">{HERO.cue}</span>
          <span className="relative h-12 w-px overflow-hidden bg-plaster/15">
            <span className="absolute inset-x-0 top-0 h-4 animate-[cue_1.8s_ease-in-out_infinite] bg-clay" />
          </span>
        </div>
      </div>
    </section>
  );
}
