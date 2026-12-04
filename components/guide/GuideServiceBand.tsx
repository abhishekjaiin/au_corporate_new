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
          </div>
        </section>
      </>
    )
  }

  const service = guideServiceFor(path)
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
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link href={service.path} className="inline-block px-5 py-3 rounded-lg font-bold text-sm bg-[#081a42] text-white hover:bg-[#0d2a5c] transition">View Service</Link>
          <InquiryTrigger className="inline-block px-5 py-3 rounded-lg font-bold text-sm border-2 border-[#081a42] text-[#081a42] hover:bg-[#081a42]/5 transition">Get a Fixed Quote</InquiryTrigger>
        </div>
      </div>
    </section>
  )
}
