import type { Locale } from "@/lib/i18n/locale"
import { UI } from "@/lib/i18n/ui"
import { OFFICES } from "@/lib/site"

/** Site footer for the translated sections (/de, /es, /ja). */
export function LocaleFooter({ locale }: { locale: Locale }) {
  const t = UI[locale]
  const heading = "mb-3 text-sm font-bold text-gold"
  const link = "block py-1 text-sm text-white/80 hover:text-white hover:underline"
  return (
    <footer lang={locale} className="bg-[#081a42] pb-20 text-white lg:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p translate="no" className="mb-3 text-lg font-bold text-gold">AU Corporate</p>
            <p className="text-sm leading-relaxed text-white/80">{t.footerAbout}</p>
          </div>
          <div>
            <h3 className={heading}>{t.footerPages}</h3>
            {t.menu.map((m) => (
              <a key={m.href} href={m.href} className={link}>{m.label}</a>
            ))}
          </div>
          <div>
            <h3 className={heading}>{t.footerMore}</h3>
            {t.footerMoreLinks.map((m) => (
              <a key={m.href} href={m.href} lang="en" hrefLang="en" className={link}>{m.label}</a>
            ))}
          </div>
          <div>
            <h3 className={heading}>{t.footerContact}</h3>
            <a href="mailto:partner@theaucorp.com" className={link}>partner@theaucorp.com</a>
            <a href="tel:+919999010513" className={link}>+91-9999010513</a>
            <p className="py-1 text-sm text-white/80" lang="en">{OFFICES.newDelhi.lines}</p>
          </div>
        </div>
        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-white/70">
          <p>{t.footerLegal}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} AU Corporate®. {t.rights}{" "}
            <a href="/privacy" className="ml-2 underline">{t.privacy}</a>{" "}
            <a href="/terms" className="ml-2 underline">{t.terms}</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
