"use client";

import { REMINDERS } from "@/lib/copy";

/**
 * Reminder ledger. The pulsing dot is the vibration cue — the only motion this
 * act needs; the rows themselves are revealed by the master scroll timeline.
 */
export default function Reminders() {
  return (
    <ul className="mt-6 w-full max-w-[440px] border-t border-[var(--rule)]">
      {REMINDERS.map((r) => (
        <li
          key={r.text}
          className="flex items-baseline justify-between gap-4 border-b border-[var(--rule)] py-3"
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
              <span className="vibe-ring absolute inset-0 rounded-full border border-[var(--fg-3)]" />
              <span className="h-[5px] w-[5px] rounded-full bg-[var(--fg-3)]" />
            </span>
            <span className="mono-label w-[78px] shrink-0">{r.kind}</span>
            <span className="truncate text-[13px] text-[var(--fg)]">{r.text}</span>
          </span>
          <span className="mono-label shrink-0">{r.meta}</span>
        </li>
      ))}
    </ul>
  );
}
