import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Global VAT and GST Registration for AI and SaaS Companies" },
  description: "Where an AI or SaaS company must register for VAT, GST or sales tax abroad: rates, limits, B2B rules and return dates for 16 places and the EU, compared.",
  alternates: { canonical: "https://www.theaucorp.com/global-vat-gst-registration-ai-saas" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Global%20VAT%20and%20GST%20Registration%20for%20AI%20and%20SaaS%20Companies", width: 1200, height: 630, alt: "Global VAT and GST Registration for AI and SaaS Companies" }],
    siteName: "AU Corporate",
    title: "Global VAT and GST Registration for AI and SaaS Companies",
    description: "Where an AI or SaaS company must register for VAT, GST or sales tax abroad: rates, limits, B2B rules and return dates for 16 places and the EU, compared.",
    url: "https://www.theaucorp.com/global-vat-gst-registration-ai-saas",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Global VAT and GST Registration for AI and SaaS Companies", description: "Where an AI or SaaS company must register for VAT, GST or sales tax abroad: rates, limits, B2B rules and return dates for 16 places and the EU, compared." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
