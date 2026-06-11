import { Section } from "./Section";

const groups = [
  {
    title: "Programming",
    icon: "code",
    items: ["Python", "Java", "C Programming", "JavaScript"],
  },
  {
    title: "Data Science",
    icon: "chart",
    items: ["Machine Learning", "Data Analysis", "Statistics", "Data Visualization"],
  },
  {
    title: "Data Engineering",
    icon: "db",
    items: ["SQL", "Database Management", "Data Engineering", "ETL Concepts"],
  },
  {
    title: "Web Development",
    icon: "web",
    items: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
  {
    title: "Tools",
    icon: "tool",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
  },
];

const Icon = ({ name }: { name: string }) => {
  const props = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8 };
  switch (name) {
    case "code":
      return <svg {...props}><path d="M8 6l-6 6 6 6M16 6l6 6-6 6" /></svg>;
    case "chart":
      return <svg {...props}><path d="M3 3v18h18M7 14l4-4 3 3 5-7" /></svg>;
    case "db":
      return <svg {...props}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v6c0 1.7 4 3 9 3s9-1.3 9-3V5M3 11v6c0 1.7 4 3 9 3s9-1.3 9-3v-6"/></svg>;
    case "web":
      return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/></svg>;
    default:
      return <svg {...props}><path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.6-2.6 2.5-2.5z"/></svg>;
  }
};

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I build with"
      subtitle="A growing toolkit spanning programming, data, and engineering."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((g) => (
          <article
            key={g.title}
            className="group relative glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
          >
            <div
              aria-hidden
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: "radial-gradient(400px circle at var(--x,50%) var(--y,0%), oklch(0.78 0.16 195 / 0.08), transparent 40%)" }}
            />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                  <Icon name={g.icon} />
                </span>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-foreground/85"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
