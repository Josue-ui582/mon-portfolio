"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { sectionIds } from "@/components/navigation";
import { profile } from "@/lib/content";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-10">
          <div>
            <Link href="/" className="text-lg font-bold tracking-tight">
              Josué<span className="text-primary">.</span>H
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">{t.footer.tagline}</p>
            <div className="mt-5 flex gap-3">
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
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">{t.footer.navigation}</h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {sectionIds.map((id) => (
                <li key={id}>
                  <Link href={`/#${id}`} className="text-muted-foreground transition-colors hover:text-primary">
                    {t.nav[id]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">{t.footer.contact}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>{t.contact.locationValue}</li>
              <li>
                <a href={`mailto:${profile.email}`} className="transition-colors hover:text-primary">
                  {profile.email}
                </a>
              </li>
              <li>{profile.phone}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {profile.name}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
