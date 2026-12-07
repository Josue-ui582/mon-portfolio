"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { dictionaries, locales, type Dictionary, type Locale, type Localized } from "@/lib/i18n/translations";

const STORAGE_KEY = "portfolio-locale";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  /** UI strings for the active locale. */
  t: Dictionary;
  /** Pick the active-locale value of a localized content field. */
  l: (value: Localized) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  // The site is statically exported, so the preferred locale is resolved on the client.
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && locales.includes(stored)) {
      setLocaleState(stored);
    } else if (!navigator.language.toLowerCase().startsWith("fr")) {
      setLocaleState("en");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "fr" ? "en" : "fr");
  }, [locale, setLocale]);

  const l = useCallback((value: Localized) => value[locale], [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t: dictionaries[locale], l }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
