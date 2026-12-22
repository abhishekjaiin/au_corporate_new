import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Belgium to India: Subsidiary Setup for Belgian Firms" },
  description: "For a Belgian BV/SRL or NV/SA: digital apostille, three-language papers, diamond and pharma rules, 15% dividend tax, the 10% royalty rate and posted staff.",
  alternates: guideAlternates("belgium", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Belgium%20to%20India%3A%20Subsidiary%20Setup%20for%20Belgian%20Firms", width: 1200, height: 630, alt: "Belgium to India: Subsidiary Setup for Belgian Firms" }],
    siteName: "AU Corporate",
    title: "Belgium to India: Subsidiary Setup for Belgian Firms",
    description: "For a Belgian BV/SRL or NV/SA: digital apostille, three-language papers, diamond and pharma rules, 15% dividend tax, the 10% royalty rate and posted staff.",
    url: "https://www.theaucorp.com/belgium-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Belgium to India: Subsidiary Setup for Belgian Firms", description: "For a Belgian BV/SRL or NV/SA: digital apostille, three-language papers, diamond and pharma rules, 15% dividend tax, the 10% royalty rate and posted staff." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
