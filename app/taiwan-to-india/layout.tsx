import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Taiwan to India: Set Up an Indian Subsidiary in 2026" },
  description: "For Taiwanese companies entering India: papers without an apostille, the land-border question, 12.5% dividend tax, Taiwan filings, locations and full cost.",
  alternates: guideAlternates("taiwan", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Taiwan%20to%20India%3A%20Set%20Up%20an%20Indian%20Subsidiary%20in%202026", width: 1200, height: 630, alt: "Taiwan to India: Set Up an Indian Subsidiary in 2026" }],
    siteName: "AU Corporate",
    title: "Taiwan to India: Set Up an Indian Subsidiary in 2026",
    description: "For Taiwanese companies entering India: papers without an apostille, the land-border question, 12.5% dividend tax, Taiwan filings, locations and full cost.",
    url: "https://www.theaucorp.com/taiwan-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Taiwan to India: Set Up an Indian Subsidiary in 2026", description: "For Taiwanese companies entering India: papers without an apostille, the land-border question, 12.5% dividend tax, Taiwan filings, locations and full cost." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
