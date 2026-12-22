import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Norway to India: Company Setup and the EFTA Trade Deal" },
  description: "For a Norwegian AS: what the India-EFTA agreement in force since October 2025 gives you, 10% treaty tax, maritime and energy rules, papers and staff cover.",
  alternates: guideAlternates("norway", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Norway%20to%20India%3A%20Company%20Setup%20and%20the%20EFTA%20Trade%20Deal", width: 1200, height: 630, alt: "Norway to India: Company Setup and the EFTA Trade Deal" }],
    siteName: "AU Corporate",
    title: "Norway to India: Company Setup and the EFTA Trade Deal",
    description: "For a Norwegian AS: what the India-EFTA agreement in force since October 2025 gives you, 10% treaty tax, maritime and energy rules, papers and staff cover.",
    url: "https://www.theaucorp.com/norway-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Norway to India: Company Setup and the EFTA Trade Deal", description: "For a Norwegian AS: what the India-EFTA agreement in force since October 2025 gives you, 10% treaty tax, maritime and energy rules, papers and staff cover." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
