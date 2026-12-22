import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Italy to India: Set Up an Indian Company from Italy" },
  description: "For an Italian SpA or Srl: why India's treaty gives little relief on royalties, sworn translation and apostille, joint ventures, family groups and machinery.",
  alternates: guideAlternates("italy", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Italy%20to%20India%3A%20Set%20Up%20an%20Indian%20Company%20from%20Italy", width: 1200, height: 630, alt: "Italy to India: Set Up an Indian Company from Italy" }],
    siteName: "AU Corporate",
    title: "Italy to India: Set Up an Indian Company from Italy",
    description: "For an Italian SpA or Srl: why India's treaty gives little relief on royalties, sworn translation and apostille, joint ventures, family groups and machinery.",
    url: "https://www.theaucorp.com/italy-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Italy to India: Set Up an Indian Company from Italy", description: "For an Italian SpA or Srl: why India's treaty gives little relief on royalties, sworn translation and apostille, joint ventures, family groups and machinery." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
