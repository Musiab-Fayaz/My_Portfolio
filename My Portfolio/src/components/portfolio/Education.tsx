import { Section } from "./Section";

const achievements = [
  { t: "Academic Excellence", d: "Current CGPA: 9.3/10" },
  { t: "Program", d: "BE Data Science Student" },
  { t: "Core Performance", d: "Strong academic performance in core technical subjects" },
  { t: "Active Learning", d: "Active learner in AI, Machine Learning, Data Engineering, and Software Development" },
];

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education & Credentials"
      title="Learning, certifications and milestones"
    >
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6">
        {/* Education timeline */}
        <div className="glass rounded-2xl p-8">
          <h3 className="font-display text-xl font-semibold mb-6">Education</h3>
          <ol className="relative border-l border-white/10 pl-6 space-y-8">
            <li className="relative">
              <span className="absolute -left-[33px] top-1 grid h-5 w-5 place-items-center rounded-full bg-gradient-primary shadow-glow">
                <span className="h-2 w-2 rounded-full bg-background" />
              </span>
              <div className="text-xs font-mono text-primary">Present</div>
              <div className="mt-1 font-display text-lg font-semibold">
                Bachelor of Engineering — Data Science
              </div>
              <div className="text-sm text-muted-foreground">
                New Horizon College of Engineering, Bengaluru · 2024 – 2028 (Expected)
              </div>
              <div className="mt-3 space-y-1.5 text-sm text-foreground/85">
                <p>Current Semester: 4th Semester</p>
                <p>CGPA: 9.3/10</p>
                <p>
                  Focus Areas: Artificial Intelligence, Machine Learning, Data Engineering,
                  Data Analytics, Database Management Systems, Statistics, and Software Development.
                </p>
                <p>
                  Passionate about solving real-world problems using data-driven solutions and modern technologies.
                </p>
              </div>
            </li>
            <li className="relative">
              <span className="absolute -left-[33px] top-1 grid h-5 w-5 place-items-center rounded-full bg-white/10">
                <span className="h-2 w-2 rounded-full bg-muted-foreground" />
              </span>
              <div className="text-xs font-mono text-muted-foreground">Earlier</div>
              <div className="mt-1 font-display text-lg font-semibold">
                Higher Secondary Education (Science)
              </div>
              <div className="text-sm text-muted-foreground">Hanfia Model Higher Secondary School</div>
              <p className="mt-3 text-sm text-foreground/85">
                Completed higher secondary education with a strong academic foundation in mathematics,
                science, analytical thinking, and problem-solving.
              </p>
            </li>
          </ol>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="font-display text-xl font-semibold mb-4 px-2">Certifications</h3>
          <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[200px]">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground mb-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="9" r="6" /><path d="M9 14l-2 7 5-3 5 3-2-7" />
              </svg>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Certifications will be added here as they are earned. Stay tuned for updates on
              professional credentials in AI, ML, Data Engineering, and Software Development.
            </p>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="mt-10">
        <h3 className="font-display text-xl font-semibold mb-4 px-2">Achievements</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((a) => (
            <div key={a.t} className="glass rounded-2xl p-5">
              <div className="font-mono text-[11px] uppercase tracking-widest text-primary">{a.t}</div>
              <div className="mt-2 text-sm text-foreground/85">{a.d}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
