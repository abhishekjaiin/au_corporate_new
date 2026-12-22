import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Denmark to India: Indian Subsidiary for an ApS or A/S" },
  description: "For a Danish ApS or A/S: why royalties to Denmark cost up to 20% in India, digital CVR papers, wind and shipping rules, posted staff and setup in weeks.",
  alternates: guideAlternates("denmark", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Denmark%20to%20India%3A%20Indian%20Subsidiary%20for%20an%20ApS%20or%20A%2FS", width: 1200, height: 630, alt: "Denmark to India: Indian Subsidiary for an ApS or A/S" }],
    siteName: "AU Corporate",
    title: "Denmark to India: Indian Subsidiary for an ApS or A/S",
    description: "For a Danish ApS or A/S: why royalties to Denmark cost up to 20% in India, digital CVR papers, wind and shipping rules, posted staff and setup in weeks.",
    url: "https://www.theaucorp.com/denmark-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Denmark to India: Indian Subsidiary for an ApS or A/S", description: "For a Danish ApS or A/S: why royalties to Denmark cost up to 20% in India, digital CVR papers, wind and shipping rules, posted staff and setup in weeks." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
