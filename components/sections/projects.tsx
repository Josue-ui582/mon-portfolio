"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/content";

type Filter = "all" | "pro" | "personal";

interface ProjectsSectionProps {
  /** Show every project with category filters (projects page) instead of the featured selection. */
  showAll?: boolean;
}

export function ProjectsSection({ showAll = false }: ProjectsSectionProps) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");

  const visible = showAll
    ? projects.filter((project) => filter === "all" || project.category === filter)
    : projects.filter((project) => project.featured);

  return (
    <section id="projects" className={cn("scroll-mt-20 px-4 sm:px-6", showAll ? "pt-32 pb-20" : "py-20 md:py-28 bg-muted/40")}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          as={showAll ? "h1" : "h2"}
          eyebrow={t.projects.eyebrow}
          title={showAll ? t.projects.pageTitle : t.projects.title}
          subtitle={t.projects.subtitle}
        />

        {showAll && (
          <div className="mb-10 flex justify-center gap-2">
            {(["all", "pro", "personal"] as const).map((key) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  filter === key ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
                )}
              >
                {t.projects.filters[key]}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {!showAll && (
          <div className="mt-12 text-center">
            <Link
              href="/projets"
              className="group inline-flex items-center rounded-full border bg-background px-6 py-3 font-medium transition-colors hover:bg-muted"
            >
              {t.projects.seeAll}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
