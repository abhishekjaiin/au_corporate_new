/**
 * Language sections of the site: /de (German), /es (Spanish) and /ja (Japanese). Everything
 * else is English. The menu, footer, forms and popup read the language from
 * the URL, so a new page under one of them is in the right language by itself.
 */
export type Locale = "de" | "es" | "ja"

/** Name of each language, as shown on links. */
export const LOCALE_LABEL: Record<Locale, string> = { de: "Deutsch", es: "Español", ja: "日本語" }

export function localeFromPath(pathname: string | null | undefined): Locale | null {
  const first = (pathname || "").split("/")[1]
  return Object.hasOwn(LOCALE_LABEL, first) ? (first as Locale) : null
}

/** The English page that matches each translated page (used by the language link). */
export const ENGLISH_VERSION: Record<string, string> = {
  "/de": "/",
  "/de/germany-to-india": "/germany-to-india",
  "/de/germany-to-india/incorporation-steps": "/germany-to-india/incorporation-steps",
  "/de/cost-of-setting-up-a-subsidiary-in-india": "/cost-of-setting-up-a-subsidiary-in-india",
  "/de/germany-to-india/documents-handelsregister-apostille": "/germany-to-india/documents-handelsregister-apostille",
  "/de/germany-to-india/compliance-calendar": "/germany-to-india/compliance-calendar",
  "/es": "/",
  "/es/spain-to-india": "/spain-to-india",
  "/es/spain-to-india/incorporation-steps": "/spain-to-india/incorporation-steps",
  "/es/spain-to-india/cost-of-setting-up-a-subsidiary-in-india-from-spain": "/spain-to-india/cost-of-setting-up-a-subsidiary-in-india-from-spain",
  "/es/spain-to-india/documents-apostille-and-sworn-translation": "/spain-to-india/documents-apostille-and-sworn-translation",
  "/es/spain-to-india/india-spain-dtaa": "/spain-to-india/india-spain-dtaa",
  "/es/spain-to-india/compliance-calendar": "/spain-to-india/compliance-calendar",
  "/ja": "/",
  "/ja/japan-to-india": "/japan-to-india",
  "/ja/japan-to-india/incorporation-process": "/japan-to-india/incorporation-process",
  "/ja/cost-of-setting-up-a-subsidiary-in-india": "/cost-of-setting-up-a-subsidiary-in-india",
  "/ja/japan-to-india/documents-and-apostille": "/japan-to-india/documents-and-apostille",
  "/ja/japan-to-india/tax-and-social-security-treaties/india-japan-dtaa-guide": "/japan-to-india/tax-and-social-security-treaties/india-japan-dtaa-guide",
  "/ja/japan-to-india/compliance-calendar": "/japan-to-india/compliance-calendar",
  "/ja/japan-alliance": "/partners/nihon-bashi",
}

/** Translated versions of an English page, shown beside its breadcrumb. */
export const TRANSLATIONS: Record<string, { locale: Locale; label: string; href: string }[]> = {}
for (const [href, english] of Object.entries(ENGLISH_VERSION)) {
  const locale = localeFromPath(href)
  if (locale) (TRANSLATIONS[english] ??= []).push({ locale, label: LOCALE_LABEL[locale], href })
}
