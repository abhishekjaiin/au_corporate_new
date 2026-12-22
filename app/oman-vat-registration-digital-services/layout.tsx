import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Oman VAT for Foreign SaaS, AI and Online Service Sellers" },
  description: "Foreign SaaS and AI sellers must register for 5% Oman VAT when they sell to consumers. What the Oman Tax Authority's e-commerce guide says, step by step.",
  alternates: { canonical: "https://www.theaucorp.com/oman-vat-registration-digital-services" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Oman%20VAT%20for%20Foreign%20SaaS%2C%20AI%20and%20Online%20Service%20Sellers", width: 1200, height: 630, alt: "Oman VAT for Foreign SaaS, AI and Online Service Sellers" }],
    siteName: "AU Corporate",
    title: "Oman VAT for Foreign SaaS, AI and Online Service Sellers",
    description: "Foreign SaaS and AI sellers must register for 5% Oman VAT when they sell to consumers. What the Oman Tax Authority's e-commerce guide says, step by step.",
    url: "https://www.theaucorp.com/oman-vat-registration-digital-services",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Oman VAT for Foreign SaaS, AI and Online Service Sellers", description: "Foreign SaaS and AI sellers must register for 5% Oman VAT when they sell to consumers. What the Oman Tax Authority's e-commerce guide says, step by step." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
