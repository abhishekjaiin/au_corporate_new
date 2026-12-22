import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Set Up a Subsidiary in India from France: SAS and SARL" },
  description: "How a French SAS or SARL sets up a company in India: Kbis, apostille by notaries, dividend tax now and after the 2026 protocol, VIE and social security.",
  alternates: guideAlternates("france", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Set%20Up%20a%20Subsidiary%20in%20India%20from%20France%3A%20SAS%20and%20SARL", width: 1200, height: 630, alt: "Set Up a Subsidiary in India from France: SAS and SARL" }],
    siteName: "AU Corporate",
    title: "Set Up a Subsidiary in India from France: SAS and SARL",
    description: "How a French SAS or SARL sets up a company in India: Kbis, apostille by notaries, dividend tax now and after the 2026 protocol, VIE and social security.",
    url: "https://www.theaucorp.com/france-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Set Up a Subsidiary in India from France: SAS and SARL", description: "How a French SAS or SARL sets up a company in India: Kbis, apostille by notaries, dividend tax now and after the 2026 protocol, VIE and social security." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
