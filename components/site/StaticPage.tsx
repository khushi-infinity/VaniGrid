import Image from "next/image";
import Footer from "./Footer";
import { LANGUAGES, MEMORY, REMINDERS } from "@/lib/copy";

const PEOPLE: { src: string; alt: string; label: string; ratio: string }[] = [
  {
    src: "/media/couple-tea.jpg",
    alt: "An elderly Indian couple sharing tea at home, the watch on his wrist",
    label: "Raghav & Lakshmi · Mysuru",
    ratio: "aspect-[16/10]",
  },
  {
    src: "/media/grandfather-walk.jpg",
    alt: "An elderly Indian man walking his neighbourhood, checking the watch on his wrist",
    label: "Shivanna · Hubballi",
    ratio: "aspect-[16/10]",
  },
  {
    src: "/media/woman-speaking.jpg",
    alt: "An elderly Indian woman speaking quietly to the watch on her wrist",
    label: "Meera · Bengaluru",
    ratio: "aspect-[16/10]",
  },
];

/**
 * Reduced-motion / no-WebGL edition. The same nine acts told as a quiet,
 * semantic document — real headings, real scripts, still photographs.
 */
export default function StaticPage() {
  return (
    <main id="top" className="bg-paper" data-tone="dark">
      <header className="flex items-center justify-between px-6 py-6 md:px-[5vw]">
        <span className="flex items-center gap-3">
          <span className="relative flex h-[13px] w-[13px] items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-[var(--fg)] opacity-60" />
            <span className="h-[3px] w-[3px] rounded-full bg-[var(--fg)]" />
          </span>
          <span className="text-[12px] font-medium uppercase tracking-[0.34em] text-[var(--fg)]">
            VaniGrid
          </span>
        </span>
        <a
          href="#early-access"
          className="border border-[var(--rule)] px-4 py-2 text-[9.5px] uppercase tracking-[0.22em] text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--inv)]"
        >
          Join early access
        </a>
      </header>

      {/* 01 — reveal */}
      <section className="px-6 pb-20 pt-10 md:px-[5vw] md:pt-16">
        <p className="eyebrow">Introducing VaniGrid · An AI companion for every decade</p>
        <div className="mt-10 grid items-center gap-12 md:grid-cols-2">
          <div>
            <h1 className="display text-[clamp(2.4rem,6vw,4.8rem)]">
              A little more independence. A lot more connection.
            </h1>
            <p className="body-copy mt-6 max-w-[42ch]">
              An intelligent companion on your wrist that listens, remembers and
              helps you through everyday life.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#voice" className="cta cta-solid">
                Discover the experience
              </a>
              <a href="#language" className="cta">
                See the languages
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[400px]">
            <Image
              src="/media/fallback-watch.jpg"
              alt="VaniGrid smartwatch in dark titanium with a black band"
              width={880}
              height={1184}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* 02 — voice, in black */}
      <section
        id="voice"
        data-tone="light"
        className="bg-black px-6 py-20 md:px-[5vw] md:py-28"
      >
        <p className="eyebrow">01 — Voice</p>
        <h2 className="display mt-5 max-w-[18ch] text-[clamp(2rem,4.6vw,3.8rem)]">
          Why type when you can simply talk?
        </h2>
        <p className="body-copy mt-5 max-w-[52ch]">
          Speak the way you always have — in your own language, at your own pace.
          Vani understands meaning, not keywords.
        </p>

        <ul className="mt-12 grid gap-px border-y border-[var(--rule)] bg-[var(--rule)] md:grid-cols-2">
          {LANGUAGES.map((l) => (
            <li key={l.id} className="bg-black px-5 py-6">
              <p className="mono-label">
                {l.native} · {l.label}
              </p>
              <p lang={l.id} className="mt-3 text-[15px] leading-[1.6] text-[var(--fg-2)]">
                {l.person}
              </p>
              <p lang={l.id} className="mt-2 text-[15px] leading-[1.6] text-[var(--fg)]">
                {l.companion}
              </p>
              {l.personEn && (
                <p className="mt-2 text-[12px] leading-[1.5] text-[var(--fg-3)]">
                  {l.personEn} {l.companionEn}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* 03 — people */}
      <section className="px-6 py-20 md:px-[5vw] md:py-28">
        <p className="eyebrow">02 — Everyday</p>
        <h2 className="display mt-5 max-w-[20ch] text-[clamp(2rem,4.6vw,3.8rem)]">
          A companion for the life you already live.
        </h2>
        <p className="body-copy mt-5 max-w-[52ch]">
          In the kitchen before sunrise. On the morning walk. At the tea table
          with an old friend. Vani stays with the day — never in its way.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PEOPLE.map((p) => (
            <figure key={p.src} className="border border-black/10 bg-white p-2">
              <div className={`relative overflow-hidden ${p.ratio}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="media-grade object-cover"
                />
              </div>
              <figcaption className="mono-label px-1 pt-2">{p.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 04 — the hand-off */}
      <section data-tone="light" className="relative bg-black px-6 py-20 md:px-[5vw] md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative overflow-hidden">
            <Image
              src="/media/wrist-macro.jpg"
              alt="Close-up of an elderly wrist wearing the VaniGrid smartwatch"
              width={1248}
              height={832}
              className="media-grade h-auto w-full"
            />
          </div>
          <div>
            <p className="eyebrow">03 — The hand-off</p>
            <h2 className="display mt-5 max-w-[16ch] text-[clamp(2rem,4.4vw,3.4rem)]">
              The same watch. Now it&rsquo;s hers.
            </h2>
            <p className="body-copy mt-5 max-w-[42ch]">
              One object, from studio light to a real wrist — the same
              proportions, the same case, the same quiet screen.
            </p>
          </div>
        </div>
      </section>

      {/* 05 — memory */}
      <section className="px-6 py-20 md:px-[5vw] md:py-28">
        <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow">04 — Memory</p>
            <h2 className="display mt-5 max-w-[18ch] text-[clamp(2rem,4.6vw,3.8rem)]">
              It remembers the little things.
            </h2>
            <div className="mt-7 border-l border-[var(--rule)] pl-4">
              <p className="mono-label">Yesterday</p>
              <p className="mt-1 text-[15px] leading-[1.6] text-[var(--fg-2)]">
                &ldquo;I need to call my daughter tomorrow.&rdquo;
              </p>
              <p className="mono-label mt-5">Today</p>
              <p className="mt-1 text-[15px] leading-[1.6] text-[var(--fg)]">
                &ldquo;You asked me to remind you to call Priya. Would you like
                to call her now?&rdquo;
              </p>
            </div>
            <ul className="mt-8 max-w-[520px] border-t border-[var(--rule)]">
              {MEMORY.map((m) => (
                <li
                  key={m.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[var(--rule)] py-3"
                >
                  <span className="mono-label w-[92px] shrink-0">{m.label}</span>
                  <span className="flex-1 text-[12.5px] text-[var(--fg)]">{m.value}</span>
                  <span className="mono-label shrink-0">{m.meta}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative self-center overflow-hidden">
            <Image
              src="/media/portrait-home.jpg"
              alt="An elderly Indian woman at home wearing the VaniGrid smartwatch"
              width={1392}
              height={752}
              className="media-grade h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* 06 — wayfinding, in black */}
      <section data-tone="light" className="bg-black px-6 py-20 md:px-[5vw] md:py-28">
        <p className="eyebrow">05 — Wayfinding</p>
        <h2 className="display mt-5 max-w-[16ch] text-[clamp(2.2rem,5vw,4rem)]">
          Never feel lost.
        </h2>
        <div className="mt-8 max-w-[48ch] border-l border-[var(--rule)] pl-4">
          <p lang="hi" className="text-[17px] leading-[1.6] text-[var(--fg)]">
            मुझे घर जाने का रास्ता बताओ।
          </p>
          <p className="mt-1 text-[12px] text-[var(--fg-3)]">Show me the way home.</p>
          <p className="mt-5 text-[15px] leading-[1.6] text-[var(--fg-2)]">
            &ldquo;Continue straight for 100 metres. Your home is on the
            left.&rdquo;
          </p>
          <p className="mono-label mt-2">Vani · spoken route guidance</p>
        </div>
        <p className="mono-label mt-8 opacity-70">Simulated demonstration · not live GPS</p>
      </section>

      {/* 07 — reminders */}
      <section className="px-6 py-20 md:px-[5vw] md:py-28">
        <p className="eyebrow">06 — Reminders</p>
        <h2 className="display mt-5 max-w-[20ch] text-[clamp(2rem,4.6vw,3.8rem)]">
          Some things are too important to forget.
        </h2>
        <div className="mt-7 max-w-[46ch]">
          <p className="text-[15px] leading-[1.6] text-[var(--fg-2)]">
            &ldquo;Remind me to take my glasses before I leave.&rdquo;
          </p>
          <p className="mt-2 text-[15px] leading-[1.6] text-[var(--fg)]">
            &ldquo;Of course. I&rsquo;ll remind you.&rdquo;
          </p>
        </div>
        <ul className="mt-8 max-w-[520px] border-t border-[var(--rule)]">
          {REMINDERS.map((r) => (
            <li
              key={r.text}
              className="flex items-baseline justify-between gap-4 border-b border-[var(--rule)] py-3"
            >
              <span className="mono-label w-[92px] shrink-0">{r.kind}</span>
              <span className="flex-1 text-[13px] text-[var(--fg)]">{r.text}</span>
              <span className="mono-label shrink-0">{r.meta}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 08 — language, in black */}
      <section
        id="language"
        data-tone="light"
        className="bg-black px-6 py-20 md:px-[5vw] md:py-28"
      >
        <p className="eyebrow">07 — Language</p>
        <h2 className="display mt-5 max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)]">
          Your language. Your companion.
        </h2>
        <p className="body-copy mt-5 max-w-[50ch]">
          Kannada, Hindi, Tamil, Telugu, Malayalam, English. The same companion
          understands each one — and replies in it.
        </p>
        <div className="mt-10 flex flex-wrap gap-2">
          {LANGUAGES.map((l) => (
            <span
              key={l.id}
              lang={l.id}
              className="border border-[var(--rule)] px-4 py-2.5 text-[14px] text-[var(--fg)]"
            >
              {l.native}
            </span>
          ))}
        </div>
        <div className="relative mt-10 max-w-[720px] overflow-hidden">
          <Image
            src="/media/woman-speaking.jpg"
            alt="An elderly Indian woman speaking to the watch on her wrist"
            width={1248}
            height={832}
            className="media-grade h-auto w-full"
          />
        </div>
      </section>

      {/* 09 — closer */}
      <section className="px-6 py-20 md:px-[5vw] md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden">
            <Image
              src="/media/final-smile.jpg"
              alt="An elderly Indian woman smiling at home, the VaniGrid watch on her wrist"
              width={880}
              height={1184}
              className="media-grade h-auto w-full"
            />
          </div>
          <div>
            <p className="text-[15px] leading-[1.65] text-[var(--fg-2)]">
              &ldquo;Will you remind me to call my granddaughter tomorrow?&rdquo;
            </p>
            <p className="mt-2 text-[15px] leading-[1.65] text-[var(--fg)]">
              &ldquo;Of course. I&rsquo;ll be here.&rdquo;
            </p>
            <h2 className="display mt-8 max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)]">
              Technology should bring us closer.
            </h2>
            <p className="body-copy mt-5 max-w-[44ch]">
              A little more confidence. A little more independence. A companion
              that is always within reach.
            </p>
            <a href="#early-access" className="cta cta-solid mt-8">
              Join early access
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
