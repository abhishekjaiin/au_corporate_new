"use client"

import { useState } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import Link from "@/components/SiteLink"
import { InquiryTrigger } from "@/components/InquiryTrigger"
import { ENGLISH_VERSION, type Locale } from "@/lib/i18n/locale"
import { UI } from "@/lib/i18n/ui"

/** Site header for the translated sections (/de, /es, /ja). */
export function LocaleNavbar({ locale }: { locale: Locale }) {
  const t = UI[locale]
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const english = ENGLISH_VERSION[pathname] ?? "/"

  const item = (m: { label: string; href: string }, className: string) =>
    // Feeds is served by another app, so it needs a full page load.
    m.href.startsWith("/feeds") ? (
      <a key={m.href} href={m.href} className={className}>
        {m.label}
      </a>
    ) : (
      <Link
        key={m.href}
        href={m.href}
        onClick={() => setOpen(false)}
        aria-current={pathname === m.href ? "page" : undefined}
        className={`${className} ${pathname === m.href ? "font-bold text-[#081a42]" : ""}`}
      >
        {m.label}
      </Link>
    )

  return (
    <header lang={locale} className="fixed inset-x-0 top-0 z-50 border-b bg-white">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label={t.menuLabel}>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-20">
          <Link href={t.home} className="flex shrink-0 items-center gap-2">
            <Image src="/logo.png" alt="AU Corporate" width={42} height={42} priority sizes="42px" />
            <span className="flex flex-col leading-tight">
              <span translate="no" className="text-lg font-bold text-gold-dark sm:text-2xl">AU Corporate</span>
              <span translate="no" className="text-[9px] uppercase tracking-[0.2em] text-[#081a42] sm:text-[10px]">Growing Together</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 xl:flex">
            {t.menu.map((m) => item(m, "whitespace-nowrap px-3 py-2 text-sm text-gray-700 hover:text-black"))}
          </div>

          <div className="flex items-center gap-2">
            <Link href={english} lang="en" hrefLang="en" className="px-2 py-2 text-sm font-semibold text-blue-800 hover:underline">
              {t.english}
            </Link>
            <InquiryTrigger className="hidden whitespace-nowrap rounded-lg bg-gold px-4 py-2.5 text-sm font-bold text-[#081a42] hover:bg-[#F2B705] lg:inline-block">
              {t.contact}
            </InquiryTrigger>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? t.closeMenu : t.openMenu}
              className="flex h-11 w-11 items-center justify-center text-[#081a42] xl:hidden"
            >
              {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="flex flex-col border-t border-gray-100 pb-4 pt-2 xl:hidden">
            {t.menu.map((m) => item(m, "py-3 text-base text-gray-800"))}
          </div>
        )}
      </nav>
    </header>
  )
}
