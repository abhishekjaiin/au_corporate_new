import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Saudi Arabia to India: Company Setup for Saudi Investors" },
  description: "For Saudi companies and family groups: apostille since 2022, Arabic translations, 5% dividend tax, no technical fee article, funds, IFSC and buying a stake.",
  alternates: guideAlternates("saudiarabia", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Saudi%20Arabia%20to%20India%3A%20Company%20Setup%20for%20Saudi%20Investors", width: 1200, height: 630, alt: "Saudi Arabia to India: Company Setup for Saudi Investors" }],
    siteName: "AU Corporate",
    title: "Saudi Arabia to India: Company Setup for Saudi Investors",
    description: "For Saudi companies and family groups: apostille since 2022, Arabic translations, 5% dividend tax, no technical fee article, funds, IFSC and buying a stake.",
    url: "https://www.theaucorp.com/saudi-arabia-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Saudi Arabia to India: Company Setup for Saudi Investors", description: "For Saudi companies and family groups: apostille since 2022, Arabic translations, 5% dividend tax, no technical fee article, funds, IFSC and buying a stake." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
