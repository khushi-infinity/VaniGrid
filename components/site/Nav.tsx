"use client";

import { useEffect, useState } from "react";
import { sceneIndexAt, subscribeScroll, toneAt } from "@/lib/store";
import { SCENE_NAMES } from "@/lib/copy";

const LINKS: { label: string; progress: number }[] = [
  { label: "Experience", progress: 0.16 },
  { label: "How it works", progress: 0.45 },
];

export default function Nav() {
  const [scene, setScene] = useState(0);
  const [tone, setTone] = useState<"dark" | "light">("dark");

  useEffect(() => {
    return subscribeScroll((p) => {
      setScene(sceneIndexAt(p));
      setTone(toneAt(p));
    });
  }, []);

  return (
    <header
      data-tone={tone}
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`flex items-center justify-between px-5 py-5 transition-colors duration-500 md:px-[3vw] ${
          tone === "light"
            ? "bg-gradient-to-b from-black/70 via-black/30 to-transparent"
            : "bg-gradient-to-b from-[#f7f7f7] via-[#f7f7f7]/80 to-transparent"
        }`}
      >
        <a
          href="#top"
          data-goto="#top"
          className="pointer-events-auto flex items-center gap-2.5"
          aria-label="VaniGrid — back to the beginning"
        >
          <span className="relative flex h-[13px] w-[13px] items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-[var(--fg)] opacity-60" />
            <span className="h-[3px] w-[3px] rounded-full bg-[var(--fg)]" />
          </span>
          <span className="text-[12px] font-medium uppercase tracking-[0.34em] text-[var(--fg)]">
            VaniGrid
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-5 md:gap-8">
          {LINKS.map((l) => (
            <button
              key={l.label}
              type="button"
              data-progress={l.progress}
              className="pointer-events-auto hidden text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--fg-3)] transition-colors duration-300 hover:text-[var(--fg)] sm:block"
            >
              {l.label}
            </button>
          ))}

          <span className="mono-label hidden items-center gap-2 lg:flex">
            <span className="text-[var(--fg)]">
              {String(scene + 1).padStart(2, "0")}
            </span>
            <span className="opacity-40">/ {String(SCENE_NAMES.length).padStart(2, "0")}</span>
            <span className="ml-2 hidden opacity-60 xl:inline">
              {SCENE_NAMES[scene]}
            </span>
          </span>

          <button
            type="button"
            data-goto="#early-access"
            className="pointer-events-auto border border-[var(--rule)] px-4 py-2 text-[9.5px] font-medium uppercase tracking-[0.22em] text-[var(--fg)] transition-colors duration-300 hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--inv)]"
          >
            Join early access
          </button>
        </nav>
      </div>
      <div className="mx-5 h-px bg-[var(--rule)] opacity-50 md:mx-[3vw]" />
    </header>
  );
}
