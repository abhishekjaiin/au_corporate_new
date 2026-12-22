import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Australia GST for Overseas SaaS, AI and Digital Sellers" },
  description: "Overseas SaaS and AI sellers must register for Australian GST above A$75,000. Simplified or standard registration, the ABN rule, quarterly dates, examples.",
  alternates: { canonical: "https://www.theaucorp.com/australia-gst-registration-digital-services" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Australia%20GST%20for%20Overseas%20SaaS%2C%20AI%20and%20Digital%20Sellers", width: 1200, height: 630, alt: "Australia GST for Overseas SaaS, AI and Digital Sellers" }],
    siteName: "AU Corporate",
    title: "Australia GST for Overseas SaaS, AI and Digital Sellers",
    description: "Overseas SaaS and AI sellers must register for Australian GST above A$75,000. Simplified or standard registration, the ABN rule, quarterly dates, examples.",
    url: "https://www.theaucorp.com/australia-gst-registration-digital-services",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Australia GST for Overseas SaaS, AI and Digital Sellers", description: "Overseas SaaS and AI sellers must register for Australian GST above A$75,000. Simplified or standard registration, the ABN rule, quarterly dates, examples." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
