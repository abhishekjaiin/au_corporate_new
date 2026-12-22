import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "South Korea VAT for Foreign SaaS, AI and App Sellers" },
  description: "South Korea charges 10% VAT on foreign digital services from the first consumer sale. Simplified registration on Hometax, quarterly dates and B2B rules.",
  alternates: { canonical: "https://www.theaucorp.com/korea-vat-registration-digital-services" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=South%20Korea%20VAT%20for%20Foreign%20SaaS%2C%20AI%20and%20App%20Sellers", width: 1200, height: 630, alt: "South Korea VAT for Foreign SaaS, AI and App Sellers" }],
    siteName: "AU Corporate",
    title: "South Korea VAT for Foreign SaaS, AI and App Sellers",
    description: "South Korea charges 10% VAT on foreign digital services from the first consumer sale. Simplified registration on Hometax, quarterly dates and B2B rules.",
    url: "https://www.theaucorp.com/korea-vat-registration-digital-services",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "South Korea VAT for Foreign SaaS, AI and App Sellers", description: "South Korea charges 10% VAT on foreign digital services from the first consumer sale. Simplified registration on Hometax, quarterly dates and B2B rules." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
