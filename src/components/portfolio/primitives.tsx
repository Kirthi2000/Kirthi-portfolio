import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Status } from "@/lib/portfolio-data";

export function HexMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("h-7 w-7 text-primary", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <path d="M16 2.5l11.7 6.75v13.5L16 29.5 4.3 22.75V9.25L16 2.5z" />
      <path d="M16 10l6 3.5v7l-6 3.5-6-3.5v-7L16 10z" opacity="0.5" />
      <circle cx="16" cy="16" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-border bg-muted px-2 py-1 font-mono text-[0.68rem] tracking-tight text-muted-foreground">
      {children}
    </span>
  );
}

const statusStyles: Record<Status, string> = {
  VERIFIED: "border-verified/25 bg-verified-soft text-verified",
  DOCUMENTED: "border-documented/25 bg-documented-soft text-documented",
  "PUBLIC REPO": "border-repo/20 bg-repo-soft text-repo",
};

export function StatusPill({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        "rounded-md border px-2 py-1 font-mono text-[0.66rem] font-medium tracking-[0.1em]",
        statusStyles[status],
      )}
    >
      {status}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subhead,
}: {
  eyebrow: string;
  title: string;
  subhead?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {subhead ? <p className="mt-3 text-base text-muted-foreground">{subhead}</p> : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-6xl px-6 py-20 sm:py-24", className)}>
      {children}
    </section>
  );
}
