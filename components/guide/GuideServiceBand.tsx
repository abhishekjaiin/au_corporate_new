"use client"

import { usePathname } from "next/navigation"
import { Check } from "lucide-react"
import Link from "@/components/SiteLink"
import { InquiryTrigger } from "@/components/InquiryTrigger"
import { guideServiceFor } from "@/lib/guides/guide-services"

/**
 * Service content shown straight after GuideHero, so country pages read as
 * AU Corporate's services, not as articles. Country hubs get the full
 * "What We Do" and "How We Work" sections used on the service pages; every
 * other in-depth page gets a compact strip naming the service that delivers
 * what the page explains. Client component only to read the pathname; it is
 * rendered on the server, so all of it is in the page's HTML.
 */

const HUBS: Record<string, string> = {
  "/usa-to-india": "US",
  "/uk-to-india": "UK",
  "/australia-to-india": "Australian",
  "/japan-to-india": "Japanese",
  "/singapore-to-india": "Singapore",
  "/germany-to-india": "German",
  "/china-to-india": "Chinese",
  "/hong-kong-to-india": "Hong Kong",
  "/russia-to-india": "Russian",
  "/spain-to-india": "Spanish",
  "/uae-to-india": "UAE",
  "/europe-to-india": "European",
}

const SERVICES = [
  { title: "Company Incorporation", desc: "Subsidiary, branch, liaison or project office: structure, documents from your country, SPICe+ filing, PAN, TAN and the bank account.", href: "/india-subsidiary-registration" },
  { title: "FEMA and RBI Compliance", desc: "Share capital reporting in Form FC-GPR, the annual FLA return, transfers and fixes for missed filings.", href: "/fema-rbi-compliance" },
  { title: "Tax, GST and Transfer Pricing", desc: "Corporate tax, withholding tax, GST returns, the transfer pricing study and the accountant's report, aligned with your parent.", href: "/corporate-tax-gst-transfer-pricing" },
  { title: "Accounting and Audit Support", desc: "Monthly books, management reports in your head office's format, and preparation for the statutory audit.", href: "/accounting-reporting-audit-support" },
  { title: "Payroll and Expat Services", desc: "Indian payroll, provident fund and gratuity, plus visas and tax for staff you post to India.", href: "/payroll-expat-services" },
  { title: "Secretarial and ROC Compliance", desc: "Board meetings, registers, annual ROC filings and director KYC, with an Indian resident director if you need one.", href: "/secretarial-roc-compliance" },
]

const STEPS = [
  { title: "Free consultation", desc: "A Chartered Accountant reviews your plan and recommends the structure." },
  { title: "Fixed written quote", desc: "You get the scope, timeline and fee in writing before any work starts." },
  { title: "Documents from your country", desc: "We send a checklist so your documents are notarised and apostilled correctly the first time." },
  { title: "Incorporation and bank account", desc: "We file, open the bank account, issue the shares and report to the RBI." },
  { title: "Ongoing compliance", desc: "We run accounting, tax, payroll and filings every month, on one calendar." },
]


// Planning pages linked from the country hubs ("Plan Your Setup") and, by
// service, from the strip on posts. These are the in-depth pages most foreign
// companies need before committing; linking them here gives every one of them
// contextual links from all country pages.
const PLAN: Record<string, { label: string; href: string }> = {
  cost: { label: "Cost of setting up a subsidiary", href: "/cost-of-setting-up-a-subsidiary-in-india" },
  time: { label: "How long setup takes", href: "/how-long-to-set-up-a-subsidiary-in-india" },
  own: { label: "100% foreign ownership", href: "/can-a-foreign-company-own-100-percent-of-an-indian-company" },
  director: { label: "Resident director services", href: "/resident-director-services-india" },
  hiring: { label: "Cost of hiring employees", href: "/cost-of-hiring-employees-in-india" },
  benefits: { label: "Employee benefits in India", href: "/employee-benefits-in-india-for-foreign-companies" },
  labour: { label: "New labour codes", href: "/new-labour-codes-india-50-percent-wage-rule-gratuity" },
  valuation: { label: "Share valuation (FEMA)", href: "/share-valuation-india-registered-valuer-fema" },
  esop: { label: "ESOPs for foreign-owned companies", href: "/esop-india-foreign-owned-companies" },
  funding: { label: "Funding instruments: CCDs, CCPS and notes", href: "/funding-instruments-india-ccd-ccps-convertible-notes" },
  pn3: { label: "Press Note 3 approval", href: "/press-note-3-approval-india" },
  manufacturing: { label: "Manufacturing company setup", href: "/manufacturing-company-setup-in-india" },
  nri: { label: "Company registration for NRIs", href: "/company-registration-in-india-for-nri" },
  europe: { label: "Europe to India", href: "/europe-to-india" },
  uae: { label: "UAE to India", href: "/uae-to-india" },
  uniproasia: { label: "Partner for Hong Kong, Singapore and China: UniproAsia", href: "/partners/uniproasia" },
}
const CITIES = [
  { label: "Bengaluru", href: "/company-registration-in-bengaluru" },
  { label: "Gurugram", href: "/company-registration-in-gurugram" },
  { label: "Mumbai", href: "/company-registration-in-mumbai" },
  { label: "Pune", href: "/company-registration-in-pune" },
]
const HUB_EXTRA: Record<string, string[]> = {
  "/china-to-india": ["pn3", "uniproasia"],
  "/hong-kong-to-india": ["pn3", "uniproasia"],
  "/singapore-to-india": ["uniproasia"],
  "/germany-to-india": ["europe", "manufacturing"],
  "/spain-to-india": ["europe"],
  "/japan-to-india": ["manufacturing"],
  "/uae-to-india": ["nri"],
  "/europe-to-india": ["manufacturing"],
  "/usa-to-india": ["nri"],
  "/uk-to-india": ["europe"],
}
const BY_SERVICE: Record<string, string[]> = {
  subsidiary: ["cost", "time", "director"],
  fema: ["valuation", "funding", "own"],
  tax: ["esop", "valuation", "cost"],
  payroll: ["hiring", "benefits", "labour"],
  accounting: ["cost", "esop", "time"],
  secretarial: ["director", "esop", "funding"],
  gcc: ["hiring", "benefits", "labour"],
}

const tick = (
  <span className="mt-0.5 flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full bg-gold">
    <Check size={11} strokeWidth={3} className="text-[#081a42]" />
  </span>
)

export function GuideServiceBand() {
  // Country hubs are served at /usa-to-india but rendered from /blog/usa-to-india,
  // so strip the /blog prefix or the server and browser disagree (hydration error).
  const path = (usePathname() || "/").replace(/\/+$/, "").replace(/^\/blog(?=\/[a-z-]+-to-india)/, "") || "/"
  const adj = HUBS[path]

  if (adj) {
    return (
      <>
        <section className="py-16 bg-white" aria-labelledby="what-we-do">
          <div className="max-w-6xl mx-auto px-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#7a5c00]">What We Do</span>
            <h2 id="what-we-do" className="mt-2 text-3xl font-bold text-gray-900 mb-4">Your Indian Company, Set Up and Run by One Team</h2>
            <p className="text-gray-600 leading-relaxed mb-8 max-w-3xl">
              AU Corporate handles the India side for {adj} parent companies. We incorporate the company, keep it
              compliant with FEMA and the RBI, and run its accounting, tax, payroll and company law filings, with one
              team of Chartered Accountants and Company Secretaries working in your time zone.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((s) => (
                <div key={s.href} className="p-6 bg-white border border-gray-200 rounded-xl flex flex-col">
                  <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{s.desc}</p>
                  <Link href={s.href} className="text-sm font-semibold text-blue-800 hover:underline">View service →</Link>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-5">
              <h3 className="font-bold text-gray-900 mb-3">Plan Your Setup</h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {["cost", "time", "own", "director", "hiring", "benefits", "labour", ...(HUB_EXTRA[path] || [])].map((k) => (
                  <li key={k}><Link href={PLAN[k].href} className="font-semibold text-blue-800 hover:underline">{PLAN[k].label}</Link></li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-gray-700">
                Where to set up:{" "}
                {CITIES.map((c, i) => (
                  <span key={c.href}>
                    {i > 0 && " · "}
                    <Link href={c.href} className="font-semibold text-blue-800 hover:underline">{c.label}</Link>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </section>
        <section className="py-16 bg-secondary/30" aria-labelledby="how-we-work">
          <div className="max-w-6xl mx-auto px-4">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#7a5c00]">How We Work</span>
            <h2 id="how-we-work" className="mt-2 text-3xl font-bold text-gray-900 mb-8">From First Call to a Running Company</h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="p-5 bg-white border border-gray-200 rounded-xl">
                  <div className="w-8 h-8 rounded-full bg-[#081a42] text-gold font-bold text-sm flex items-center justify-center mb-3">{i + 1}</div>
                  <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://cal.com/abhishek-jaiin-ybbklq/30min" target="_blank" rel="noopener noreferrer" className="inline-block px-5 py-3 rounded-lg font-bold text-sm bg-gold text-[#081a42] hover:bg-gold-dark transition">Book a Free Consultation</a>
              <InquiryTrigger className="inline-block px-5 py-3 rounded-lg font-bold text-sm border-2 border-[#081a42] text-[#081a42] hover:bg-[#081a42]/5 transition">Get a Fixed Quote</InquiryTrigger>
            </div>
            <p className="mt-5 text-sm text-gray-700">
              See the results: <Link href="/case-studies" className="font-semibold text-blue-800 hover:underline">client case studies</Link>
              {" "}&middot;{" "}
              <Link href="/about" className="font-semibold text-blue-800 hover:underline">about AU Corporate</Link>
            </p>
          </div>
        </section>
      </>
    )
  }

  const service = guideServiceFor(path)
  const landBorder = /^\/(china|hong-kong)-to-india\//.test(path)
  const relatedPlan = (BY_SERVICE[service.key] || BY_SERVICE.subsidiary)
    .map((k) => (k === "own" && landBorder ? "pn3" : k))
    .filter((k) => PLAN[k].href !== path)
  return (
    <section className="bg-[#fffbe6] border-b border-gold/60" aria-label="How AU Corporate helps">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col lg:flex-row lg:items-center gap-5">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-[#081a42]/70 mb-1">How AU Corporate helps</p>
          <p className="text-gray-800 leading-relaxed">
            <strong className="text-[#081a42]">{service.name}:</strong> {service.blurb}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700">
            <li className="flex gap-2">{tick}Free first consultation</li>
            <li className="flex gap-2">{tick}Fixed written quote</li>
            <li className="flex gap-2">{tick}Chartered Accountant-led since 2016</li>
          </ul>
          <p className="mt-3 text-sm text-gray-700">
            Planning:{" "}
            {relatedPlan.map((k, i) => (
              <span key={k}>
                {i > 0 && " · "}
                <Link href={PLAN[k].href} className="font-semibold text-blue-800 hover:underline">{PLAN[k].label}</Link>
              </span>
            ))}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link href={service.path} className="inline-block px-5 py-3 rounded-lg font-bold text-sm bg-[#081a42] text-white hover:bg-[#0d2a5c] transition">View Service</Link>
          <InquiryTrigger className="inline-block px-5 py-3 rounded-lg font-bold text-sm border-2 border-[#081a42] text-[#081a42] hover:bg-[#081a42]/5 transition">Get a Fixed Quote</InquiryTrigger>
        </div>
      </div>
    </section>
  )
}
