"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
  align?: "center" | "left";
}

export function SectionHeading({ eyebrow, title, subtitle, as: Tag = "h2", align = "center" }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={cn("mb-12 md:mb-16", align === "center" ? "text-center" : "text-left")}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      )}
      <Tag className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{title}</Tag>
      {subtitle && (
        <p className={cn("text-lg text-muted-foreground max-w-2xl", align === "center" && "mx-auto")}>{subtitle}</p>
      )}
    </motion.div>
  );
}
