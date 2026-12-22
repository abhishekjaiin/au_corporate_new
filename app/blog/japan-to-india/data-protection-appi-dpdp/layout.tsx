import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "APPI and DPDP: Data Transfers from Japan to India" },
  description: "How Japan's APPI and India's DPDP Act apply when a Japanese company runs an Indian subsidiary: transfers, contracts and the 2027 timeline.",
  alternates: guideAlternates("japan", "data-protection"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=APPI%20and%20DPDP%3A%20Data%20Transfers%20from%20Japan%20to%20India", width: 1200, height: 630, alt: "AU Corporate" }],
    siteName: "AU Corporate",
    title: "APPI and DPDP: Data Transfers from Japan to India",
    description: "How Japan's APPI and India's DPDP Act apply when a Japanese company runs an Indian subsidiary: transfers, contracts and the 2027 timeline.",
    url: "https://www.theaucorp.com/japan-to-india/data-protection-appi-dpdp",
    locale: "en_JP",
  },
  twitter: { card: "summary_large_image", title: "APPI and DPDP: Data Transfers from Japan to India", description: "How Japan's APPI and India's DPDP Act apply when a Japanese company runs an Indian subsidiary: transfers, contracts and the 2027 timeline." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
