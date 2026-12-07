"use client";

import { Github, ExternalLink, Lock, Smartphone } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/language-provider";
import type { Project } from "@/lib/content";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { t, l } = useLanguage();
  const { title, description, technologies, imageUrl, githubUrl, liveUrl, category } = project;

  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article className="group h-full flex flex-col rounded-xl border bg-card overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/40">
        <div className="relative h-48 overflow-hidden bg-muted">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/80 via-violet-500/70 to-fuchsia-500/60">
              <Smartphone className="h-16 w-16 text-white/90" strokeWidth={1.5} />
            </div>
          )}
          <span className="absolute top-3 left-3 rounded-full bg-background/90 backdrop-blur px-3 py-1 text-xs font-medium">
            {category === "pro" ? t.projects.pro : t.projects.personal}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground mb-4 flex-1">{l(description)}</p>

          <div className="flex flex-wrap gap-2 mb-5">
            {technologies.map((tech) => (
              <span key={tech} className="px-2.5 py-0.5 bg-primary/10 text-primary rounded-full text-xs font-medium">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-5 text-sm">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="h-4 w-4 mr-1.5" />
                {t.projects.code}
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-muted-foreground hover:text-primary transition-colors"
              >
                <ExternalLink className="h-4 w-4 mr-1.5" />
                {t.projects.demo}
              </a>
            )}
            {!githubUrl && !liveUrl && (
              <span className="flex items-center text-muted-foreground">
                <Lock className="h-4 w-4 mr-1.5" />
                {t.projects.confidential}
              </span>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
