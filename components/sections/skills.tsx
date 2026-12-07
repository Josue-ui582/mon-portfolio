"use client";

import { BrainCircuit, Database, LayoutTemplate, Server, Sparkles, Wrench, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";
import { skillGroups, type SkillIcon } from "@/lib/content";

const icons: Record<SkillIcon, LucideIcon> = {
  ai: BrainCircuit,
  frontend: LayoutTemplate,
  backend: Server,
  database: Database,
  tools: Wrench,
  practices: Sparkles,
};

export function SkillsSection() {
  const { t, l } = useLanguage();

  return (
    <section id="skills" className="scroll-mt-20 py-20 md:py-28 px-4 sm:px-6 bg-muted/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon];
            const featured = group.icon === "ai";
            return (
              <Reveal
                key={group.icon}
                delay={(index % 3) * 0.08}
                className={cn(featured && "md:col-span-2 lg:col-span-1 lg:row-span-2")}
              >
                <div
                  className={cn(
                    "h-full rounded-xl border bg-card p-6 transition-colors hover:border-primary/40",
                    featured && "border-primary/40 bg-gradient-to-br from-primary/10 via-card to-card"
                  )}
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold">{l(group.title)}</h3>
                    </div>
                    {group.learning && (
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
                        {t.skills.learning}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span key={skill} className="rounded-md border bg-background px-3 py-1 text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
