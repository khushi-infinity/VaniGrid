export default function Footer() {
  return (
    <footer
      id="early-access"
      data-tone="light"
      className="relative z-30 scroll-mt-0 border-t border-[var(--rule)] bg-black px-6 pb-10 pt-20 md:px-[5vw] md:pt-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative flex h-4 w-4 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-[var(--fg)] opacity-60" />
                <span className="h-[3px] w-[3px] rounded-full bg-[var(--fg)]" />
              </span>
              <span className="text-[13px] font-medium uppercase tracking-[0.34em] text-[var(--fg)]">
                VaniGrid
              </span>
            </div>
            <p className="mt-6 max-w-[30ch] text-[13px] leading-[1.7] text-[var(--fg-2)]">
              An everyday AI companion, built with and for the people who have
              already done the hard part of living.
            </p>
            <a
              href="mailto:hello@vanigrid.com"
              className="mt-8 inline-block border-b border-[var(--rule)] pb-1 text-[10px] uppercase tracking-[0.24em] text-[var(--fg)] transition-colors hover:border-[var(--fg)]"
            >
              Join early access
            </a>
          </div>

          {[
            {
              title: "Product",
              links: ["The watch", "Voice", "Memory", "Wayfinding", "Reminders"],
            },
            { title: "Company", links: ["About", "Careers", "Press"] },
            { title: "Legal", links: ["Privacy", "Terms", "Accessibility"] },
          ].map((col) => (
            <div key={col.title}>
              <p className="mono-label mb-5">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <span className="cursor-default text-[13px] text-[var(--fg-2)] transition-colors hover:text-[var(--fg)]">
                      {l}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-[var(--rule)] pt-6 md:mt-24 md:flex-row md:items-center md:justify-between">
          <p className="mono-label">© 2026 VaniGrid Labs · Bengaluru, India</p>
          <p className="mono-label">
            A companion, not a medical device · Voice demo is simulated
          </p>
        </div>
      </div>
    </footer>
  );
}
