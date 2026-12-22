import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "India-UAE DTAA for Companies: Dividend and Royalty Tax" },
  description: "India-UAE tax treaty for a UAE parent: 10% dividends, 5% or 12.5% interest, 10% royalties, service fees, residency certificate, substance and share sales.",
  alternates: guideAlternates("uae", "india-dtaa"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=India-UAE%20DTAA%20for%20Companies%3A%20Dividend%20and%20Royalty%20Tax", width: 1200, height: 630, alt: "India-UAE DTAA for Companies: Dividend and Royalty Tax" }],
    siteName: "AU Corporate",
    title: "India-UAE DTAA for Companies: Dividend and Royalty Tax",
    description: "India-UAE tax treaty for a UAE parent: 10% dividends, 5% or 12.5% interest, 10% royalties, service fees, residency certificate, substance and share sales.",
    url: "https://www.theaucorp.com/uae-to-india/india-uae-dtaa",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "India-UAE DTAA for Companies: Dividend and Royalty Tax", description: "India-UAE tax treaty for a UAE parent: 10% dividends, 5% or 12.5% interest, 10% royalties, service fees, residency certificate, substance and share sales." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
