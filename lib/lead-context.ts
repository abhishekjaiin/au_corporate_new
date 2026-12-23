import { guideServiceFor, type GuideServiceKey } from "@/lib/guides/guide-services"

/** Options for the enquiry form's "What do you need?" field. */
export const LEAD_NEEDS = [
  "Set up an Indian subsidiary",
  "Branch, liaison or project office",
  "Accounting, tax and compliance for an existing Indian entity",
  "FEMA / RBI filings, or fixing a missed filing",
  "Payroll, EOR or expat staff",
  "GCC / captive centre setup",
  "OIDAR GST registration",
  "VAT, GST or sales tax registration in other countries",
  "Something else",
] as const

export const LEAD_TIMELINES = ["As soon as possible", "Within 1 to 3 months", "In 3 to 6 months", "Just researching for now"] as const

const COUNTRY_BY_PREFIX: Record<string, string> = {
  de: "Germany",
  es: "Spain",
  "usa-to-india": "USA",
  "uk-to-india": "United Kingdom",
  "australia-to-india": "Australia",
  "japan-to-india": "Japan",
  "singapore-to-india": "Singapore",
  "germany-to-india": "Germany",
  "china-to-india": "China",
  "hong-kong-to-india": "Hong Kong",
  "russia-to-india": "Russia",
  "spain-to-india": "Spain",
  "uae-to-india": "United Arab Emirates",
  "netherlands-to-india": "Netherlands",
  "france-to-india": "France",
  "canada-to-india": "Canada",
  "south-korea-to-india": "South Korea",
  "switzerland-to-india": "Switzerland",
  "taiwan-to-india": "Taiwan",
  "austria-to-india": "Austria",
  "italy-to-india": "Italy",
  "belgium-to-india": "Belgium",
  "ireland-to-india": "Ireland",
  "sweden-to-india": "Sweden",
  "denmark-to-india": "Denmark",
  "norway-to-india": "Norway",
  "finland-to-india": "Finland",
  "poland-to-india": "Poland",
  "israel-to-india": "Israel",
  "new-zealand-to-india": "New Zealand",
  "malaysia-to-india": "Malaysia",
  "saudi-arabia-to-india": "Saudi Arabia",
  ja: "Japan",
}

const NEED_BY_GUIDE_SERVICE: Record<GuideServiceKey, (typeof LEAD_NEEDS)[number]> = {
  subsidiary: LEAD_NEEDS[0],
  fema: LEAD_NEEDS[3],
  tax: LEAD_NEEDS[2],
  payroll: LEAD_NEEDS[4],
  accounting: LEAD_NEEDS[2],
  secretarial: LEAD_NEEDS[2],
  gcc: LEAD_NEEDS[5],
  digitaltax: LEAD_NEEDS[7],
}

/** Planning pages whose need can't be read from the words in the URL. */
const PLANNING_NEEDS: Record<string, (typeof LEAD_NEEDS)[number]> = {
  "documents-required-to-register-subsidiary-in-india": LEAD_NEEDS[0],
  "global-vat-gst-registration-ai-saas": LEAD_NEEDS[7],
  "japan-consumption-tax-registration-saas": LEAD_NEEDS[7],
  "korea-vat-registration-digital-services": LEAD_NEEDS[7],
  "australia-gst-registration-digital-services": LEAD_NEEDS[7],
  "uk-vat-registration-saas-digital-services": LEAD_NEEDS[7],
  "singapore-gst-registration-overseas-vendor": LEAD_NEEDS[7],
  "uae-vat-registration-digital-services": LEAD_NEEDS[7],
  "saudi-arabia-vat-registration-digital-services": LEAD_NEEDS[7],
  "bahrain-vat-registration-digital-services": LEAD_NEEDS[7],
  "oman-vat-registration-digital-services": LEAD_NEEDS[7],
  "turkey-vat-registration-digital-services": LEAD_NEEDS[7],
  "canada-gst-hst-registration-digital-services": LEAD_NEEDS[7],
  "quebec-qst-registration-digital-services": LEAD_NEEDS[7],
  "british-columbia-pst-registration-saas": LEAD_NEEDS[7],
  "saskatchewan-pst-registration-saas": LEAD_NEEDS[7],
  "manitoba-rst-registration-saas": LEAD_NEEDS[7],
  "eu-vat-oss-registration-non-eu-saas": LEAD_NEEDS[7],
  "india-withholding-tax-dtaa-rates": LEAD_NEEDS[2],
  "statutory-audit-indian-subsidiary": LEAD_NEEDS[2],
  "accounting-outsourcing-india": LEAD_NEEDS[2],
  "acquire-indian-company": LEAD_NEEDS[8],
  "fla-return-filing": LEAD_NEEDS[3],
  "fema-compounding-late-filing": LEAD_NEEDS[3],
  "parent-company-loan-ecb-india": LEAD_NEEDS[3],
  "demat-shares-indian-subsidiary": LEAD_NEEDS[2],
  "gst-lut-export-refund-india": LEAD_NEEDS[2],
  "import-export-code-india": LEAD_NEEDS[2],
  "secondment-to-india-gst-tax": LEAD_NEEDS[4],
  "place-of-effective-management-india": LEAD_NEEDS[2],
  "internal-audit-india": LEAD_NEEDS[2],
  "trademark-registration-india": LEAD_NEEDS[8],
  "merger-of-indian-group-companies": LEAD_NEEDS[8],
  "company-registration-in-india": LEAD_NEEDS[0],
  "company-incorporation-in-india": LEAD_NEEDS[0],
  "company-registration-consultants-india": LEAD_NEEDS[0],
  "private-limited-company-registration": LEAD_NEEDS[0],
  "foreign-company-registration-in-india": LEAD_NEEDS[0],
  "llp-registration-in-india": LEAD_NEEDS[0],
  "company-name-registration-india": LEAD_NEEDS[0],
  "business-setup-in-india": LEAD_NEEDS[0],
  "india-entry-strategy": LEAD_NEEDS[0],
  "company-registration-in-delhi": LEAD_NEEDS[0],
  "company-registration-in-noida": LEAD_NEEDS[0],
  "company-registration-in-hyderabad": LEAD_NEEDS[0],
  "company-registration-in-chennai": LEAD_NEEDS[0],
  "annual-cost-of-running-a-subsidiary-in-india": LEAD_NEEDS[2],
  "bank-account-for-indian-subsidiary": LEAD_NEEDS[0],
  "registered-office-service-india": LEAD_NEEDS[2],
  "share-capital-for-indian-subsidiary": LEAD_NEEDS[3],
  "fc-gpr-filing": LEAD_NEEDS[3],
  "subsidiary-vs-branch-vs-liaison-office-vs-llp": LEAD_NEEDS[0],
  "how-to-close-an-indian-subsidiary": LEAD_NEEDS[2],
  "switch-compliance-provider-india": LEAD_NEEDS[2],
  "hire-employees-in-india-without-a-company": LEAD_NEEDS[4],
  "taxes-for-indian-subsidiary": LEAD_NEEDS[2],
  "joint-venture-company-in-india": LEAD_NEEDS[0],
  "nominee-shareholder-india": LEAD_NEEDS[2],
  "terminating-employees-in-india": LEAD_NEEDS[4],
}

function topSegment(pathname: string) {
  return pathname.replace(/^\/blog/, "").split("/").filter(Boolean)[0] ?? ""
}

/** Country to prefill, from a country guide URL. Empty when the page is not country-specific. */
export function countryFromPath(pathname: string): string {
  return COUNTRY_BY_PREFIX[topSegment(pathname)] ?? ""
}

/** Need to preselect, from the page the visitor is on. Empty when it can't be inferred. */
export function needFromPath(pathname: string): string {
  const top = topSegment(pathname)
  if (COUNTRY_BY_PREFIX[top]) return NEED_BY_GUIDE_SERVICE[guideServiceFor(pathname).key]
  if (top === "india-subsidiary-registration") return LEAD_NEEDS[0]
  if (PLANNING_NEEDS[top]) return PLANNING_NEEDS[top]
  if (/^(branch|liaison|project)-office-registration$/.test(top)) return LEAD_NEEDS[1]
  if (/fema-rbi-compliance$/.test(top)) return LEAD_NEEDS[3]
  if (/payroll/.test(top)) return LEAD_NEEDS[4]
  if (top === "gcc-setup-india") return LEAD_NEEDS[5]
  if (top === "oidar-gst-registration-india") return LEAD_NEEDS[6]
  if (/accounting|tax|secretarial|roc-compliance|audit/.test(top)) return LEAD_NEEDS[2]
  return ""
}

type GtagParams = Record<string, string | number | undefined>

/** Sends a GA4 event through the gtag.js tag loaded in app/layout.tsx; a no-op if it hasn't loaded. */
export function trackEvent(name: string, params: GtagParams = {}) {
  if (typeof window === "undefined") return
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
  if (typeof gtag === "function") gtag("event", name, params)
}
