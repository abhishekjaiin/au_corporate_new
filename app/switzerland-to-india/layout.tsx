import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Set Up a Subsidiary in India from Switzerland: 2026 Guide" },
  description: "How a Swiss AG or GmbH sets up in India: cantonal apostille, the TEPA trade deal in force since 2025, 10% dividends, 72-month social security cover.",
  alternates: guideAlternates("switzerland", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Set%20Up%20a%20Subsidiary%20in%20India%20from%20Switzerland%3A%202026%20Guide", width: 1200, height: 630, alt: "Set Up a Subsidiary in India from Switzerland: 2026 Guide" }],
    siteName: "AU Corporate",
    title: "Set Up a Subsidiary in India from Switzerland: 2026 Guide",
    description: "How a Swiss AG or GmbH sets up in India: cantonal apostille, the TEPA trade deal in force since 2025, 10% dividends, 72-month social security cover.",
    url: "https://www.theaucorp.com/switzerland-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Set Up a Subsidiary in India from Switzerland: 2026 Guide", description: "How a Swiss AG or GmbH sets up in India: cantonal apostille, the TEPA trade deal in force since 2025, 10% dividends, 72-month social security cover." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
