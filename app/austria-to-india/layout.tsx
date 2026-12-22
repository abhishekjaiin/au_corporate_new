import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Austria to India: Set Up an Indian Subsidiary in 2026" },
  description: "For an Austrian GmbH, FlexCo or AG entering India: Firmenbuch papers and apostille, 10% treaty tax, posted staff cover, Austrian exemption and full steps.",
  alternates: guideAlternates("austria", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Austria%20to%20India%3A%20Set%20Up%20an%20Indian%20Subsidiary%20in%202026", width: 1200, height: 630, alt: "Austria to India: Set Up an Indian Subsidiary in 2026" }],
    siteName: "AU Corporate",
    title: "Austria to India: Set Up an Indian Subsidiary in 2026",
    description: "For an Austrian GmbH, FlexCo or AG entering India: Firmenbuch papers and apostille, 10% treaty tax, posted staff cover, Austrian exemption and full steps.",
    url: "https://www.theaucorp.com/austria-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Austria to India: Set Up an Indian Subsidiary in 2026", description: "For an Austrian GmbH, FlexCo or AG entering India: Firmenbuch papers and apostille, 10% treaty tax, posted staff cover, Austrian exemption and full steps." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
