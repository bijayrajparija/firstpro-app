interface HeroProps {
  badge?: string;
  greeting?: string;
  highlight?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

const HIGHLIGHTS = [
  { label: "Framework", value: "Next.js 16" },
  { label: "Styling", value: "Tailwind CSS v4" },
  { label: "Language", value: "TypeScript" },
] as const;

export default function Hero({
  badge = "Ready to ship",
  greeting = "Hello, Roshan.",
  highlight = "Build something remarkable.",
  description = "A crisp, modern foundation for your application—crafted for clarity, speed, and effortless customization as your ideas grow.",
  primaryCtaLabel = "Get Started",
  primaryCtaHref = "#get-started",
  secondaryCtaLabel = "Learn More",
  secondaryCtaHref = "#learn-more",
}: HeroProps) {
  return (
    <section
      aria-label="Hero"
      className="relative isolate flex min-h-[calc(100svh-1px)] items-center overflow-hidden bg-background px-6 py-20 font-sans text-foreground sm:px-10 lg:px-16"
    >
      {/* Ambient background gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-36 left-1/2 h-[30rem] w-[54rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/20 via-sky-400/15 to-emerald-400/20 blur-3xl dark:from-indigo-500/25 dark:via-sky-500/15 dark:to-emerald-400/15" />
        <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl dark:bg-sky-500/10" />
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column: copy & actions */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.04] px-3.5 py-1.5 text-xs font-medium tracking-wide text-foreground/80 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{badge}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            <span className="block">{greeting}</span>
            <span className="mt-1 block bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-sky-400 dark:to-emerald-400">
              {highlight}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/70 sm:text-lg">
            {description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={primaryCtaHref}
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <span>{primaryCtaLabel}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                  clipRule="evenodd"
                />
              </svg>
            </a>

            <a
              href={secondaryCtaHref}
              className="inline-flex items-center justify-center rounded-full border border-foreground/15 bg-background/60 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-foreground/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              {secondaryCtaLabel}
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-foreground/10 pt-8">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-medium text-foreground/55">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right column: glassmorphic visual card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl border border-foreground/10 bg-foreground/[0.03] p-2 shadow-2xl shadow-indigo-500/5 backdrop-blur-md">
            <div className="rounded-2xl border border-foreground/10 bg-background/80 p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-foreground/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-foreground/50">
                  components/Hero.tsx
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-foreground/10 bg-foreground/[0.03] p-4">
                  <p className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                    greeting
                  </p>
                  <p className="mt-1 text-lg font-semibold text-foreground">
                    {greeting}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-foreground/10 bg-foreground/[0.03] p-4">
                    <p className="text-xs text-foreground/55">Responsive</p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      Mobile to 4K
                    </p>
                  </div>
                  <div className="rounded-xl border border-foreground/10 bg-foreground/[0.03] p-4">
                    <p className="text-xs text-foreground/55">Theme</p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      Light &amp; Dark
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-indigo-500/10 via-sky-500/10 to-emerald-500/10 px-4 py-3 text-xs text-foreground/75">
                  <span>Zero client JS overhead</span>
                  <span className="font-mono font-medium text-emerald-600 dark:text-emerald-400">
                    Server Component
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
