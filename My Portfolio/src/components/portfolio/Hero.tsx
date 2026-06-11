import profile from "@/assets/musiab-profile.asset.json";

export function Hero() {
  return (
    <section id="top" className="relative min-h-dvh pt-32 pb-20 overflow-hidden">
      <div aria-hidden className="absolute inset-0 grid-bg pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="animate-fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-muted-foreground">Available for internships</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight">
              <span className="block text-foreground">Musiab</span>
              <span className="block text-gradient">Fayaz</span>
            </h1>

            <p className="mt-6 font-mono text-sm sm:text-base text-primary">
              BE Data Science · Aspiring Data Engineer · AI &amp; ML Enthusiast
            </p>

            <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
              Transforming data into intelligent solutions through machine learning,
              analytics, and engineering.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="/resume.pdf"
                download
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
                </svg>
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl glass-strong px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-white/10"
              >
                Contact Me
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <dl className="mt-14 grid grid-cols-3 gap-6 max-w-md">
              {[
                { k: "4+", v: "Projects" },
                { k: "10+", v: "Technologies" },
                { k: "BE", v: "Data Science" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-3xl font-semibold text-gradient">{s.k}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative animate-fade-up [animation-delay:200ms]">
            <div className="relative mx-auto aspect-[4/5] max-w-md">
              <div
                aria-hidden
                className="absolute -inset-8 rounded-[2rem] bg-gradient-primary opacity-30 blur-3xl animate-pulse-glow"
              />
              <div className="relative h-full w-full rounded-[2rem] overflow-hidden glass-strong shadow-elegant animate-float">
                <img
                  src={profile.url}
                  alt="Portrait of Musiab Fayaz"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 glass-strong rounded-xl p-4">
                  <div className="font-mono text-xs text-muted-foreground">~/musiab</div>
                  <div className="mt-1 font-mono text-sm">
                    <span className="text-primary">$</span> building with data
                    <span className="ml-1 inline-block h-3.5 w-1.5 align-middle bg-primary animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
