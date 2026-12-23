import { Fragment } from "react"
import { ASSOCIATE_CITIES, MESSAGING, OFFICES, PARTNER_FIRMS } from "@/lib/site"

/*
 * Site footer, rendered on every page.
 *
 * Kept small on purpose: every page's HTML carries the footer twice (once as
 * HTML, once in the RSC payload), and Vercel bills ISR reads per 8 KB served.
 * So the footer uses
 *   - plain <a> links instead of next/link: no client-component reference per
 *     link in the payload, and a footer click loads the cached HTML page
 *     instead of a separate RSC request;
 *   - short "ft-*" classes defined in app/globals.css instead of long utility
 *     lists repeated on every link;
 *   - icons as CSS images (".ic"/".ic-m" + ".i-*" in app/globals.css), so
 *     their SVG is downloaded once with the stylesheet, not with every page.
 * Same links, text and look as before.
 */

const indiaEntryLinks = [
  { label: "India Subsidiary Registration", href: "/india-subsidiary-registration" },
  { label: "Branch Office", href: "/branch-office-registration" },
  { label: "GCC Setup in India", href: "/gcc-setup-india" },
  { label: "US Companies", href: "/usa-to-india" },
  { label: "Australian Companies", href: "/australia-to-india" },
  { label: "UK Companies", href: "/uk-to-india" },
  { label: "Japanese Companies", href: "/japan-to-india" },
  { label: "Singapore Companies", href: "/singapore-to-india" },
  { label: "German Companies", href: "/germany-to-india" },
  { label: "Chinese Companies", href: "/china-to-india" },
  { label: "Hong Kong Companies", href: "/hong-kong-to-india" },
  { label: "Russian Companies", href: "/russia-to-india" },
  { label: "Spanish Companies", href: "/spain-to-india" },
  { label: "UAE Companies", href: "/uae-to-india" },
  { label: "Dutch Companies", href: "/netherlands-to-india" },
  { label: "French Companies", href: "/france-to-india" },
  { label: "Swiss Companies", href: "/switzerland-to-india" },
  { label: "Canadian Companies", href: "/canada-to-india" },
  { label: "Korean Companies", href: "/south-korea-to-india" },
  { label: "Taiwanese Companies", href: "/taiwan-to-india" },
  { label: "European Companies", href: "/europe-to-india" },
]

const serviceLinks = [
  { label: "Setup Cost", href: "/cost-of-setting-up-a-subsidiary-in-india" },
  { label: "Annual Running Cost", href: "/annual-cost-of-running-a-subsidiary-in-india" },
  { label: "OIDAR GST for AI & SaaS", href: "/oidar-gst-registration-india" },
  { label: "Compliance Calendar", href: "/compliance-calendar" },
  { label: "Case Studies", href: "/case-studies" },
]

const companyLinks = [
  { label: "About AU Corporate", href: "/about" },
  { label: "Guides", href: "/blog" },
  { label: "Feeds", href: "/feeds" },
  { label: "Insights", href: "/insights" },
  { label: "Partner – UniproAsia", href: "/partners/uniproasia" },
  { label: "Partner – Nihon-bashi", href: "/partners/nihon-bashi" },
  { label: "Careers", href: "/career" },
  { label: "Contact", href: "/contact" },
  { label: "Free Consultation", href: "/free-consultation" },
]

/* Registration pages, then compliance pages for each foreign entity type. Linked site-wide so search
   engines can reach every one of them from any page. */
const complianceGroups = [
  {
    title: "Company Registration",
    links: [
      { label: "Company Registration in India", href: "/company-registration-in-india" },
      { label: "Company Incorporation", href: "/company-incorporation-in-india" },
      { label: "Registration Consultants", href: "/company-registration-consultants-india" },
      { label: "Private Limited Company", href: "/private-limited-company-registration" },
      { label: "Foreign Company Registration", href: "/foreign-company-registration-in-india" },
      { label: "LLP Registration", href: "/llp-registration-in-india" },
      { label: "Company Name Check", href: "/company-name-registration-india" },
      { label: "Business Setup", href: "/business-setup-in-india" },
      { label: "India Entry Strategy", href: "/india-entry-strategy" },
    ],
  },
  {
    title: "Registration by City",
    links: [
      { label: "Delhi", href: "/company-registration-in-delhi" },
      { label: "Gurugram", href: "/company-registration-in-gurugram" },
      { label: "Noida", href: "/company-registration-in-noida" },
      { label: "Mumbai", href: "/company-registration-in-mumbai" },
      { label: "Pune", href: "/company-registration-in-pune" },
      { label: "Bengaluru", href: "/company-registration-in-bengaluru" },
      { label: "Hyderabad", href: "/company-registration-in-hyderabad" },
      { label: "Chennai", href: "/company-registration-in-chennai" },
    ],
  },
  {
    title: "Subsidiary Compliance",
    links: [
      { label: "Accounting, Reporting & Audit", href: "/accounting-reporting-audit-support" },
      { label: "FEMA & RBI Compliance", href: "/fema-rbi-compliance" },
      { label: "Corporate Tax, GST & TP", href: "/corporate-tax-gst-transfer-pricing" },
      { label: "Secretarial & ROC", href: "/secretarial-roc-compliance" },
      { label: "Payroll & Expat Services", href: "/payroll-expat-services" },
      { label: "Compliance Calendar", href: "/compliance-calendar" },
    ],
  },
  {
    title: "Tax and Audit",
    links: [
      { label: "Withholding tax and treaty rates", href: "/india-withholding-tax-dtaa-rates" },
      { label: "Statutory audit", href: "/statutory-audit-indian-subsidiary" },
      { label: "Outsourced accounting", href: "/accounting-outsourcing-india" },
      { label: "GST on exports and refunds", href: "/gst-lut-export-refund-india" },
      { label: "Import export code", href: "/import-export-code-india" },
      { label: "Seconded staff: GST and tax", href: "/secondment-to-india-gst-tax" },
      { label: "Place of effective management", href: "/place-of-effective-management-india" },
      { label: "Internal audit", href: "/internal-audit-india" },
    ],
  },
  {
    title: "Shares, Loans and RBI",
    links: [
      { label: "Buying an Indian company", href: "/acquire-indian-company" },
      { label: "FLA return", href: "/fla-return-filing" },
      { label: "Late filings and compounding", href: "/fema-compounding-late-filing" },
      { label: "Loan from the parent (ECB)", href: "/parent-company-loan-ecb-india" },
      { label: "Demat of shares", href: "/demat-shares-indian-subsidiary" },
      { label: "Trademark registration", href: "/trademark-registration-india" },
      { label: "Merging group companies", href: "/merger-of-indian-group-companies" },
    ],
  },
  {
    title: "More Parent Countries",
    links: [
      { label: "Austria", href: "/austria-to-india" },
      { label: "Italy", href: "/italy-to-india" },
      { label: "Belgium", href: "/belgium-to-india" },
      { label: "Ireland", href: "/ireland-to-india" },
      { label: "Sweden", href: "/sweden-to-india" },
      { label: "Denmark", href: "/denmark-to-india" },
      { label: "Norway", href: "/norway-to-india" },
      { label: "Finland", href: "/finland-to-india" },
      { label: "Poland", href: "/poland-to-india" },
      { label: "Israel", href: "/israel-to-india" },
      { label: "New Zealand", href: "/new-zealand-to-india" },
      { label: "Malaysia", href: "/malaysia-to-india" },
      { label: "Saudi Arabia", href: "/saudi-arabia-to-india" },
    ],
  },
  {
    title: "Digital Tax for AI and SaaS",
    links: [
      { label: "All countries", href: "/global-vat-gst-registration-ai-saas" },
      { label: "India OIDAR GST", href: "/oidar-gst-registration-india" },
      { label: "Japan JCT", href: "/japan-consumption-tax-registration-saas" },
      { label: "South Korea VAT", href: "/korea-vat-registration-digital-services" },
      { label: "Australia GST", href: "/australia-gst-registration-digital-services" },
      { label: "UK VAT", href: "/uk-vat-registration-saas-digital-services" },
      { label: "Singapore GST", href: "/singapore-gst-registration-overseas-vendor" },
      { label: "UAE VAT", href: "/uae-vat-registration-digital-services" },
      { label: "Saudi Arabia VAT", href: "/saudi-arabia-vat-registration-digital-services" },
      { label: "Bahrain VAT", href: "/bahrain-vat-registration-digital-services" },
      { label: "Oman VAT", href: "/oman-vat-registration-digital-services" },
      { label: "Turkey VAT", href: "/turkey-vat-registration-digital-services" },
      { label: "Canada GST/HST", href: "/canada-gst-hst-registration-digital-services" },
      { label: "Quebec QST", href: "/quebec-qst-registration-digital-services" },
      { label: "British Columbia PST", href: "/british-columbia-pst-registration-saas" },
      { label: "Saskatchewan PST", href: "/saskatchewan-pst-registration-saas" },
      { label: "Manitoba RST", href: "/manitoba-rst-registration-saas" },
      { label: "EU VAT and OSS", href: "/eu-vat-oss-registration-non-eu-saas" },
    ],
  },
  {
    title: "Branch Office",
    links: [
      { label: "FEMA & RBI Compliance", href: "/branch-office-fema-rbi-compliance" },
      { label: "Tax, GST & TP", href: "/branch-office-tax-gst-transfer-pricing" },
      { label: "Accounting & Audit", href: "/branch-office-accounting-audit" },
      { label: "Payroll Compliance", href: "/branch-office-payroll-compliance" },
      { label: "ROC Compliance", href: "/foreign-company-roc-compliance" },
    ],
  },
  {
    title: "Liaison Office",
    links: [
      { label: "Liaison Office Registration", href: "/liaison-office-registration" },
      { label: "FEMA & RBI Compliance", href: "/liaison-office-fema-rbi-compliance" },
      { label: "Tax Compliance", href: "/liaison-office-tax-compliance" },
      { label: "Accounting & Audit", href: "/liaison-office-accounting-audit" },
      { label: "Payroll Compliance", href: "/liaison-office-payroll-compliance" },
    ],
  },
  {
    title: "Project Office",
    links: [
      { label: "Project Office Registration", href: "/project-office-registration" },
      { label: "FEMA & RBI Compliance", href: "/project-office-fema-rbi-compliance" },
      { label: "Tax, GST & TP", href: "/project-office-tax-gst-transfer-pricing" },
      { label: "Accounting & Audit", href: "/project-office-accounting-audit" },
      { label: "Payroll Compliance", href: "/project-office-payroll-compliance" },
    ],
  },
]

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="ft-h">{title}</h3>
      <ul className="ft-l">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const MSG_ICON: Record<(typeof MESSAGING)[number]["label"], string> = {
  WhatsApp: "i-wa",
  Botim: "i-botim",
  imo: "i-imo",
  DingTalk: "i-ding",
}

const EXT = { target: "_blank", rel: "noopener noreferrer nofollow" } as const

export function Footer() {
  return (
    <footer className="ft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 sm:gap-12">

          {/* BRAND */}
          <div className="sm:col-span-2 lg:col-span-1">

            <a href="/" className="flex flex-col mb-4">
              <span translate="no" className="text-xl sm:text-2xl font-bold tracking-wide text-gold-dark">
                AU Corporate<span className="align-super text-xs">&reg;</span>
              </span>

              <span className="text-[10px] sm:text-[11px] text-[#081a42] tracking-[0.25em] uppercase font-medium">
                Growing Together
              </span>
            </a>

            <p className="text-gray-600 text-sm leading-relaxed mb-5">
              Supporting global businesses in establishing and operating in India through expert compliance, taxation, accounting and payroll services.
            </p>

            <div className="ft-s">
              <a href="https://www.facebook.com/profile.php?id=61593816719018" {...EXT} aria-label="Visit AU Corporate Facebook Page">
                <i className="ic i-fb" />
                <span>Facebook</span>
              </a>

              <a href="https://www.linkedin.com/company/aucorporate/" {...EXT} aria-label="Visit AU Corporate LinkedIn Page">
                <i className="ic i-li" />
                <span>LinkedIn</span>
              </a>

              <a href="https://www.instagram.com/aucorporate/" {...EXT} aria-label="Visit AU Corporate Instagram Page">
                <i className="ic i-ig" />
                <span>Instagram</span>
              </a>
            </div>

          </div>

          <LinkColumn title="India Entry" links={indiaEntryLinks} />
          <LinkColumn title="Services" links={serviceLinks} />
          <LinkColumn title="Company" links={companyLinks} />

          {/* CONTACT */}
          <div>
            <h3 className="ft-h">Contact</h3>

            <div className="ft-c">

              <div>
                <i className="ic i-mail" />
                <a href="mailto:partner@theaucorp.com" aria-label="Email AU Corporate at partner@theaucorp.com" className="break-all">
                  partner@theaucorp.com
                </a>
              </div>

              <div>
                <i className="ic i-phone" />
                <a href="tel:+919999010513" aria-label="Call AU Corporate at +91-9999010513">
                  +91-9999010513
                </a>
              </div>

              <div>
                <i className="ic i-pin" />
                <span>{OFFICES.newDelhi.lines}</span>
              </div>

              <div className="ft-m">
                <p>Message us</p>
                <div>
                  {MESSAGING.map((m) => (
                    <a
                      key={m.label}
                      href={m.href}
                      title={m.label}
                      aria-label={`Message AU Corporate on ${m.label}`}
                      {...(m.href.startsWith("http") ? EXT : {})}
                    >
                      <i className={`ic-m ${MSG_ICON[m.label]}`} />
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* COMPLIANCE BY ENTITY TYPE */}
        <div className="ft-x">
          {complianceGroups.map((group) => (
            <p key={group.title}>
              <b>{group.title}:</b>
              {group.links.map((link) => (
                <Fragment key={link.href}>
                  {" "}
                  <a href={link.href}>{link.label}</a>
                </Fragment>
              ))}
            </p>
          ))}
          <p>
            <b>Languages:</b> <a href="/de" lang="de">Deutsch</a> <a href="/es" lang="es">Español</a> <a href="/ja" lang="ja">日本語</a>
          </p>
          <p>
            <b>Associates in India:</b> {ASSOCIATE_CITIES.map((c) => c.city).join(", ")}
          </p>
          <p>
            <b>Partner Firms:</b>
            {PARTNER_FIRMS.map((p) => (
              <Fragment key={p.href}>
                {" "}
                <a href={p.href}>{p.name}, {p.location}</a>
              </Fragment>
            ))}
          </p>
        </div>

        {/* BOTTOM BAR */}
        <div className="ft-b">
          <p>© {new Date().getFullYear()} AU Corporate&reg;. All rights reserved.</p>
          <div>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
