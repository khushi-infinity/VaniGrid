"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mic, Square } from "lucide-react";
import { demoState } from "@/lib/store";
import { LANGUAGES } from "@/lib/copy";
import { Wave } from "./LanguageBubbles";

type Phase = "idle" | "listening" | "processing" | "speaking";

const PHASE_LABEL: Record<Phase, string> = {
  idle: "READY",
  listening: "LISTENING",
  processing: "THINKING",
  speaking: "SPEAKING",
};

/**
 * The clickable demonstration. Scripted on purpose: nothing leaves the device
 * and no AI service is called. The mic button drives a listening → thinking →
 * speaking cycle while the real 3D watch display follows along.
 */
export default function ConversationDemo() {
  const [langId, setLangId] = useState(LANGUAGES[0].id);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);

  const lang = LANGUAGES.find((l) => l.id === langId) ?? LANGUAGES[0];

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const stop = useCallback(() => {
    clearTimers();
    setRunning(false);
    setPhase("idle");
    setStep(0);
    demoState.screen = null;
  }, [clearTimers]);

  const start = useCallback(() => {
    clearTimers();
    demoState.screen = "listening";
    setRunning(true);
    setPhase("listening");
    setStep(0);

    const at: number[] = [];
    const schedule = (fn: () => void, delay: number) =>
      timers.current.push(
        window.setTimeout(() => {
          fn();
        }, delay),
      );

    let t = 0;
    t += 300;
    schedule(() => setStep(1), t);
    t += 1900;
    schedule(() => {
      setPhase("processing");
      demoState.screen = "processing";
    }, t);
    t += 1000;
    schedule(() => {
      setStep(2);
      setPhase("speaking");
      demoState.screen = "speaking";
    }, t);
    t += 3200;
    schedule(() => {
      setPhase("idle");
      setRunning(false);
      demoState.screen = null;
    }, t);

    void at;
  }, [clearTimers]);

  useEffect(() => {
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      demoState.screen = null;
    };
  }, []);

  const choose = (id: string) => {
    clearTimers();
    setLangId(id);
    setRunning(false);
    setStep(0);
    setPhase("idle");
    demoState.screen = null;
  };

  const visible = running ? step : 0;

  return (
    <div className="pointer-events-auto w-full border border-[var(--rule)] bg-[var(--panel)]">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--rule)] px-3 py-2.5 sm:px-4">
        <span className="mono-label">Live demo</span>
        <span className="flex items-center gap-2">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              phase === "idle" ? "bg-[var(--fg)] opacity-30" : "pulse-dot bg-[var(--fg)]"
            }`}
          />
          <span className="mono-label !text-[var(--fg-2)]">
            {PHASE_LABEL[phase]}
          </span>
        </span>
      </div>

      {/* language rail */}
      <div
        className="flex gap-1 overflow-x-auto border-b border-[var(--rule)] px-3 py-2 sm:px-4"
        role="group"
        aria-label="Choose a language for the demonstration"
      >
        {LANGUAGES.map((l) => {
          const active = l.id === langId;
          return (
            <button
              key={l.id}
              type="button"
              onClick={() => choose(l.id)}
              aria-pressed={active}
              lang={l.id}
              className={`shrink-0 border px-2.5 py-1.5 text-[11px] leading-none transition-colors duration-300 ${
                active
                  ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--inv)]"
                  : "border-transparent text-[var(--fg-3)] hover:text-[var(--fg)]"
              }`}
            >
              {l.native}
            </button>
          );
        })}
      </div>

      <div
        className="flex min-h-[186px] flex-col justify-center gap-4 px-4 py-5"
        aria-live="polite"
      >
        {visible === 0 ? (
          <div>
            <p className="text-[13.5px] leading-[1.6] text-[var(--fg-2)]">
              Press the microphone and ask a question in{" "}
              <span lang={lang.id} className="text-[var(--fg)]">
                {lang.native}
              </span>
              .
            </p>
            <p className="mono-label mt-3">
              Scripted simulation · no microphone access
            </p>
          </div>
        ) : (
          <AnimatePresence initial={false} mode="popLayout">
            {visible >= 1 && (
              <motion.div
                key="person"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
                className="grid grid-cols-[52px_1fr] gap-3"
              >
                <span className="mono-label pt-[5px]">You</span>
                <div>
                  <p lang={lang.id} className="text-[16px] leading-[1.5] text-[var(--fg)]">
                    {lang.person}
                  </p>
                  {lang.personEn && (
                    <p className="mt-1 text-[12px] leading-[1.5] text-[var(--fg-3)]">
                      {lang.personEn}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
            {visible >= 2 && (
              <motion.div
                key="vani"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
                className="grid grid-cols-[52px_1fr] gap-3"
              >
                <span className="mono-label pt-[5px]">Vani</span>
                <div>
                  <p lang={lang.id} className="text-[16px] leading-[1.5] text-[var(--fg)]">
                    {lang.companion}
                  </p>
                  {lang.companionEn && (
                    <p className="mt-1 text-[12px] leading-[1.5] text-[var(--fg-3)]">
                      {lang.companionEn}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[var(--rule)] px-3 py-2.5 sm:px-4">
        <span className="hidden items-center gap-2 sm:flex">
          <Wave bars={7} active={phase === "listening" || phase === "speaking"} className="h-4 text-[var(--fg-3)]" />
          <span className="mono-label">On-device · Private</span>
        </span>

        <button
          type="button"
          onClick={running ? stop : start}
          aria-label={running ? "Stop the demonstration" : "Start the demonstration"}
          className="group ml-auto flex items-center gap-2.5 border border-[var(--rule)] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--fg)] transition-colors duration-300 hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--inv)]"
        >
          {running ? <Square size={12} strokeWidth={2} /> : <Mic size={13} strokeWidth={1.8} />}
          {running ? "Stop" : "Speak"}
        </button>
      </div>
    </div>
  );
}
