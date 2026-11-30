"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import WatchStage from "@/components/watch/WatchStage";
import SceneCopy from "@/components/overlay/SceneCopy";
import MapBackdrop from "@/components/overlay/MapBackdrop";
import HumanScenes from "@/components/overlay/HumanScenes";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import { setProgress, subscribeScroll } from "@/lib/store";

const StaticPage = dynamic(() => import("@/components/site/StaticPage"), {
  ssr: false,
});

type Mode = "boot" | "film" | "static";

/** Opacity of the black wash at each frame. Everything else follows from it. */
const TONE: [number, number][] = [
  [0.0, 0],
  [0.124, 0],
  [0.154, 1],
  [0.257, 1],
  [0.277, 0],
  [0.352, 0],
  [0.372, 1],
  [0.428, 1],
  [0.448, 0],
  [0.545, 0],
  [0.565, 1],
  [0.665, 1],
  [0.685, 0],
  [0.762, 0],
  [0.782, 1],
  [0.872, 1],
  [0.892, 0],
  [1.0, 0],
];

export default function Experience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("boot");
  const [languageStep, setLanguageStep] = useState(0);

  /* Pick the cinematic film or the accessible static document. */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let webgl = false;
    try {
      const probe = document.createElement("canvas");
      webgl = Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
    } catch {
      webgl = false;
    }
    setMode(reduce || !webgl ? "static" : "film");
  }, []);

  /* Progress → which of the six languages the voice act is speaking. */
  useEffect(() => {
    return subscribeScroll((p) => {
      const next = Math.min(
        5,
        Math.max(0, Math.floor((p - 0.166) / 0.0152)),
      );
      setLanguageStep((prev) => (prev === next ? prev : next));
    });
  }, []);

  /* Lenis + ScrollTrigger + the master choreography. */
  useEffect(() => {
    if (mode !== "film") return;

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const q = (sel: string) =>
        gsap.utils.toArray<HTMLElement>(sel, rootRef.current);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
        },
      });

      // one timeline unit === one percent of the film
      tl.to({}, { duration: 100 }, 0);

      /**
       * Fade a set of copy blocks in and out. If a block is flagged
       * `data-stagger-children`, its children are revealed one by one instead
       * of the block itself — used for the memory ledger and reminder rows.
       */
      const fade = (sel: string, inP: number, outP: number, stagger = 0.3) => {
        const els = q(sel);
        els.forEach((el) => {
          const isStagger = el.hasAttribute("data-stagger-children");
          const targets = isStagger
            ? (Array.from(el.children) as HTMLElement[])
            : [el];
          if (!targets.length) return;
          // a staggered block still needs its own wrapper revealed, otherwise
          // its children can never show
          if (isStagger)
            tl.fromTo(
              el,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.01 },
              inP,
            );
          // positions are already timeline units (0–100 = 0–100% of the film)
          tl.fromTo(
            targets,
            { autoAlpha: 0, y: 26 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 2.2,
              ease: "power2.out",
              stagger,
            },
            inP,
          );
          // an out cue at or beyond 100 means "stays to the end of the film"
          if (outP <= 100)
            tl.to(
              targets,
              { autoAlpha: 0, y: -20, duration: 1.5, ease: "power2.in" },
              outP,
            );
        });
      };

      /* ——— the ink: paper ↔ black across the whole film ——— */
      const darkLayer = q("[data-tone-layer]")[0];
      const paperScrim = q('[data-scrim="paper"]')[0];
      const darkScrim = q('[data-scrim="dark"]')[0];

      for (let i = 0; i < TONE.length - 1; i++) {
        const [p1] = TONE[i];
        const [p2, v2] = TONE[i + 1];
        const dur = Math.max(0.01, (p2 - p1) * 100);
        if (darkLayer)
          tl.to(darkLayer, { opacity: v2, duration: dur }, p1 * 100);
        if (paperScrim)
          tl.to(paperScrim, { opacity: 1 - v2, duration: dur }, p1 * 100);
        if (darkScrim)
          tl.to(darkScrim, { opacity: v2, duration: dur }, p1 * 100);
      }

      /* ——— 01 · reveal ——— */
      // The eyebrow is already on screen at progress 0, then dissolves as the
      // camera finishes its pull-back; the headline arrives on the scroll.
      const heroEyebrow = q('[data-hero="eyebrow"]')[0];
      if (heroEyebrow) {
        gsap.set(heroEyebrow, { autoAlpha: 1, y: 0 });
        tl.to(heroEyebrow, { autoAlpha: 0, y: -18, duration: 1.6 }, 8.4);
      }

      // The headline, promise and CTAs are present on the first paint — the
      // first viewport has to read as a product launch, not an empty stage.
      // The dolly and the waking display supply the motion instead.
      const heroSteps: [string, number][] = [
        ["title", 11.8],
        ["sub", 12.1],
        ["cta", 12.1],
        ["hint", 13.0],
      ];
      heroSteps.forEach(([key, outP]) => {
        const el = q(`[data-hero="${key}"]`)[0];
        if (!el) return;
        gsap.set(el, { autoAlpha: 1, y: 0 });
        tl.to(el, { autoAlpha: 0, y: -24, duration: 1.8, ease: "power2.in" }, outP);
      });

      /* ——— the acts ——— */
      fade('[aria-labelledby="voice-title"] [data-copy]', 15.4, 25.8, 0.35);
      fade('[aria-labelledby="people-title"] [data-copy]', 28.2, 35.2, 0.35);
      fade('[aria-labelledby="handoff-title"] [data-copy]', 37.2, 43, 0.3);
      fade('[aria-labelledby="memory-title"] [data-copy]', 44.8, 54.8, 0.28);
      fade('[aria-labelledby="nav-title"] [data-copy]', 56.6, 66.2, 0.32);
      fade('[aria-labelledby="reminders-title"] [data-copy]', 68.5, 76.6, 0.26);
      fade('[aria-labelledby="language-title"] [data-copy]', 78.2, 87.4, 0.3);
      fade('[aria-labelledby="closer-title"] [data-copy]', 89.5, 110, 0.3);

      /* ——— 03 · the contact sheet ——— */
      const inset = q("[data-inset]")[0];
      if (inset) {
        tl.to(inset, { autoAlpha: 1, duration: 2.4, ease: "power2.out" }, 28.2);
        tl.to(inset, { autoAlpha: 0, duration: 1.4, ease: "power2.in" }, 35);
        const items = q("[data-inset-item]");
        if (items.length) {
          tl.fromTo(
            items,
            { autoAlpha: 0, y: 30 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 2.2,
              stagger: 0.45,
              ease: "power2.out",
            },
            28.6,
          );
        }
      }

      /* ——— 04 · the hand-off ——— */
      const wrist = q('[data-photo="wrist"]')[0];
      const portrait = q('[data-photo="portrait"]')[0];

      if (wrist) {
        gsap.set(wrist, { scale: 1.24, transformOrigin: "50% 50%" });
        tl.to(
          wrist,
          { autoAlpha: 1, scale: 1.06, duration: 7.6, ease: "power2.out" },
          35.2,
        );
        tl.to(wrist, { autoAlpha: 0, duration: 2.2, ease: "power2.inOut" }, 42.6);
      }

      if (portrait) {
        gsap.set(portrait, { scale: 1.12, transformOrigin: "50% 50%" });
        tl.to(
          portrait,
          { autoAlpha: 1, scale: 1.0, duration: 6, ease: "power2.out" },
          38.6,
        );
        tl.to(portrait, { autoAlpha: 0, duration: 2.2, ease: "power2.inOut" }, 42.8);
      }

      /* ——— 06 · the cartographic field ——— */
      const map = q("[data-map]")[0];
      if (map) {
        tl.to(map, { autoAlpha: 1, duration: 3.2, ease: "power2.out" }, 57.4);
        tl.to(map, { autoAlpha: 0, duration: 3, ease: "power2.inOut" }, 66);

        const route = map.querySelector("[data-route]");
        if (route) {
          tl.fromTo(
            route,
            { strokeDashoffset: 1000 },
            { strokeDashoffset: 0, duration: 8, ease: "none" },
            58.6,
          );
        }
        const start = map.querySelector("[data-route-start]");
        if (start) tl.to(start, { opacity: 1, duration: 1.6 }, 58.2);
        const dot = map.querySelector("[data-route-dot]");
        if (dot) tl.to(dot, { opacity: 1, duration: 1.6 }, 64.4);
      }

      /* ——— 09 · the closing portrait ——— */
      const finalPhoto = q('[data-photo="final"]')[0];
      if (finalPhoto) {
        gsap.set(finalPhoto, { scale: 1.05, transformOrigin: "50% 50%" });
        tl.to(
          finalPhoto,
          { opacity: 0.4, scale: 1.0, duration: 4.5, ease: "power2.out" },
          89.2,
        );
      }

    }, rootRef);

    /* anchor + progress navigation through Lenis */
    const onClick = (event: MouseEvent) => {
      const el = (event.target as HTMLElement | null)?.closest?.(
        "[data-goto],[data-progress]",
      ) as HTMLElement | null;
      if (!el) return;
      event.preventDefault();

      const progress = el.getAttribute("data-progress");
      if (progress) {
        const p = Number(progress);
        const track = trackRef.current;
        if (!Number.isFinite(p) || !track) return;
        const max = Math.max(1, track.offsetHeight - window.innerHeight);
        lenis.scrollTo(Math.max(0, Math.min(1, p)) * max, { duration: 1.9 });
        return;
      }

      const target = el.getAttribute("data-goto");
      if (!target) return;
      if (target === "#top") lenis.scrollTo(0, { duration: 1.9 });
      else lenis.scrollTo(target, { duration: 1.9 });
    };
    window.addEventListener("click", onClick);

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 700);

    return () => {
      window.clearTimeout(refresh);
      window.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      lenis.destroy();
    };
  }, [mode]);

  if (mode === "static") {
    return <StaticPage />;
  }

  if (mode === "boot") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f7f7]">
        <span className="mono-label">VaniGrid</span>
      </div>
    );
  }

  return (
    <div ref={rootRef} id="top" className="relative bg-paper">
      <Nav />

      {/* the stage: paper underneath, black wash on top, both scroll-driven */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-paper" />
      <div
        aria-hidden="true"
        data-tone-layer
        className="pointer-events-none fixed inset-0 z-0 bg-black opacity-0"
      />

      {/* the closing portrait: a ghosted wash behind the watch, never a panel
          competing with the headline */}
      <div
        aria-hidden="true"
        data-photo="final"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-0"
      >
        <Image
          src="/media/final-smile.jpg"
          alt=""
          fill
          sizes="100vw"
          className="media-grade object-cover object-[center_32%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f7f7f7] via-[#f7f7f7]/75 to-[#f7f7f7]/35" />
      </div>

      <MapBackdrop />

      <div className="pointer-events-none fixed inset-0 z-[1]">
        <WatchStage />
      </div>

      <HumanScenes />

      {/* two scrims, cross-faded with the ink so copy stays legible in both */}
      <div
        aria-hidden="true"
        data-scrim="paper"
        className="scrim-paper pointer-events-none fixed inset-x-0 bottom-0 z-[3] h-[52vh] md:h-[44vh]"
      />
      <div
        aria-hidden="true"
        data-scrim="dark"
        className="scrim-stage pointer-events-none fixed inset-x-0 bottom-0 z-[3] h-[52vh] opacity-0 md:h-[44vh]"
      />

      <SceneCopy languageStep={languageStep} />

      {/* the scrollable track that drives the film */}
      <div
        ref={trackRef}
        aria-hidden="true"
        className="relative z-0 h-[720vh] w-full md:h-[820vh]"
      />

      <Footer />
    </div>
  );
}
