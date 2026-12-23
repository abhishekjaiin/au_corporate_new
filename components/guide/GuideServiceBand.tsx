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
  "/netherlands-to-india": "Dutch",
  "/france-to-india": "French",
  "/canada-to-india": "Canadian",
  "/south-korea-to-india": "Korean",
  "/switzerland-to-india": "Swiss",
  "/taiwan-to-india": "Taiwanese",
  "/austria-to-india": "Austrian",
  "/italy-to-india": "Italian",
  "/belgium-to-india": "Belgian",
  "/ireland-to-india": "Irish",
  "/sweden-to-india": "Swedish",
  "/denmark-to-india": "Danish",
  "/norway-to-india": "Norwegian",
  "/finland-to-india": "Finnish",
  "/poland-to-india": "Polish",
  "/israel-to-india": "Israeli",
  "/new-zealand-to-india": "New Zealand",
  "/malaysia-to-india": "Malaysian",
  "/saudi-arabia-to-india": "Saudi",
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
  { title: "Documents from your country", desc: "We send a checklist so your documents are notarised and authenticated correctly the first time." },
  { title: "Incorporation and bank account", desc: "We file, open the bank account, issue the shares and report to the RBI." },
  { title: "Ongoing compliance", desc: "We run accounting, tax, payroll and filings every month, on one calendar." },
]


// Planning pages linked from the country hubs ("Plan Your Setup") and, by
// service, from the strip on posts. These are the in-depth pages most foreign
// companies need before committing; linking them here gives every one of them
// contextual links from all country pages.
const PLAN: Record<string, { label: string; href: string }> = {
  registration: { label: "Company registration in India", href: "/company-registration-in-india" },
  incorporation: { label: "Company incorporation process", href: "/company-incorporation-in-india" },
  consultants: { label: "Company registration consultants", href: "/company-registration-consultants-india" },
  pvt: { label: "Private limited company", href: "/private-limited-company-registration" },
  foreignReg: { label: "Foreign company registration", href: "/foreign-company-registration-in-india" },
  llp: { label: "LLP registration", href: "/llp-registration-in-india" },
  name: { label: "Company name check", href: "/company-name-registration-india" },
  setup: { label: "Business setup and licences", href: "/business-setup-in-india" },
  strategy: { label: "India entry strategy", href: "/india-entry-strategy" },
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
  documents: { label: "Documents checklist", href: "/documents-required-to-register-subsidiary-in-india" },
  running: { label: "Annual running cost", href: "/annual-cost-of-running-a-subsidiary-in-india" },
  bank: { label: "Opening a bank account", href: "/bank-account-for-indian-subsidiary" },
  office: { label: "Registered office service", href: "/registered-office-service-india" },
  capital: { label: "Share capital", href: "/share-capital-for-indian-subsidiary" },
  fcgpr: { label: "FC-GPR filing", href: "/fc-gpr-filing" },
  compare: { label: "Subsidiary, branch, liaison or LLP", href: "/subsidiary-vs-branch-vs-liaison-office-vs-llp" },
  close: { label: "Closing a subsidiary", href: "/how-to-close-an-indian-subsidiary" },
  switch: { label: "Changing your compliance firm", href: "/switch-compliance-provider-india" },
  noentity: { label: "Hiring without a company", href: "/hire-employees-in-india-without-a-company" },
  taxes: { label: "Taxes a subsidiary pays", href: "/taxes-for-indian-subsidiary" },
  jv: { label: "Joint venture company", href: "/joint-venture-company-in-india" },
  nominee: { label: "Nominee shareholder", href: "/nominee-shareholder-india" },
  ending: { label: "Ending employment", href: "/terminating-employees-in-india" },
  uaeDocs: { label: "UAE documents", href: "/uae-to-india/documents" },
  uaeTax: { label: "India-UAE tax treaty", href: "/uae-to-india/india-uae-dtaa" },
  wht: { label: "Withholding tax and treaty rates", href: "/india-withholding-tax-dtaa-rates" },
  audit: { label: "Statutory audit", href: "/statutory-audit-indian-subsidiary" },
  outsource: { label: "Outsourced accounting", href: "/accounting-outsourcing-india" },
  acquire: { label: "Buying an Indian company", href: "/acquire-indian-company" },
  fla: { label: "FLA return", href: "/fla-return-filing" },
  compounding: { label: "Late filings and compounding", href: "/fema-compounding-late-filing" },
  loan: { label: "Loan from the parent (ECB)", href: "/parent-company-loan-ecb-india" },
  demat: { label: "Demat of shares", href: "/demat-shares-indian-subsidiary" },
  lut: { label: "GST on exports and refunds", href: "/gst-lut-export-refund-india" },
  iec: { label: "Import export code", href: "/import-export-code-india" },
  secondment: { label: "Seconded staff: GST and tax", href: "/secondment-to-india-gst-tax" },
  poem: { label: "Place of effective management", href: "/place-of-effective-management-india" },
  internal: { label: "Internal audit", href: "/internal-audit-india" },
  trademark: { label: "Trademark registration", href: "/trademark-registration-india" },
  merger: { label: "Merging group companies", href: "/merger-of-indian-group-companies" },
  dt_hub: { label: "All countries compared", href: "/global-vat-gst-registration-ai-saas" },
  dt_in: { label: "OIDAR GST in India", href: "/oidar-gst-registration-india" },
  dt_eu: { label: "EU VAT and OSS", href: "/eu-vat-oss-registration-non-eu-saas" },
  dt_uk: { label: "UK VAT", href: "/uk-vat-registration-saas-digital-services" },
  dt_au: { label: "Australia GST", href: "/australia-gst-registration-digital-services" },
  dt_sg: { label: "Singapore GST", href: "/singapore-gst-registration-overseas-vendor" },
  dt_jp: { label: "Japan consumption tax", href: "/japan-consumption-tax-registration-saas" },
  dt_ca: { label: "Canada GST/HST", href: "/canada-gst-hst-registration-digital-services" },
  dt_ae: { label: "UAE VAT", href: "/uae-vat-registration-digital-services" },
  uniproasia: { label: "Partner for Hong Kong, Singapore and China: UniproAsia", href: "/partners/uniproasia" },
}
const CITIES = [
  { label: "Bengaluru", href: "/company-registration-in-bengaluru" },
  { label: "Gurugram", href: "/company-registration-in-gurugram" },
  { label: "Mumbai", href: "/company-registration-in-mumbai" },
  { label: "Pune", href: "/company-registration-in-pune" },
  { label: "Delhi", href: "/company-registration-in-delhi" },
  { label: "Noida", href: "/company-registration-in-noida" },
  { label: "Hyderabad", href: "/company-registration-in-hyderabad" },
  { label: "Chennai", href: "/company-registration-in-chennai" },
]
const HUB_EXTRA: Record<string, string[]> = {
  "/china-to-india": ["pn3", "uniproasia"],
  "/hong-kong-to-india": ["pn3", "uniproasia"],
  "/singapore-to-india": ["uniproasia"],
  "/germany-to-india": ["europe", "manufacturing"],
  "/spain-to-india": ["europe"],
  "/japan-to-india": ["manufacturing"],
  "/uae-to-india": ["uaeDocs", "uaeTax", "nri"],
  "/netherlands-to-india": ["europe"],
  "/france-to-india": ["europe", "manufacturing"],
  "/canada-to-india": ["nri"],
  "/south-korea-to-india": ["manufacturing", "jv"],
  "/switzerland-to-india": ["europe", "manufacturing"],
  "/europe-to-india": ["manufacturing"],
  "/taiwan-to-india": ["pn3", "manufacturing"],
  "/austria-to-india": ["europe", "manufacturing"],
  "/italy-to-india": ["europe", "manufacturing", "jv"],
  "/belgium-to-india": ["europe"],
  "/ireland-to-india": ["europe"],
  "/sweden-to-india": ["europe", "esop"],
  "/denmark-to-india": ["europe", "manufacturing"],
  "/norway-to-india": ["europe"],
  "/finland-to-india": ["europe"],
  "/poland-to-india": ["europe", "manufacturing"],
  "/israel-to-india": ["jv", "esop"],
  "/new-zealand-to-india": ["nri"],
  "/malaysia-to-india": ["pn3", "nri"],
  "/saudi-arabia-to-india": ["jv", "uae"],
  "/usa-to-india": ["nri"],
  "/uk-to-india": ["europe"],
}
const BY_SERVICE: Record<string, string[]> = {
  subsidiary: ["registration", "incorporation", "consultants", "cost", "documents", "bank"],
  fema: ["fcgpr", "fla", "loan", "compounding", "acquire", "capital", "valuation", "funding", "own"],
  tax: ["taxes", "wht", "lut", "poem", "iec", "esop", "valuation", "running"],
  payroll: ["hiring", "secondment", "noentity", "benefits", "labour", "ending"],
  accounting: ["outsource", "audit", "internal", "running", "switch", "taxes", "cost"],
  secretarial: ["demat", "trademark", "merger", "office", "nominee", "director", "switch", "close"],
  gcc: ["hiring", "benefits", "labour"],
  digitaltax: ["dt_hub", "dt_in", "dt_eu", "dt_uk", "dt_au", "dt_sg", "dt_jp", "dt_ca", "dt_ae"],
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
                {["registration", "strategy", "incorporation", "pvt", "foreignReg", "llp", "consultants", "name", "setup", "cost", "time", "documents", "compare", "own", "capital", "bank", "running", "director", "hiring", "benefits", "labour", "acquire", "wht", "loan", "iec", "trademark", ...(HUB_EXTRA[path] || [])].map((k) => (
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
            {service.key === "digitaltax" ? "Other places:" : "Planning:"}{" "}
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
