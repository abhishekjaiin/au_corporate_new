import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Company Registration in Pune for Engineering Companies" },
  description: "Company registration in Pune for engineering groups: one company for a design centre and a plant, MIDC land, the shops law, staff thresholds and the steps.",
  alternates: { canonical: "https://www.theaucorp.com/company-registration-in-pune" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Company%20Registration%20in%20Pune%20for%20Engineering%20Companies", width: 1200, height: 630, alt: "Company Registration in Pune for Engineering Companies" }],
    siteName: "AU Corporate",
    title: "Company Registration in Pune for Engineering Companies",
    description: "Company registration in Pune for engineering groups: one company for a design centre and a plant, MIDC land, the shops law, staff thresholds and the steps.",
    url: "https://www.theaucorp.com/company-registration-in-pune",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Company Registration in Pune for Engineering Companies", description: "Company registration in Pune for engineering groups: one company for a design centre and a plant, MIDC land, the shops law, staff thresholds and the steps." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
