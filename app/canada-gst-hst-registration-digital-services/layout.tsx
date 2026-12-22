import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Canada GST/HST for Foreign SaaS and AI: Rates by Province" },
  description: "Foreign SaaS and AI sellers register for Canada GST/HST above C$30,000 of consumer sales. Rates by province, simplified filing and four provincial taxes.",
  alternates: { canonical: "https://www.theaucorp.com/canada-gst-hst-registration-digital-services" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Canada%20GST%2FHST%20for%20Foreign%20SaaS%20and%20AI%3A%20Rates%20by%20Province", width: 1200, height: 630, alt: "Canada GST/HST for Foreign SaaS and AI: Rates by Province" }],
    siteName: "AU Corporate",
    title: "Canada GST/HST for Foreign SaaS and AI: Rates by Province",
    description: "Foreign SaaS and AI sellers register for Canada GST/HST above C$30,000 of consumer sales. Rates by province, simplified filing and four provincial taxes.",
    url: "https://www.theaucorp.com/canada-gst-hst-registration-digital-services",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Canada GST/HST for Foreign SaaS and AI: Rates by Province", description: "Foreign SaaS and AI sellers register for Canada GST/HST above C$30,000 of consumer sales. Rates by province, simplified filing and four provincial taxes." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
