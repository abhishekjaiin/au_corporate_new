import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Set Up a Subsidiary in India from the Netherlands (BV)" },
  description: "How a Dutch BV sets up an Indian subsidiary: KVK extract and court apostille, 10% dividend rate, participation exemption, social security and cost.",
  alternates: guideAlternates("netherlands", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Set%20Up%20a%20Subsidiary%20in%20India%20from%20the%20Netherlands%20%28BV%29", width: 1200, height: 630, alt: "Set Up a Subsidiary in India from the Netherlands (BV)" }],
    siteName: "AU Corporate",
    title: "Set Up a Subsidiary in India from the Netherlands (BV)",
    description: "How a Dutch BV sets up an Indian subsidiary: KVK extract and court apostille, 10% dividend rate, participation exemption, social security and cost.",
    url: "https://www.theaucorp.com/netherlands-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Set Up a Subsidiary in India from the Netherlands (BV)", description: "How a Dutch BV sets up an Indian subsidiary: KVK extract and court apostille, 10% dividend rate, participation exemption, social security and cost." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
