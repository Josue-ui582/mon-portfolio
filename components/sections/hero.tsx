"use client";

import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { profile } from "@/lib/content";

export function HeroSection() {
  const { t } = useLanguage();
  const stats = [
    { value: profile.stats.years, label: t.hero.stats.years },
    { value: profile.stats.projects, label: t.hero.stats.projects },
    { value: profile.stats.companies, label: t.hero.stats.companies },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 -z-10 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -top-32 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-14 items-center w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="inline-flex items-center gap-2 rounded-full border bg-background/60 backdrop-blur px-3 py-1 text-sm text-muted-foreground mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            {t.hero.available}
          </span>

          <p className="text-lg text-muted-foreground mb-2">{t.hero.greeting}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">{profile.name}</h1>
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6 bg-gradient-to-r from-primary via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
            {t.hero.title}
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">{t.hero.description}</p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <Link
              href="/#projects"
              className="group inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t.hero.ctaProjects}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full border px-6 py-3 font-medium transition-colors hover:bg-muted"
            >
              {t.hero.ctaContact}
            </Link>
          </div>

          <div className="flex items-center gap-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-primary/40 via-violet-500/30 to-fuchsia-500/30 blur-2xl" />
          <div className="relative aspect-square rounded-full border-4 border-background overflow-hidden shadow-2xl">
            <Image src={profile.photo} alt={profile.name} fill priority sizes="384px" className="object-cover" />
          </div>
          <div className="absolute -bottom-2 left-0 flex items-center gap-2 rounded-xl border bg-background/90 backdrop-blur px-4 py-2.5 shadow-lg">
            <BrainCircuit className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">{t.hero.badgeAi}</span>
          </div>
          <div className="absolute top-4 right-0 flex gap-2">
            {[
              { href: profile.github, icon: Github, label: "GitHub" },
              { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border bg-background/90 backdrop-blur shadow transition-colors hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
