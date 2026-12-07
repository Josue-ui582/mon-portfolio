"use client";

import { GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";
import { education } from "@/lib/content";

export function EducationSection() {
  const { t, l } = useLanguage();

  return (
    <section id="education" className="scroll-mt-20 py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={t.education.eyebrow} title={t.education.title} subtitle={t.education.subtitle} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((item, index) => (
            <Reveal key={item.school.en} delay={(index % 2) * 0.08}>
              <div
                className={cn(
                  "h-full rounded-xl border bg-card p-6 transition-colors hover:border-primary/40",
                  item.inProgress && "border-primary/40 bg-gradient-to-br from-primary/10 via-card to-card"
                )}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex items-center gap-2">
                    {item.inProgress && (
                      <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
                        {t.education.inProgress}
                      </span>
                    )}
                    <span className="text-sm text-muted-foreground">{l(item.period)}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold">{l(item.title)}</h3>
                <p className="font-medium text-primary mb-3">{l(item.school)}</p>
                <p className="text-sm text-muted-foreground mb-4">{l(item.description)}</p>
                {item.tags && (
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-md border px-2 py-0.5 text-xs text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
