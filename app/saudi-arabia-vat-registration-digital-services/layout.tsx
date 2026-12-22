import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Saudi Arabia VAT for Foreign SaaS, AI and App Companies" },
  description: "Saudi Arabia charges 15% VAT on foreign digital services from the first consumer sale. ZATCA registration, 2026 platform rules, B2B sales and price effect.",
  alternates: { canonical: "https://www.theaucorp.com/saudi-arabia-vat-registration-digital-services" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Saudi%20Arabia%20VAT%20for%20Foreign%20SaaS%2C%20AI%20and%20App%20Companies", width: 1200, height: 630, alt: "Saudi Arabia VAT for Foreign SaaS, AI and App Companies" }],
    siteName: "AU Corporate",
    title: "Saudi Arabia VAT for Foreign SaaS, AI and App Companies",
    description: "Saudi Arabia charges 15% VAT on foreign digital services from the first consumer sale. ZATCA registration, 2026 platform rules, B2B sales and price effect.",
    url: "https://www.theaucorp.com/saudi-arabia-vat-registration-digital-services",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Saudi Arabia VAT for Foreign SaaS, AI and App Companies", description: "Saudi Arabia charges 15% VAT on foreign digital services from the first consumer sale. ZATCA registration, 2026 platform rules, B2B sales and price effect." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
