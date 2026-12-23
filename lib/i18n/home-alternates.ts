import type { Metadata } from "next"
import type { Locale } from "@/lib/i18n/locale"

const SITE = "https://www.theaucorp.com"

/** Every language version of the home page. The same list goes on all of them, as Google requires. */
const LANGUAGES = {
  en: `${SITE}/`,
  de: `${SITE}/de`,
  es: `${SITE}/es`,
  ja: `${SITE}/ja`,
  "x-default": `${SITE}/`,
}

/** `alternates` metadata for the home page in one language. */
export function homeAlternates(locale: "en" | Locale): Metadata["alternates"] {
  return { canonical: LANGUAGES[locale], languages: LANGUAGES }
}
