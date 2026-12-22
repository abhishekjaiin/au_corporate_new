import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Israel to India: Set Up an Indian Subsidiary in 2026" },
  description: "For Israeli companies: grant-funded IP and India, the investment agreement in force since July 2026, defence and agritech rules, apostille and 10% treaty tax.",
  alternates: guideAlternates("israel", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Israel%20to%20India%3A%20Set%20Up%20an%20Indian%20Subsidiary%20in%202026", width: 1200, height: 630, alt: "Israel to India: Set Up an Indian Subsidiary in 2026" }],
    siteName: "AU Corporate",
    title: "Israel to India: Set Up an Indian Subsidiary in 2026",
    description: "For Israeli companies: grant-funded IP and India, the investment agreement in force since July 2026, defence and agritech rules, apostille and 10% treaty tax.",
    url: "https://www.theaucorp.com/israel-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Israel to India: Set Up an Indian Subsidiary in 2026", description: "For Israeli companies: grant-funded IP and India, the investment agreement in force since July 2026, defence and agritech rules, apostille and 10% treaty tax." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
