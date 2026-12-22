import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "New Zealand to India: Company Setup and the 2026 FTA" },
  description: "For New Zealand companies: what the India FTA in force since 20 October 2026 changes, one shared 31 March year end, apostille from DIA, 15% dividend tax.",
  alternates: guideAlternates("newzealand", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=New%20Zealand%20to%20India%3A%20Company%20Setup%20and%20the%202026%20FTA", width: 1200, height: 630, alt: "New Zealand to India: Company Setup and the 2026 FTA" }],
    siteName: "AU Corporate",
    title: "New Zealand to India: Company Setup and the 2026 FTA",
    description: "For New Zealand companies: what the India FTA in force since 20 October 2026 changes, one shared 31 March year end, apostille from DIA, 15% dividend tax.",
    url: "https://www.theaucorp.com/new-zealand-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "New Zealand to India: Company Setup and the 2026 FTA", description: "For New Zealand companies: what the India FTA in force since 20 October 2026 changes, one shared 31 March year end, apostille from DIA, 15% dividend tax." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
