import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Finland to India: Indian Subsidiary Setup for a Finnish Oy" },
  description: "For a Finnish Oy: PRH extracts, DVV notary and apostille, 10% treaty tax, telecom and education rules, and how to avoid a taxable presence before you set up.",
  alternates: guideAlternates("finland", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Finland%20to%20India%3A%20Indian%20Subsidiary%20Setup%20for%20a%20Finnish%20Oy", width: 1200, height: 630, alt: "Finland to India: Indian Subsidiary Setup for a Finnish Oy" }],
    siteName: "AU Corporate",
    title: "Finland to India: Indian Subsidiary Setup for a Finnish Oy",
    description: "For a Finnish Oy: PRH extracts, DVV notary and apostille, 10% treaty tax, telecom and education rules, and how to avoid a taxable presence before you set up.",
    url: "https://www.theaucorp.com/finland-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Finland to India: Indian Subsidiary Setup for a Finnish Oy", description: "For a Finnish Oy: PRH extracts, DVV notary and apostille, 10% treaty tax, telecom and education rules, and how to avoid a taxable presence before you set up." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
