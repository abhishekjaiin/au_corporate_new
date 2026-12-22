import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Company Incorporation in India: SPICe+ Forms, Step by Step" },
  description: "Company incorporation in India explained form by form: digital signatures, SPICe+ Part A and B, MOA, AOA, AGILE-PRO-S, the certificate, and why filings fail.",
  alternates: { canonical: "https://www.theaucorp.com/company-incorporation-in-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Company%20Incorporation%20in%20India%3A%20SPICe%2B%20Forms%2C%20Step%20by%20Step", width: 1200, height: 630, alt: "Company Incorporation in India: SPICe+ Forms, Step by Step" }],
    siteName: "AU Corporate",
    title: "Company Incorporation in India: SPICe+ Forms, Step by Step",
    description: "Company incorporation in India explained form by form: digital signatures, SPICe+ Part A and B, MOA, AOA, AGILE-PRO-S, the certificate, and why filings fail.",
    url: "https://www.theaucorp.com/company-incorporation-in-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Company Incorporation in India: SPICe+ Forms, Step by Step", description: "Company incorporation in India explained form by form: digital signatures, SPICe+ Part A and B, MOA, AOA, AGILE-PRO-S, the certificate, and why filings fail." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
