"use client";

import { Clock, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/ui/contact-form";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";
import { profile } from "@/lib/content";

export function ContactSection({ asPage = false }: { asPage?: boolean }) {
  const { t } = useLanguage();

  const details = [
    { icon: Mail, label: t.contact.email, value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: t.contact.phone, value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: t.contact.location, value: t.contact.locationValue },
    { icon: Clock, label: t.contact.availabilityTitle, value: t.contact.availability },
  ];

  return (
    <section id="contact" className={cn("scroll-mt-20 px-4 sm:px-6", asPage ? "pt-32 pb-20" : "py-20 md:py-28 bg-muted/40")}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading as={asPage ? "h1" : "h2"} eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-8">
          <Reveal className="space-y-4">
            <h3 className="text-xl font-semibold mb-2">{t.contact.infoTitle}</h3>
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4 rounded-xl border bg-card p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">{label}</p>
                  {href ? (
                    <a href={href} className="font-medium break-all hover:text-primary transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              {[
                { href: profile.github, icon: Github, label: "GitHub" },
                { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border bg-card transition-colors hover:text-primary hover:border-primary/40"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-xl border bg-card p-6 md:p-8">
              <h3 className="text-xl font-semibold mb-6">{t.contact.formTitle}</h3>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
