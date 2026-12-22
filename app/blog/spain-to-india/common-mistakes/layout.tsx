import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Common Mistakes Spanish Companies Make in India" },
  description: "Where Spanish SL and SA companies go wrong in India: D-5A and D-8 filings, sworn translation, notary powers, 15% dividends, RETA staff and August delays.",
  alternates: guideAlternates("spain", "common-mistakes"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Common%20Mistakes%20Spanish%20Companies%20Make%20in%20India", width: 1200, height: 630, alt: "Common Mistakes Spanish Companies Make in India" }],
    siteName: "AU Corporate",
    title: "Common Mistakes Spanish Companies Make in India",
    description: "Where Spanish SL and SA companies go wrong in India: D-5A and D-8 filings, sworn translation, notary powers, 15% dividends, RETA staff and August delays.",
    url: "https://www.theaucorp.com/spain-to-india/common-mistakes",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Common Mistakes Spanish Companies Make in India", description: "Where Spanish SL and SA companies go wrong in India: D-5A and D-8 filings, sworn translation, notary powers, 15% dividends, RETA staff and August delays." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
