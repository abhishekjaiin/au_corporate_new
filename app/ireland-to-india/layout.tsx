import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Ireland to India: Set Up an Indian Subsidiary from Ireland" },
  description: "For Irish Ltd and DAC companies, and US groups with an Irish parent: CRO papers, apostille in Dublin, 10% treaty tax, the 2025 dividend exemption and IP.",
  alternates: guideAlternates("ireland", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Ireland%20to%20India%3A%20Set%20Up%20an%20Indian%20Subsidiary%20from%20Ireland", width: 1200, height: 630, alt: "Ireland to India: Set Up an Indian Subsidiary from Ireland" }],
    siteName: "AU Corporate",
    title: "Ireland to India: Set Up an Indian Subsidiary from Ireland",
    description: "For Irish Ltd and DAC companies, and US groups with an Irish parent: CRO papers, apostille in Dublin, 10% treaty tax, the 2025 dividend exemption and IP.",
    url: "https://www.theaucorp.com/ireland-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Ireland to India: Set Up an Indian Subsidiary from Ireland", description: "For Irish Ltd and DAC companies, and US groups with an Irish parent: CRO papers, apostille in Dublin, 10% treaty tax, the 2025 dividend exemption and IP." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
