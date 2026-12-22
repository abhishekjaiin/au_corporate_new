import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "EU VAT and Non-Union OSS for Non-EU SaaS and AI Companies" },
  description: "A non-EU SaaS or AI company owes VAT from its first EU consumer sale. Use one non-Union OSS registration for 27 countries. Rates, dates and B2B rules.",
  alternates: { canonical: "https://www.theaucorp.com/eu-vat-oss-registration-non-eu-saas" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=EU%20VAT%20and%20Non-Union%20OSS%20for%20Non-EU%20SaaS%20and%20AI%20Companies", width: 1200, height: 630, alt: "EU VAT and Non-Union OSS for Non-EU SaaS and AI Companies" }],
    siteName: "AU Corporate",
    title: "EU VAT and Non-Union OSS for Non-EU SaaS and AI Companies",
    description: "A non-EU SaaS or AI company owes VAT from its first EU consumer sale. Use one non-Union OSS registration for 27 countries. Rates, dates and B2B rules.",
    url: "https://www.theaucorp.com/eu-vat-oss-registration-non-eu-saas",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "EU VAT and Non-Union OSS for Non-EU SaaS and AI Companies", description: "A non-EU SaaS or AI company owes VAT from its first EU consumer sale. Use one non-Union OSS registration for 27 countries. Rates, dates and B2B rules." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
