import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A builder at the intersection of data & engineering">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass rounded-2xl p-8 leading-relaxed text-foreground/90">
          <p className="text-lg">
            I am <span className="text-primary font-medium">Musiab Fayaz</span>, a Bachelor of
            Engineering student specializing in Data Science at New Horizon College of Engineering.
            With a CGPA of 9.3, I am passionate about Artificial Intelligence, Machine Learning,
            Data Engineering, Data Analytics, and Software Development.
          </p>
          <p className="mt-4 text-muted-foreground">
            I enjoy learning new technologies and applying data-driven approaches to solve real-world challenges.
          </p>
        </div>
        <ul className="grid gap-4">
          {[
            { t: "Focus", v: "AI · ML · Data Engineering" },
            { t: "Currently", v: "Studying BE Data Science" },
            { t: "Open To", v: "Internships & Collaborations" },
          ].map((i) => (
            <li key={i.t} className="glass rounded-2xl p-5">
              <div className="font-mono text-[11px] uppercase tracking-widest text-primary">
                {i.t}
              </div>
              <div className="mt-1 text-foreground">{i.v}</div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
