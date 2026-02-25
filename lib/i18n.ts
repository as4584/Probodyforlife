import en from "@/locales/en.json";
import es from "@/locales/es.json";

export type Locale = "en" | "es";

const translations: Record<Locale, typeof en> = { en, es };

export function getT(lang: string): typeof en {
  const locale = (lang === "es" ? "es" : "en") as Locale;
  return translations[locale];
}

export function isValidLang(lang: string): lang is Locale {
  return lang === "en" || lang === "es";
}
