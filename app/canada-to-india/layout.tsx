import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Set Up a Subsidiary in India from Canada: 2026 Guide" },
  description: "How a Canadian corporation sets up in India: apostille since 2024, 15% treaty dividends, CPP coverage, Form T1134, CEPA status and NRI founders.",
  alternates: guideAlternates("canada", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Set%20Up%20a%20Subsidiary%20in%20India%20from%20Canada%3A%202026%20Guide", width: 1200, height: 630, alt: "Set Up a Subsidiary in India from Canada: 2026 Guide" }],
    siteName: "AU Corporate",
    title: "Set Up a Subsidiary in India from Canada: 2026 Guide",
    description: "How a Canadian corporation sets up in India: apostille since 2024, 15% treaty dividends, CPP coverage, Form T1134, CEPA status and NRI founders.",
    url: "https://www.theaucorp.com/canada-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Set Up a Subsidiary in India from Canada: 2026 Guide", description: "How a Canadian corporation sets up in India: apostille since 2024, 15% treaty dividends, CPP coverage, Form T1134, CEPA status and NRI founders." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
