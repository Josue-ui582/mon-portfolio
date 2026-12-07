"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Languages, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

export const sectionIds = ["about", "skills", "experience", "projects", "education", "contact"] as const;

export function Navigation() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t, locale, toggleLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const links = sectionIds.map((id) => ({ href: `/#${id}`, label: t.nav[id] }));

  const controls = (
    <div className="flex items-center gap-1">
      <button
        onClick={toggleLocale}
        aria-label={t.nav.switchLanguage}
        title={t.nav.switchLanguage}
        className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
      >
        <Languages className="h-4 w-4" />
        {locale === "fr" ? "EN" : "FR"}
      </button>
      <button
        onClick={() => setTheme(isDark ? "light" : "dark")}
        aria-label={t.nav.toggleTheme}
        className="rounded-full p-2 transition-colors hover:bg-muted"
      >
        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </button>
    </div>
  );

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors",
        scrolled || isOpen ? "border-b bg-background/80 backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-lg font-bold tracking-tight">
            Josué<span className="text-primary">.</span>H
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <div className="ml-2 border-l pl-2">{controls}</div>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            {controls}
            <button
              className="rounded-full p-2 hover:bg-muted"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="space-y-1 px-4 pb-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-3 py-2 transition-colors hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
