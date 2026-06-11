import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Musiab Fayaz — Data Science & AI Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Musiab Fayaz — BE Data Science student building intelligent solutions in AI, Machine Learning, Data Engineering and Analytics.",
      },
      { property: "og:title", content: "Musiab Fayaz — Data Science & AI Portfolio" },
      {
        property: "og:description",
        content:
          "BE Data Science · Aspiring Data Engineer · AI & ML Enthusiast. Projects, skills and contact.",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Musiab Fayaz",
          jobTitle: "BE Data Science Student",
          email: "mailto:musaibfayaz001@gmail.com",
          sameAs: [
            "https://github.com/Musiab-Fayaz",
            "https://www.linkedin.com/in/musiab-fayaz",
            "https://instagram.com/musaib_fayaz",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-dvh">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
