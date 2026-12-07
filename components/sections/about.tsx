"use client";

import { BrainCircuit, Code2, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/language-provider";

const highlightIcons = [Code2, BrainCircuit, Rocket];

export function AboutSection({ asPage = false }: { asPage?: boolean }) {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading as={asPage ? "h1" : "h2"} eyebrow={t.about.eyebrow} title={t.about.title} />

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-14">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>

          <div className="space-y-4">
            {t.about.highlights.map((item, index) => {
              const Icon = highlightIcons[index];
              return (
                <Reveal key={item.title} delay={index * 0.08}>
                  <div className="flex gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/40">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
