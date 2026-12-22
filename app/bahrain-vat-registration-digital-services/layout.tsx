import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Bahrain VAT for Foreign SaaS, AI and Digital Sellers" },
  description: "Bahrain charges 10% VAT on foreign digital services to consumers. When a non-resident registers with the NBR, the 30-day rule and what a tiny market costs.",
  alternates: { canonical: "https://www.theaucorp.com/bahrain-vat-registration-digital-services" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Bahrain%20VAT%20for%20Foreign%20SaaS%2C%20AI%20and%20Digital%20Sellers", width: 1200, height: 630, alt: "Bahrain VAT for Foreign SaaS, AI and Digital Sellers" }],
    siteName: "AU Corporate",
    title: "Bahrain VAT for Foreign SaaS, AI and Digital Sellers",
    description: "Bahrain charges 10% VAT on foreign digital services to consumers. When a non-resident registers with the NBR, the 30-day rule and what a tiny market costs.",
    url: "https://www.theaucorp.com/bahrain-vat-registration-digital-services",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Bahrain VAT for Foreign SaaS, AI and Digital Sellers", description: "Bahrain charges 10% VAT on foreign digital services to consumers. When a non-resident registers with the NBR, the 30-day rule and what a tiny market costs." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
