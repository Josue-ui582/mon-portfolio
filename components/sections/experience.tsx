"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { ExperienceCard } from "@/components/ui/experience-card";
import { useLanguage } from "@/components/language-provider";
import { experiences } from "@/lib/content";

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="scroll-mt-20 py-20 md:py-28 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading eyebrow={t.experience.eyebrow} title={t.experience.title} subtitle={t.experience.subtitle} />
        <div>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.company}
              experience={experience}
              index={index}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
