import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Sweden to India: Indian Subsidiary Setup for a Swedish AB" },
  description: "For a Swedish AB: English Bolagsverket papers, apostille by a notarius publicus, 10% treaty tax, short social security postings and scale-up hiring in India.",
  alternates: guideAlternates("sweden", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Sweden%20to%20India%3A%20Indian%20Subsidiary%20Setup%20for%20a%20Swedish%20AB", width: 1200, height: 630, alt: "Sweden to India: Indian Subsidiary Setup for a Swedish AB" }],
    siteName: "AU Corporate",
    title: "Sweden to India: Indian Subsidiary Setup for a Swedish AB",
    description: "For a Swedish AB: English Bolagsverket papers, apostille by a notarius publicus, 10% treaty tax, short social security postings and scale-up hiring in India.",
    url: "https://www.theaucorp.com/sweden-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Sweden to India: Indian Subsidiary Setup for a Swedish AB", description: "For a Swedish AB: English Bolagsverket papers, apostille by a notarius publicus, 10% treaty tax, short social security postings and scale-up hiring in India." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
