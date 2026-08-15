import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { SiteNav } from "@/components/portfolio/SiteNav";
import {
  About,
  Achievements,
  Contact,
  Experience,
  Hero,
  Projects,
  Skills,
} from "@/components/portfolio/sections";

const title = "Kirthi S — AI/ML & Data Science Engineer";
const description =
  "Portfolio of Kirthi S: RAG/LLM verification systems, computer vision pipelines, and data engineering projects, each labelled verified, documented, or public repo.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.68rem] tracking-tight text-muted-foreground">
            © {new Date().getFullYear()} Kirthi S
          </p>
          <p className="font-mono text-[0.68rem] tracking-tight text-muted-foreground">
            Status pills reflect what is independently verified vs. documented.
          </p>
        </div>
      </footer>
      <Toaster />
    </div>
  );
}
