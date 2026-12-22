import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Quebec QST for Foreign SaaS and AI: Specified Registration" },
  description: "Foreign SaaS and AI sellers register for Quebec QST at 9.975% above C$30,000 of consumer sales. Specified registration, GST on top and quarterly dates.",
  alternates: { canonical: "https://www.theaucorp.com/quebec-qst-registration-digital-services" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Quebec%20QST%20for%20Foreign%20SaaS%20and%20AI%3A%20Specified%20Registration", width: 1200, height: 630, alt: "Quebec QST for Foreign SaaS and AI: Specified Registration" }],
    siteName: "AU Corporate",
    title: "Quebec QST for Foreign SaaS and AI: Specified Registration",
    description: "Foreign SaaS and AI sellers register for Quebec QST at 9.975% above C$30,000 of consumer sales. Specified registration, GST on top and quarterly dates.",
    url: "https://www.theaucorp.com/quebec-qst-registration-digital-services",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Quebec QST for Foreign SaaS and AI: Specified Registration", description: "Foreign SaaS and AI sellers register for Quebec QST at 9.975% above C$30,000 of consumer sales. Specified registration, GST on top and quarterly dates." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
