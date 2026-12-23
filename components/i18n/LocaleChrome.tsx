"use client"

import type { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { LocaleFooter } from "@/components/i18n/LocaleFooter"
import { LocaleNavbar } from "@/components/i18n/LocaleNavbar"
import { localeFromPath } from "@/lib/i18n/locale"

/** Shows the English header (children), or the translated one under /de, /es and /ja. */
export function HeaderByLocale({ children }: { children: ReactNode }) {
  const locale = localeFromPath(usePathname())
  return locale ? <LocaleNavbar locale={locale} /> : children
}

/** Shows the English footer (children), or the translated one under /de, /es and /ja. */
export function FooterByLocale({ children }: { children: ReactNode }) {
  const locale = localeFromPath(usePathname())
  return locale ? <LocaleFooter locale={locale} /> : children
}
