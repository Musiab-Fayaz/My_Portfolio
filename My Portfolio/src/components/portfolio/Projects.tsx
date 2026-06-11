import { Section } from "./Section";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      subtitle="A snapshot of things I'm building while exploring data and engineering."
    >
      <div className="flex justify-center">
        <article className="relative glass rounded-2xl overflow-hidden max-w-2xl w-full transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
          <div className="relative aspect-[21/9] bg-gradient-to-br from-cyan-400/20 via-blue-500/15 to-indigo-600/20 overflow-hidden">
            <div aria-hidden className="absolute inset-0 grid-bg opacity-50" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="font-display text-5xl font-semibold text-white/90 drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
                  Coming Soon
                </div>
                <div className="mt-3 flex justify-center">
                  <span className="inline-flex h-2 w-2 rounded-full bg-primary animate-ping opacity-75" />
                </div>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
          <div className="p-8 text-center">
            <h3 className="font-display text-xl font-semibold">Projects Coming Soon</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-lg mx-auto">
              I am currently working on projects in Artificial Intelligence, Machine Learning,
              Data Engineering, Data Analytics, and Software Development. New projects, technical
              case studies, and practical implementations will be added as they are completed.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {["Python", "Machine Learning", "Data Engineering", "AI"].map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-mono text-foreground/80"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}
