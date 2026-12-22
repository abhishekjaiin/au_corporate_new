import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Set Up a Subsidiary in India from South Korea: 2026 Guide" },
  description: "How a Korean company sets up in India: overseas investment report to your bank, documents and apostille, CEPA, 15% dividends, expat staff and clusters.",
  alternates: guideAlternates("southkorea", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Set%20Up%20a%20Subsidiary%20in%20India%20from%20South%20Korea%3A%202026%20Guide", width: 1200, height: 630, alt: "Set Up a Subsidiary in India from South Korea: 2026 Guide" }],
    siteName: "AU Corporate",
    title: "Set Up a Subsidiary in India from South Korea: 2026 Guide",
    description: "How a Korean company sets up in India: overseas investment report to your bank, documents and apostille, CEPA, 15% dividends, expat staff and clusters.",
    url: "https://www.theaucorp.com/south-korea-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Set Up a Subsidiary in India from South Korea: 2026 Guide", description: "How a Korean company sets up in India: overseas investment report to your bank, documents and apostille, CEPA, 15% dividends, expat staff and clusters." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
