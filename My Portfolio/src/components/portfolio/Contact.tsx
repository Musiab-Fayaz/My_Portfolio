import { useState, type FormEvent } from "react";
import { Section } from "./Section";

const socials = [
  {
    label: "Email",
    value: "musaibfayaz001@gmail.com",
    href: "mailto:musaibfayaz001@gmail.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "Musiab-Fayaz",
    href: "https://github.com/Musiab-Fayaz",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.4 3.6 1 .1-.8.4-1.4.8-1.7-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.3 1.2a11.4 11.4 0 016 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 3 .1 3.3.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0012 .5"/></svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "Musiab Fayaz",
    href: "https://www.linkedin.com/in/musiab-fayaz",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 112.5 6a2.5 2.5 0 012.48-2.5zM3 8.98h4V21H3zM10 8.98h3.8v1.64h.06c.53-1 1.83-2.06 3.76-2.06C21.4 8.56 22 11 22 14.1V21h-4v-6.1c0-1.46-.03-3.34-2.04-3.34-2.04 0-2.36 1.6-2.36 3.24V21h-4z"/></svg>
    ),
  },
  {
    label: "Instagram",
    value: "musaib_fayaz",
    href: "https://instagram.com/musaib_fayaz",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
      </svg>
    ),
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Portfolio contact from ${data.get("name")}`);
    const body = encodeURIComponent(
      `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`
    );
    window.location.href = `mailto:musaibfayaz001@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something great"
      subtitle="Open to internships, collaborations and conversations about data, AI and engineering."
    >
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
        <div className="grid gap-3 content-start">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group glass rounded-2xl p-5 flex items-center gap-4 transition-all hover:-translate-y-0.5 hover:border-primary/40"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary text-primary-foreground transition-transform group-hover:scale-110">
                {s.icon}
              </span>
              <div className="min-w-0">
                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </div>
                <div className="truncate text-foreground">{s.value}</div>
              </div>
              <svg className="ml-auto text-muted-foreground group-hover:text-primary transition-colors" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          ))}
        </div>

        <form onSubmit={onSubmit} className="glass-strong rounded-2xl p-6 sm:p-8 grid gap-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="grid gap-1.5 text-sm">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Name</span>
              <input
                required
                name="name"
                className="rounded-lg bg-white/5 border border-white/10 px-3.5 py-2.5 outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/30"
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-1.5 text-sm">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Email</span>
              <input
                required
                type="email"
                name="email"
                className="rounded-lg bg-white/5 border border-white/10 px-3.5 py-2.5 outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/30"
                placeholder="you@email.com"
              />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Message</span>
            <textarea
              required
              name="message"
              rows={6}
              className="rounded-lg bg-white/5 border border-white/10 px-3.5 py-2.5 outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/30 resize-none"
              placeholder="Tell me about your project, role or idea…"
            />
          </label>
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              {sent ? "Opening your mail app…" : "I'll get back within 24–48 hours."}
            </p>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
            >
              Send Message
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </button>
          </div>
        </form>
      </div>
    </Section>
  );
}
