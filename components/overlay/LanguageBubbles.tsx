"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LANGUAGES } from "@/lib/copy";
import type { LanguageEntry } from "@/lib/copy";

export function Wave({
  bars = 16,
  active = true,
  className = "",
}: {
  bars?: number;
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-6 items-center gap-[3px] ${className}`}
    >
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={`block w-[2px] rounded-full bg-current ${active ? "wave-bar" : "opacity-30"}`}
          style={{
            height: `${8 + ((i * 7) % 15)}px`,
            animationDelay: `${(i % 7) * 0.11}s`,
            animationDuration: `${0.95 + ((i * 3) % 5) * 0.09}s`,
          }}
        />
      ))}
    </span>
  );
}

/**
 * The voice act's conversation. Scrolling walks through six languages, one
 * exchange each, with the language chip and waveform carrying the continuity:
 * same companion, different tongue.
 */
export default function LanguageBubbles({ step }: { step: number }) {
  const index = Math.max(0, Math.min(LANGUAGES.length - 1, step));
  const lang: LanguageEntry = LANGUAGES[index];

  return (
    <div className="mt-7 w-full">
      <div className="flex items-center justify-between gap-3" data-stagger>
        <span className="flex items-center gap-2" data-stagger-child>
          <span className="block h-1 w-1 rounded-full bg-[var(--fg)] pulse-dot" />
          <span className="mono-label !text-[var(--fg-2)]">
            {lang.native} · {lang.label}
          </span>
        </span>
        <span className="mono-label" data-stagger-child>
          {String(index + 1).padStart(2, "0")} / 06
        </span>
      </div>

      <div className="mt-3 flex gap-1.5" aria-hidden="true">
        {LANGUAGES.map((l, i) => (
          <span
            key={l.id}
            className={`h-px flex-1 transition-colors duration-500 ${
              i <= index ? "bg-[var(--fg)] opacity-80" : "bg-[var(--fg)] opacity-20"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={lang.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
          className="mt-5"
        >
          <div className="bubble max-w-[30rem] px-4 py-3.5">
            <div className="flex items-center justify-between gap-3">
              <span className="mono-label">You</span>
              <Wave bars={9} active={false} className="h-3 scale-75" />
            </div>
            <p lang={lang.id} className="mt-2 text-[17px] leading-[1.5] text-[var(--fg)]">
              {lang.person}
            </p>
            {lang.personEn && (
              <p className="mt-1.5 text-[12px] leading-[1.5] text-[var(--fg-3)]">
                {lang.personEn}
              </p>
            )}
          </div>

          <div className="bubble ml-6 mt-2 max-w-[32rem] px-4 py-3.5">
            <div className="flex items-center justify-between gap-3">
              <span className="mono-label">Vani · speaking</span>
              <Wave bars={13} />
            </div>
            <p lang={lang.id} className="mt-2 text-[16px] leading-[1.55] text-[var(--fg)]">
              {lang.companion}
            </p>
            {lang.companionEn && (
              <p className="mt-1.5 text-[12px] leading-[1.5] text-[var(--fg-3)]">
                {lang.companionEn}
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
