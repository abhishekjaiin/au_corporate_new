import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Company Registration in India: Process, Cost, Documents 2026" },
  description: "How company registration in India works for foreign companies, NRIs and founders: five company types compared, seven steps, documents, fees and timeline.",
  alternates: { canonical: "https://www.theaucorp.com/company-registration-in-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Company%20Registration%20in%20India%3A%20Process%2C%20Cost%2C%20Documents%202026", width: 1200, height: 630, alt: "Company Registration in India: Process, Cost, Documents 2026" }],
    siteName: "AU Corporate",
    title: "Company Registration in India: Process, Cost, Documents 2026",
    description: "How company registration in India works for foreign companies, NRIs and founders: five company types compared, seven steps, documents, fees and timeline.",
    url: "https://www.theaucorp.com/company-registration-in-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Company Registration in India: Process, Cost, Documents 2026", description: "How company registration in India works for foreign companies, NRIs and founders: five company types compared, seven steps, documents, fees and timeline." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
