import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Turkey VAT for Foreign SaaS, AI and Digital Services" },
  description: "Turkey charges 20% VAT on foreign digital services from the first consumer sale. Online registration, monthly VAT Return No. 3 and the Digital Services Tax.",
  alternates: { canonical: "https://www.theaucorp.com/turkey-vat-registration-digital-services" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Turkey%20VAT%20for%20Foreign%20SaaS%2C%20AI%20and%20Digital%20Services", width: 1200, height: 630, alt: "Turkey VAT for Foreign SaaS, AI and Digital Services" }],
    siteName: "AU Corporate",
    title: "Turkey VAT for Foreign SaaS, AI and Digital Services",
    description: "Turkey charges 20% VAT on foreign digital services from the first consumer sale. Online registration, monthly VAT Return No. 3 and the Digital Services Tax.",
    url: "https://www.theaucorp.com/turkey-vat-registration-digital-services",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Turkey VAT for Foreign SaaS, AI and Digital Services", description: "Turkey charges 20% VAT on foreign digital services from the first consumer sale. Online registration, monthly VAT Return No. 3 and the Digital Services Tax." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
