"use client";

import { ArrowRight } from "lucide-react";
import ConversationDemo from "./ConversationDemo";
import LanguageBubbles from "./LanguageBubbles";
import Reminders from "./Reminders";
import { MEMORY } from "@/lib/copy";

const HIDDEN = { opacity: 0, visibility: "hidden" as const };

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow mb-4 md:mb-5">{children}</p>;
}

/**
 * All nine acts' type. Each section declares its own ink so the film can cross
 * from paper into black; the master timeline only fades the blocks in and out.
 *
 *  01 reveal      paper   — the product, alone
 *  02 voice       ink     — the voice interface and six languages
 *  03 people      paper   — the contact sheet of real users
 *  04 hand-off    ink     — the watch becomes a physical object
 *  05 memory      paper   — it remembers the little things
 *  06 wayfinding  ink     — never feel lost
 *  07 reminders   paper   — too important to forget
 *  08 language    ink     — your language, your companion
 *  09 closer      paper   — technology should bring us closer
 */
export default function SceneCopy({ languageStep }: { languageStep: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-10">
      {/* —————————————————————— 01 · THE REVEAL —————————————————————— */}
      <section aria-labelledby="hero-title" data-tone="dark" className="absolute inset-0">
        <div className="absolute inset-x-5 top-[11vh] md:inset-x-auto md:left-[6vw] md:top-[12vh]">
          <div data-copy data-hero="eyebrow" className="copy-block" style={HIDDEN}>
            <p className="eyebrow">Introducing VaniGrid · An AI companion for every decade</p>
          </div>
        </div>

        <div className="absolute inset-x-5 bottom-[7vh] md:inset-x-auto md:bottom-auto md:left-[6vw] md:top-[26vh] md:w-[min(44vw,560px)]">
          <div data-copy data-hero="title" className="copy-block" style={HIDDEN}>
            <h1
              id="hero-title"
              className="display text-[clamp(2.3rem,4.5vw,4.6rem)]"
            >
              A little more independence.
              <br />
              A lot more connection.
            </h1>
          </div>

          <div data-copy data-hero="sub" className="copy-block mt-6" style={HIDDEN}>
            <p className="body-copy max-w-[40ch]">
              An intelligent companion on your wrist that listens, remembers and
              helps you through everyday life.
            </p>
          </div>

          <div data-copy data-hero="cta" className="copy-block mt-8 flex flex-wrap gap-3" style={HIDDEN}>
            <button type="button" data-progress="0.155" className="cta cta-solid">
              Discover the experience
              <ArrowRight size={13} strokeWidth={1.8} />
            </button>
            <button type="button" data-progress="0.2" className="cta">
              See it in action
            </button>
          </div>
        </div>

        <div className="absolute bottom-[3.5vh] right-5 md:right-[5vw]">
          <div data-copy data-hero="hint" className="copy-block flex items-center gap-3" style={HIDDEN}>
            <span className="mono-label">Scroll</span>
            <span className="block h-px w-10 bg-[var(--fg)] opacity-25" />
          </div>
        </div>
      </section>

      {/* —————————————————————— 02 · VOICE —————————————————————— */}
      <section aria-labelledby="voice-title" data-tone="light" className="absolute inset-0">
        <div className="absolute inset-x-5 bottom-[4vh] md:inset-x-auto md:bottom-auto md:left-[6vw] md:top-[19vh] md:w-[min(45vw,560px)]">
          <div data-copy className="copy-block" style={HIDDEN}>
            <Eyebrow>01 — Voice</Eyebrow>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <h2 id="voice-title" className="display text-[clamp(2.1rem,4.3vw,3.9rem)]">
              Why type when you can simply talk?
            </h2>
          </div>
          <div data-copy className="copy-block hidden md:block" style={HIDDEN}>
            <p className="body-copy mt-4 max-w-[40ch]">
              Speak the way you always have — in your own language, at your own
              pace. Vani understands meaning, not keywords.
            </p>
          </div>
          <div data-copy className="copy-block hidden md:block" style={HIDDEN}>
            <LanguageBubbles step={languageStep} />
          </div>

          {/* mobile keeps one exchange, compact */}
          <div data-copy className="copy-block mt-4 md:hidden" style={HIDDEN}>
            <LanguageBubbles step={languageStep} />
          </div>
        </div>
      </section>

      {/* —————————————————————— 03 · PEOPLE —————————————————————— */}
      <section aria-labelledby="people-title" data-tone="dark" className="absolute inset-0">
        <div className="absolute inset-x-5 bottom-[6vh] md:inset-x-auto md:bottom-[9vh] md:left-[6vw] md:w-[min(38vw,480px)]">
          <div data-copy className="copy-block" style={HIDDEN}>
            <Eyebrow>02 — Everyday</Eyebrow>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <h2 id="people-title" className="display text-[clamp(2rem,4.1vw,3.7rem)]">
              A companion for the life you already live.
            </h2>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <p className="body-copy mt-5 max-w-[38ch]">
              In the kitchen before sunrise. On the morning walk. At the tea
              table with an old friend. Vani stays with the day — never in its
              way.
            </p>
          </div>
          <div data-copy className="copy-block mt-6 hidden md:block" style={HIDDEN}>
            <p className="mono-label">
              Designed with older adults · Tested in Indian homes
            </p>
          </div>
        </div>
      </section>

      {/* —————————————————————— 04 · THE HAND-OFF —————————————————————— */}
      <section aria-labelledby="handoff-title" data-tone="light" className="absolute inset-0">
        <div className="absolute inset-x-5 bottom-[8vh] md:inset-x-auto md:bottom-[9vh] md:left-[6vw] md:w-[min(34vw,430px)]">
          <div data-copy className="copy-block" style={HIDDEN}>
            <Eyebrow>03 — The hand-off</Eyebrow>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <h2 id="handoff-title" className="display text-[clamp(1.9rem,3.6vw,3.2rem)]">
              The same watch. Now it&rsquo;s hers.
            </h2>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <p className="body-copy mt-4 max-w-[32ch]">
              One object, from studio light to a real wrist — the same
              proportions, the same case, the same quiet screen.
            </p>
          </div>
        </div>
      </section>

      {/* —————————————————————— 05 · MEMORY —————————————————————— */}
      <section aria-labelledby="memory-title" data-tone="dark" className="absolute inset-0">
        <div className="absolute inset-x-5 bottom-[5vh] md:inset-x-auto md:bottom-auto md:left-[6vw] md:top-[15vh] md:w-[min(43vw,530px)]">
          <div data-copy className="copy-block" style={HIDDEN}>
            <Eyebrow>04 — Memory</Eyebrow>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <h2 id="memory-title" className="display text-[clamp(2rem,4vw,3.7rem)]">
              It remembers the little things.
            </h2>
          </div>

          <div data-copy className="copy-block mt-5" style={HIDDEN}>
            <div className="border-l border-[var(--rule)] pl-4">
              <p className="mono-label">Yesterday</p>
              <p className="mt-1 text-[14px] leading-[1.55] text-[var(--fg-2)]">
                &ldquo;I need to call my daughter tomorrow.&rdquo;
              </p>
              <p className="mono-label mt-3.5">Today</p>
              <p className="mt-1 text-[14px] leading-[1.55] text-[var(--fg)]">
                &ldquo;You asked me to remind you to call Priya. Would you like
                to call her now?&rdquo;
              </p>
            </div>
          </div>

          <ul
            data-copy
            data-stagger-children
            className="copy-block mt-6 hidden max-w-[440px] border-t border-[var(--rule)] md:block"
            style={HIDDEN}
          >
            {MEMORY.map((m) => (
              <li
                key={m.label}
                className="flex items-baseline justify-between gap-4 border-b border-[var(--rule)] py-2"
              >
                <span className="mono-label w-[92px] shrink-0">{m.label}</span>
                <span className="flex-1 truncate text-[12.5px] text-[var(--fg)]">
                  {m.value}
                </span>
                <span className="mono-label shrink-0">{m.meta}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* —————————————————————— 06 · WAYFINDING —————————————————————— */}
      <section aria-labelledby="nav-title" data-tone="light" className="absolute inset-0">
        <div className="absolute inset-x-5 bottom-[6vh] md:inset-x-auto md:bottom-[13vh] md:left-[6vw] md:w-[min(40vw,480px)]">
          <div data-copy className="copy-block" style={HIDDEN}>
            <Eyebrow>05 — Wayfinding</Eyebrow>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <h2 id="nav-title" className="display text-[clamp(2.1rem,4.3vw,3.9rem)]">
              Never feel lost.
            </h2>
          </div>

          <div data-copy className="copy-block mt-5" style={HIDDEN}>
            <div className="border-l border-[var(--rule)] pl-4">
              <p lang="hi" className="text-[16px] leading-[1.6] text-[var(--fg)]">
                मुझे घर जाने का रास्ता बताओ।
              </p>
              <p className="mt-1 text-[12px] leading-[1.5] text-[var(--fg-3)]">
                Show me the way home.
              </p>
              <p className="mt-4 text-[14px] leading-[1.6] text-[var(--fg-2)]">
                &ldquo;Continue straight for 100 metres. Your home is on the
                left.&rdquo;
              </p>
              <p className="mono-label mt-2">Vani · spoken route guidance</p>
            </div>
          </div>

          <div data-copy className="copy-block hidden md:block" style={HIDDEN}>
            <p className="body-copy mt-5 max-w-[34ch]">
              Directions that arrive a moment before you need them — never a map
              to decode.
            </p>
            <p className="mono-label mt-4 opacity-70">
              Simulated demonstration · not live GPS
            </p>
          </div>
        </div>
      </section>

      {/* —————————————————————— 07 · REMINDERS —————————————————————— */}
      <section aria-labelledby="reminders-title" data-tone="dark" className="absolute inset-0">
        <div className="absolute inset-x-5 bottom-[5vh] md:inset-x-auto md:bottom-auto md:left-[6vw] md:top-[17vh] md:w-[min(43vw,520px)]">
          <div data-copy className="copy-block" style={HIDDEN}>
            <Eyebrow>06 — Reminders</Eyebrow>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <h2 id="reminders-title" className="display text-[clamp(2rem,4vw,3.7rem)]">
              Some things are too important to forget.
            </h2>
          </div>

          <div data-copy className="copy-block mt-5" style={HIDDEN}>
            <p className="text-[14px] leading-[1.55] text-[var(--fg-2)]">
              &ldquo;Remind me to take my glasses before I leave.&rdquo;
            </p>
            <p className="mt-2 text-[14px] leading-[1.55] text-[var(--fg)]">
              &ldquo;Of course. I&rsquo;ll remind you.&rdquo;
            </p>
          </div>

          <div data-copy data-stagger-children className="copy-block" style={HIDDEN}>
            <Reminders />
          </div>
        </div>
      </section>

      {/* —————————————————————— 08 · LANGUAGE —————————————————————— */}
      <section aria-labelledby="language-title" data-tone="light" className="absolute inset-0">
        <div className="absolute inset-x-4 bottom-[3vh] md:inset-x-auto md:bottom-auto md:left-[6vw] md:top-[11vh] md:w-[min(46vw,540px)]">
          <div data-copy className="copy-block" style={HIDDEN}>
            <Eyebrow>07 — Language</Eyebrow>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <h2 id="language-title" className="display text-[clamp(2rem,4vw,3.6rem)]">
              Your language. Your companion.
            </h2>
          </div>
          <div data-copy className="copy-block hidden md:block" style={HIDDEN}>
            <p className="body-copy mt-4 max-w-[38ch]">
              Kannada, Hindi, Tamil, Telugu, Malayalam, English. The same
              companion understands each one — and replies in it.
            </p>
          </div>

          <div
            data-copy
            className="pointer-events-auto copy-block mt-4 max-h-[58vh] overflow-y-auto md:mt-6 md:max-h-none"
            data-lenis-prevent
            style={HIDDEN}
          >
            <ConversationDemo />
          </div>
        </div>
      </section>

      {/* —————————————————————— 09 · CLOSER —————————————————————— */}
      <section aria-labelledby="closer-title" data-tone="dark" className="absolute inset-0">
        <div className="absolute inset-x-5 bottom-[5vh] text-center md:inset-x-auto md:bottom-[7vh] md:left-[6vw] md:w-[46vw] md:text-left">
          <div data-copy className="copy-block" style={HIDDEN}>
            <p className="mb-4 text-[13px] leading-[1.6] text-[var(--fg-2)] md:text-[14px]">
              <span lang="en">&ldquo;Will you remind me to call my granddaughter tomorrow?&rdquo;</span>
              <span className="mt-1 block text-[var(--fg)]">
                &ldquo;Of course. I&rsquo;ll be here.&rdquo;
              </span>
            </p>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <h2
              id="closer-title"
              className="display max-w-[18ch] text-[clamp(2.1rem,4.4vw,3.8rem)] md:mx-0"
            >
              Technology should bring us closer.
            </h2>
          </div>
          <div data-copy className="copy-block" style={HIDDEN}>
            <p className="mx-auto mt-4 max-w-[46ch] text-[13.5px] leading-[1.65] text-[var(--fg-2)] md:mx-0">
              A little more confidence. A little more independence. A companion
              that is always within reach.
            </p>
          </div>
          <div data-copy className="copy-block mt-6" style={HIDDEN}>
            <button type="button" data-goto="#early-access" className="cta cta-solid">
              Join early access
              <ArrowRight size={13} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
