"use client"

import { useState, useRef } from "react"
import Link from "@/components/SiteLink"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { WhatsAppIcon } from "@/components/WhatsAppIcon"
import { openInquiryModal } from "@/lib/inquiry-modal"
import { ENGLISH_VERSION, type Locale } from "@/lib/i18n/locale"
import { NAV_TEXT } from "@/lib/i18n/nav"
import { UI } from "@/lib/i18n/ui"

// ── Foreign Company — mega menu, 4 columns ──────────────────────────────────
type DbiItem = { label: string; href: string }

const dbiColumns: { heading: string; items: DbiItem[]; grid?: boolean }[] = [
  {
    heading: "Company Registration",
    items: [
      { label: "Company Registration in India", href: "/company-registration-in-india" },
      { label: "Company Incorporation Process", href: "/company-incorporation-in-india" },
      { label: "Registration Consultants", href: "/company-registration-consultants-india" },
      { label: "Private Limited Company", href: "/private-limited-company-registration" },
      { label: "Foreign Company Registration", href: "/foreign-company-registration-in-india" },
      { label: "LLP Registration", href: "/llp-registration-in-india" },
      { label: "Company Name Check", href: "/company-name-registration-india" },
      { label: "Business Setup in India", href: "/business-setup-in-india" },
      { label: "India Entry Strategy", href: "/india-entry-strategy" },
      { label: "Registration for NRIs", href: "/company-registration-in-india-for-nri" },
    ],
  },
  {
    heading: "Entity Types & Setup",
    items: [
      { label: "Subsidiary", href: "/india-subsidiary-registration" },
      { label: "Branch Office", href: "/branch-office-registration" },
      { label: "Liaison Office", href: "/liaison-office-registration" },
      { label: "Project Office", href: "/project-office-registration" },
      { label: "GCC Setup", href: "/gcc-setup-india" },
      { label: "Joint Venture", href: "/joint-venture-company-in-india" },
      { label: "Compare Structures", href: "/subsidiary-vs-branch-vs-liaison-office-vs-llp" },
      { label: "Resident Director", href: "/resident-director-services-india" },
      { label: "Registered Office", href: "/registered-office-service-india" },
      { label: "Bank Account", href: "/bank-account-for-indian-subsidiary" },
    ],
  },
  {
    heading: "Post Incorporation",
    items: [
      { label: "Accounting, Reporting and Audit Support", href: "/accounting-reporting-audit-support" },
      { label: "FEMA and RBI Compliance", href: "/fema-rbi-compliance" },
      { label: "Corporate Tax, GST and Transfer Pricing", href: "/corporate-tax-gst-transfer-pricing" },
      { label: "Secretarial and ROC Compliance", href: "/secretarial-roc-compliance" },
      { label: "Payroll and Expat Services", href: "/payroll-expat-services" },
    ],
  },
  {
    heading: "Jurisdictions",
    // A to Z, read down each column.
    grid: true,
    items: [
      { label: "Australia", href: "/australia-to-india" },
      { label: "Austria", href: "/austria-to-india" },
      { label: "Belgium", href: "/belgium-to-india" },
      { label: "Canada", href: "/canada-to-india" },
      { label: "China", href: "/china-to-india" },
      { label: "Denmark", href: "/denmark-to-india" },
      { label: "Europe", href: "/europe-to-india" },
      { label: "Finland", href: "/finland-to-india" },
      { label: "France", href: "/france-to-india" },
      { label: "Germany", href: "/germany-to-india" },
      { label: "Hong Kong", href: "/hong-kong-to-india" },
      { label: "Ireland", href: "/ireland-to-india" },
      { label: "Israel", href: "/israel-to-india" },
      { label: "Italy", href: "/italy-to-india" },
      { label: "Japan", href: "/japan-to-india" },
      { label: "Malaysia", href: "/malaysia-to-india" },
      { label: "Netherlands", href: "/netherlands-to-india" },
      { label: "New Zealand", href: "/new-zealand-to-india" },
      { label: "Norway", href: "/norway-to-india" },
      { label: "Poland", href: "/poland-to-india" },
      { label: "Russia", href: "/russia-to-india" },
      { label: "Saudi Arabia", href: "/saudi-arabia-to-india" },
      { label: "Singapore", href: "/singapore-to-india" },
      { label: "South Korea", href: "/south-korea-to-india" },
      { label: "Spain", href: "/spain-to-india" },
      { label: "Sweden", href: "/sweden-to-india" },
      { label: "Switzerland", href: "/switzerland-to-india" },
      { label: "Taiwan", href: "/taiwan-to-india" },
      { label: "UAE", href: "/uae-to-india" },
      { label: "UK", href: "/uk-to-india" },
      { label: "USA", href: "/usa-to-india" },
    ],
  },
]

// ── About ────────────────────────────────────────────────────────────────
const insightsLinks = [
  { label: "Blogs", href: "/blog" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Setup Cost", href: "/cost-of-setting-up-a-subsidiary-in-india" },
  { label: "Annual Running Cost", href: "/annual-cost-of-running-a-subsidiary-in-india" },
  { label: "Taxes in India", href: "/taxes-for-indian-subsidiary" },
  { label: "Compliance Calendar", href: "/compliance-calendar" },
]

const aboutLinks = [
  { label: "About AU Corporate", href: "/about" },
  { label: "Partner – UniproAsia", href: "/partners/uniproasia" },
  { label: "Partner – Nihon-bashi", href: "/partners/nihon-bashi" },
  { label: "Careers", href: "/career" },
  { label: "Contact", href: "/contact" },
]

/** The site menu. Under /de, /es and /ja it gets a locale: same menu, translated. */
export function Navbar({ locale }: { locale?: Locale }) {
  const text = locale && NAV_TEXT[locale]
  const ui = locale && UI[locale]
  const tr = (label: string) => text?.labels[label] ?? label
  const localize = (items: DbiItem[]) =>
    items.map((item) => ({ label: tr(item.label), href: text?.hrefs[item.href] ?? item.href }))
  const columns = dbiColumns.map((col) => ({
    ...col,
    heading: tr(col.heading),
    items:
      col.grid && text
        ? text.countries.flatMap(([english, label]) =>
            localize(col.items.filter((item) => item.label === english)).map((item) => ({ ...item, label })),
          )
        : localize(col.items),
  }))
  const insights = localize(insightsLinks)
  const about = localize(aboutLinks)
  const homeHref = ui?.home ?? "/"
  const feedsHref = text?.hrefs["/feeds"] ?? "/feeds"

  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [mobileMenu, setMobileMenu] = useState<string | null>(null)
  const [mobileDbiSub, setMobileDbiSub] = useState<string | null>(null)
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const closeMobile = () => {
    setIsOpen(false)
    setMobileMenu(null)
    setMobileDbiSub(null)
  }

  // The DBI/Services dropdown panels render fixed to the viewport (so they
  // can't overflow off-screen on narrower widths), which visually detaches
  // them from their trigger button — there's empty page between the two.
  // Closing on the trigger's plain onMouseLeave meant crossing that gap
  // closed the menu before the cursor ever reached the panel. openMenu/
  // scheduleClose/cancelClose give the panel itself a brief window to
  // "catch" the hover (via the same handlers) before the menu closes.
  const openMenu = (key: string) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    setActiveMenu(key)
  }
  const scheduleClose = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
    // Each trigger fills the full navbar height and every panel starts at the
    // navbar's bottom edge, so the cursor moves straight from trigger to panel
    // with no gap. The delay only has to forgive a slightly diagonal path,
    // and anything longer feels like the menu is lagging.
    closeTimeoutRef.current = setTimeout(() => setActiveMenu(null), 150)
  }
  const cancelClose = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current)
  }

  const handleLogoClick = () => {
    if (pathname === homeHref) {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <header lang={locale} className="fixed inset-x-0 top-0 z-50 border-b bg-white">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label={ui?.menuLabel ?? "Primary navigation"}>
        <div className="flex h-16 items-center justify-between sm:h-20">
          <Link href={homeHref} className="flex shrink-0 items-center gap-2" onClick={handleLogoClick}>
            <Image src="/logo.png" alt="AU Corporate" width={42} height={42} priority sizes="42px" />
            <div className="flex flex-col leading-tight">
              <span translate="no" className="text-lg font-bold text-gold-dark sm:text-2xl">AU Corporate</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#081a42] sm:text-[10px]">{tr("Growing Together")}</span>
            </div>
          </Link>

          <div className="hidden self-stretch items-stretch gap-1 lg:flex">
            {/* Closed menus stay in the page (hidden by CSS) so browser translation
                covers them on load; added on hover, they opened in English. */}
            {/* DOING BUSINESS IN INDIA — mega menu */}
            <div
              className="relative flex items-center"
              onMouseEnter={() => openMenu("dbi")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "dbi" ? null : "dbi")}
                className="flex items-center gap-1 whitespace-nowrap px-3 py-2 text-sm text-gray-700 hover:text-black"
                aria-haspopup="true"
                aria-expanded={activeMenu === "dbi"}
              >
                {tr("Foreign Company")} <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className={`fixed left-1/2 top-20 z-50 w-[min(1180px,calc(100vw-2rem))] -translate-x-1/2 ${activeMenu === "dbi" ? "" : "hidden"}`}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
              >
                <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto overflow-x-hidden rounded-2xl border bg-white shadow-2xl">
                  {/* Labels may wrap: browser translation makes them longer than the English ones. */}
                  <div className="grid grid-cols-[auto_auto_auto_auto] justify-between p-6">
                    {columns.map((col, i) => (
                      <div key={col.heading} className={`${col.grid ? "" : "min-w-0 [overflow-wrap:break-word]"} ${i > 0 ? "border-l pl-4 xl:pl-6" : ""}`}>
                        <h3 className="mb-3 text-sm font-semibold text-[#081a42]">{col.heading}</h3>
                        <div className={col.grid ? "grid grid-flow-col grid-rows-[repeat(11,auto)] gap-x-4 xl:gap-x-7" : ""}>
                          {col.items.map((item) => (
                            <Link key={item.label} href={item.href} className="block py-1.5 text-[13px] leading-5 text-gray-700 hover:text-gold-dark xl:text-sm">
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <ConsultLink popup={!!ui} className="w-full bg-[#081a42] text-left flex items-center justify-between gap-6 px-6 py-3.5 text-sm transition-colors hover:opacity-90">
                    <span className="text-white">
                      <span className="font-semibold">{tr("Not sure which entity type fits your business?")}</span>{" "}
                      <span className="text-white/70">{tr("Our team can walk you through it in one call.")}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-yellow-400">
                      {tr("Talk to an expert")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </ConsultLink>
                </div>
              </div>
            </div>

            {/* INSIGHTS */}
            <div
              className="relative flex items-center"
              onMouseEnter={() => openMenu("insights")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "insights" ? null : "insights")}
                className="flex items-center gap-1 whitespace-nowrap px-3 py-2 text-sm text-gray-700 hover:text-black"
                aria-haspopup="true"
                aria-expanded={activeMenu === "insights"}
              >
                {tr("Insights")} <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className={`absolute left-0 top-full z-50 w-[220px] ${activeMenu === "insights" ? "" : "hidden"}`}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
              >
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl py-2">
                  {insights.map((item) => (
                    <Link key={item.label} href={item.href} className="block px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#081a42]">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* FEEDS: plain <a>, because /feeds is served by Unveilr through a
                rewrite (next.config.mjs), so it needs a full page load. */}
            <a href={feedsHref} className="flex items-center whitespace-nowrap px-3 py-2 text-sm text-gray-700 hover:text-black">
              {tr("Feeds")}
            </a>

            {/* ABOUT */}
            <div
              className="relative flex items-center"
              onMouseEnter={() => openMenu("about")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "about" ? null : "about")}
                className="flex items-center gap-1 whitespace-nowrap px-3 py-2 text-sm text-gray-700 hover:text-black"
                aria-haspopup="true"
                aria-expanded={activeMenu === "about"}
              >
                {tr("About")} <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className={`absolute right-0 top-full z-50 w-[220px] ${activeMenu === "about" ? "" : "hidden"}`}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
              >
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl py-2">
                  {about.map((item) => (
                    <Link key={item.label} href={item.href} className="block px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#081a42]">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {ui && (
              <Link href={ENGLISH_VERSION[pathname] ?? "/"} lang="en" hrefLang="en" className="px-2 py-2 text-sm font-semibold text-blue-800 hover:underline">
                {ui.english}
              </Link>
            )}
            <div className="hidden lg:block">
              <Button asChild><ConsultLink popup={!!ui}>{tr("Get Started")}</ConsultLink></Button>
            </div>
          <button type="button" onClick={() => setIsOpen((v) => !v)} className="rounded-md p-2 hover:bg-gray-100 lg:hidden" aria-label={isOpen ? (ui?.closeMenu ?? "Close navigation menu") : (ui?.openMenu ?? "Open navigation menu")} aria-expanded={isOpen} aria-controls="mobile-navigation">
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          </div>
        </div>

        <div id="mobile-navigation" className={`absolute left-0 top-16 h-[calc(100dvh-4rem)] w-full overflow-y-auto border-t bg-white px-5 py-6 shadow-lg sm:top-20 sm:h-[calc(100dvh-5rem)] ${isOpen ? "lg:hidden" : "hidden"}`}>
          <MobileGroup label={tr("Foreign Company")} open={mobileMenu === "dbi"} onToggle={() => setMobileMenu(mobileMenu === "dbi" ? null : "dbi")}>
            {columns.map((col) => {
              const subOpen = mobileDbiSub === col.heading
              return (
                <div key={col.heading} className="border-t first:border-t-0">
                  <button
                    type="button"
                    onClick={() => setMobileDbiSub(subOpen ? null : col.heading)}
                    className="flex w-full items-center justify-between py-2.5 text-left text-sm font-semibold text-gray-800"
                    aria-expanded={subOpen}
                  >
                    {col.heading}
                    <ChevronDown className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${subOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  <div className={!subOpen ? "hidden" : col.grid ? "grid grid-cols-2 gap-x-4 pb-2" : "pb-2"}>
                    {col.items.map((item) => (
                      <Link key={item.label} href={item.href} onClick={closeMobile} className="block py-1.5 pl-2 text-sm text-gray-600">{item.label}</Link>
                    ))}
                  </div>
                </div>
              )
            })}
            <ConsultLink popup={!!ui} onClick={closeMobile} className="mt-4 block w-full rounded-xl bg-blue p-4 text-left">
              <span className="block text-sm font-semibold text-white">{tr("Not sure which entity type fits?")}</span>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-yellow-400">{tr("Talk to an expert")} <ArrowRight className="h-3 w-3" aria-hidden="true" /></span>
            </ConsultLink>
          </MobileGroup>

          <MobileGroup label={tr("Insights")} open={mobileMenu === "insights"} onToggle={() => setMobileMenu(mobileMenu === "insights" ? null : "insights")}>
            {insights.map((item) => <Link key={item.label} href={item.href} onClick={closeMobile} className="block py-2 text-sm">{item.label}</Link>)}
          </MobileGroup>

          <div className="mb-4 border-b pb-4">
            <a href={feedsHref} onClick={closeMobile} className="block py-2 text-base font-semibold">{tr("Feeds")}</a>
          </div>

          <MobileGroup label={tr("About")} open={mobileMenu === "about"} onToggle={() => setMobileMenu(mobileMenu === "about" ? null : "about")}>
            {about.map((item) => <Link key={item.label} href={item.href} onClick={closeMobile} className="block py-2 text-sm">{item.label}</Link>)}
          </MobileGroup>

          <Button asChild className="mt-6 w-full"><ConsultLink popup={!!ui} onClick={closeMobile}>{tr("Get Started")}</ConsultLink></Button>
        </div>
      </nav>

      <a
        href="https://wa.me/919999010513"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AU Corporate on WhatsApp"
        className="fixed bottom-5 right-5 z-[60] hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 lg:flex"
      >
        <WhatsAppIcon size={30} />
      </a>
    </header>
  )
}

/** The consultation page is English, so translated pages open the translated form instead. */
function ConsultLink({ popup, className, onClick, children }: { popup: boolean; className?: string; onClick?: () => void; children: React.ReactNode }) {
  return popup ? (
    <button type="button" onClick={() => { onClick?.(); openInquiryModal() }} className={className}>{children}</button>
  ) : (
    <Link href="/free-consultation" onClick={onClick} className={className}>{children}</Link>
  )
}

function MobileGroup({ label, open, onToggle, children }: { label: string; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (
    <div className="mb-4 border-b pb-4">
      <button type="button" onClick={onToggle} className="flex w-full items-center justify-between py-2 text-base font-semibold" aria-expanded={open}>{label}<span aria-hidden="true">{open ? "−" : "+"}</span></button>
      <div className={`ml-3 mt-3 border-l pl-3 text-gray-700 ${open ? "" : "hidden"}`}>{children}</div>
    </div>
  )
}
