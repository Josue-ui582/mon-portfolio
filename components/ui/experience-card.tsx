"use client";

import { Briefcase, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/language-provider";
import type { Experience } from "@/lib/content";

interface ExperienceCardProps {
  experience: Experience;
  index: number;
  isLast: boolean;
}

export function ExperienceCard({ experience, index, isLast }: ExperienceCardProps) {
  const { t, l } = useLanguage();
  const { role, company, contract, period, current, summary, highlights, stack } = experience;

  return (
    <Reveal delay={index * 0.08} className="relative pl-12 pb-10">
      {!isLast && <div className="absolute left-[17px] top-10 bottom-0 w-px bg-border" />}
      <div className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full border bg-background">
        <Briefcase className="h-4 w-4 text-primary" />
      </div>

      <div className="rounded-xl border bg-card p-6 transition-colors hover:border-primary/40">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold">{l(role)}</h3>
            <p className="font-medium text-primary">
              {company}
              {contract && <span className="font-normal text-muted-foreground"> · {l(contract)}</span>}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {current && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {t.experience.current}
              </span>
            )}
            <span className="text-sm text-muted-foreground">{l(period)}</span>
          </div>
        </div>

        <p className="text-muted-foreground mb-4">{l(summary)}</p>

        <ul className="space-y-2 mb-5">
          {highlights.map((item, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
              <span>{l(item)}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <span key={tech} className="rounded-md border px-2 py-0.5 text-xs text-muted-foreground">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
