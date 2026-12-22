import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "UAE and Dubai VAT for Foreign SaaS and AI Companies" },
  description: "A foreign SaaS or AI company selling to consumers in Dubai or elsewhere in the UAE must register for 5% VAT, whatever its sales. Steps, dates and B2B rules.",
  alternates: { canonical: "https://www.theaucorp.com/uae-vat-registration-digital-services" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=UAE%20and%20Dubai%20VAT%20for%20Foreign%20SaaS%20and%20AI%20Companies", width: 1200, height: 630, alt: "UAE and Dubai VAT for Foreign SaaS and AI Companies" }],
    siteName: "AU Corporate",
    title: "UAE and Dubai VAT for Foreign SaaS and AI Companies",
    description: "A foreign SaaS or AI company selling to consumers in Dubai or elsewhere in the UAE must register for 5% VAT, whatever its sales. Steps, dates and B2B rules.",
    url: "https://www.theaucorp.com/uae-vat-registration-digital-services",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "UAE and Dubai VAT for Foreign SaaS and AI Companies", description: "A foreign SaaS or AI company selling to consumers in Dubai or elsewhere in the UAE must register for 5% VAT, whatever its sales. Steps, dates and B2B rules." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
