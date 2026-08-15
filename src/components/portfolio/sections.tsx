import { useState } from "react";
import {
  ArrowUpRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Medal,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  achievements,
  experience,
  featured,
  profile,
  projects,
  skillGroups,
  stats,
} from "@/lib/portfolio-data";
import resumeAsset from "@/assets/Kirthi_S_Resume.pdf.asset.json";
import { HexMark, Section, SectionHeading, StatusPill, Tag } from "./primitives";

export function Hero() {
  return (
    <section id="top" className="mx-auto w-full max-w-6xl px-6 pt-20 pb-16 sm:pt-28">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[0.66rem] tracking-[0.14em] text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        {profile.badge}
      </span>

      <div className="mt-8 flex items-center gap-3">
        <HexMark className="h-9 w-9" />
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{profile.name}</h1>
      </div>
      <p className="mt-3 text-lg font-medium text-primary sm:text-xl">{profile.role}</p>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
        {profile.valueProp}
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-3">
        <Button asChild size="lg">
          <a href={resumeAsset.url} download="Kirthi_S_Resume.pdf" target="_blank" rel="noreferrer">
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href="#contact">Contact Me</a>
        </Button>
        <Button asChild size="icon" variant="outline" aria-label="GitHub profile">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github className="h-4 w-4" />
          </a>
        </Button>
        <Button asChild size="icon" variant="outline" aria-label="LinkedIn profile">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </section>
  );
}

function FeaturedCard() {
  const columns = [
    { label: "PROBLEM", body: featured.problem },
    { label: "APPROACH", body: featured.approach },
    { label: "RESULT", body: featured.result },
  ];

  return (
    <article className="card-surface card-lift mt-10 p-7 sm:p-9">
      <p className="eyebrow">Featured case study</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight">
        {featured.title}
        <span className="font-normal text-muted-foreground"> — {featured.subtitle}</span>
      </h3>

      <div className="mt-7 grid gap-7 border-t border-border pt-7 md:grid-cols-3">
        {columns.map((c) => (
          <div key={c.label}>
            <p className="font-mono text-[0.66rem] tracking-[0.16em] text-primary">{c.label}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-border pt-6">
        {featured.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
        {featured.statuses.map((s) => (
          <StatusPill key={s} status={s} />
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{featured.statusNote}</p>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects"
        subhead="Seven end-to-end systems, chosen for depth over quantity."
      />
      <FeaturedCard />

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="card-surface card-lift flex flex-col p-6">
            <h3 className="text-base font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

            {p.bullets.length > 0 ? (
              <ul className="mt-4 space-y-2 border-l border-border pl-4">
                {p.bullets.map((b) => (
                  <li key={b} className="text-xs leading-relaxed text-muted-foreground">
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-auto pt-6">
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {p.statuses.map((s) => (
                  <StatusPill key={s} status={s} />
                ))}
              </div>
              {p.repo ? (
                <a
                  href={p.repo.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 font-mono text-[0.68rem] text-primary hover:underline"
                >
                  {p.repo.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="Toolkit" title="Skills" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.label} className="card-surface p-6">
            <p className="text-sm font-semibold tracking-tight">{g.label}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((i) => (
                <Tag key={i}>{i}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="Background" title="About" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <p className="text-base leading-relaxed text-muted-foreground">
          Final-year B.Tech student in Artificial Intelligence and Data Science at Ramco Institute of
          Technology (Anna University), graduating 2027. Builds across the full ML lifecycle — RAG
          and LLM verification systems, computer vision pipelines, and data engineering — with a
          focus on being honest about what&apos;s tested versus what&apos;s documented.
        </p>
        <div className="card-surface p-6">
          <div className="flex items-start gap-3">
            <GraduationCap className="mt-0.5 h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-semibold tracking-tight">B.Tech, AI &amp; Data Science</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Ramco Institute of Technology, Rajapalayam
              </p>
              <p className="mt-2 font-mono text-[0.68rem] tracking-tight text-muted-foreground">
                2023–2027 · CGPA 8.14/10
              </p>
            </div>
          </div>
        </div>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-card px-6 py-6">
            <dt className="text-2xl font-semibold tracking-tight">{s.value}</dt>
            <dd className="mt-1 font-mono text-[0.66rem] tracking-[0.1em] text-muted-foreground uppercase">
              {s.label}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="Career" title="Experience" />
      <ol className="mt-10 border-l border-border">
        {experience.map((e) => (
          <li key={e.role + e.org} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-primary" />
            <p className="font-mono text-[0.66rem] tracking-[0.14em] text-muted-foreground uppercase">
              {e.period}
            </p>
            <h3 className="mt-2 text-base font-semibold tracking-tight">
              {e.role} <span className="font-normal text-muted-foreground">— {e.org}</span>
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {e.detail}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

const achievementIcons = [Medal, Users, ShieldCheck, Trophy] as const;

export function Achievements() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-6">
      <div className="border-t border-border pt-8">
        <p className="eyebrow">Beyond the code</p>
        <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => {
            const Icon = achievementIcons[i % achievementIcons.length] ?? Medal;
            return (
              <li key={a.label} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold tracking-tight">{a.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{a.sub}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  const [sending, setSending] = useState(false);

  return (
    <Section id="contact" className="pb-24">
      <SectionHeading eyebrow="Get in touch" title="Contact" subhead={profile.availability} />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="card-surface p-7">
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-primary" />
              <a href={`mailto:${profile.email}`} className="hover:underline">
                {profile.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Github className="h-4 w-4 text-primary" />
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:underline">
                {profile.githubLabel}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Linkedin className="h-4 w-4 text-primary" />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                {profile.linkedinLabel}
              </a>
            </li>
          </ul>
        </div>

        <form
          className="card-surface grid gap-4 p-7"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setSending(true);
            const subject = encodeURIComponent(`Portfolio enquiry — ${data.get("name")}`);
            const body = encodeURIComponent(
              `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`,
            );
            window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
            toast.success("Opening your email client…");
            setSending(false);
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" required autoComplete="name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" rows={4} required />
          </div>
          <Button type="submit" disabled={sending}>
            Send message
          </Button>
        </form>
      </div>
    </Section>
  );
}
