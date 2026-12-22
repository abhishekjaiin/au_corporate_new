import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Malaysia to India: Set Up an Indian Company (No Apostille)" },
  description: "For a Malaysian Sdn Bhd: why an apostille is not possible, the Wisma Putra and High Commission route, 5% dividend tax, the Labuan exclusion and timing.",
  alternates: guideAlternates("malaysia", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Malaysia%20to%20India%3A%20Set%20Up%20an%20Indian%20Company%20%28No%20Apostille%29", width: 1200, height: 630, alt: "Malaysia to India: Set Up an Indian Company (No Apostille)" }],
    siteName: "AU Corporate",
    title: "Malaysia to India: Set Up an Indian Company (No Apostille)",
    description: "For a Malaysian Sdn Bhd: why an apostille is not possible, the Wisma Putra and High Commission route, 5% dividend tax, the Labuan exclusion and timing.",
    url: "https://www.theaucorp.com/malaysia-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Malaysia to India: Set Up an Indian Company (No Apostille)", description: "For a Malaysian Sdn Bhd: why an apostille is not possible, the Wisma Putra and High Commission route, 5% dividend tax, the Labuan exclusion and timing." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
