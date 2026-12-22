import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "UAE Documents and Attestation for an Indian Company" },
  description: "Which UAE company papers India needs and how to attest them: notary, UAE foreign ministry, then the Indian mission. Mainland, free zone and offshore.",
  alternates: guideAlternates("uae", "documents-and-apostille"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=UAE%20Documents%20and%20Attestation%20for%20an%20Indian%20Company", width: 1200, height: 630, alt: "UAE Documents and Attestation for an Indian Company" }],
    siteName: "AU Corporate",
    title: "UAE Documents and Attestation for an Indian Company",
    description: "Which UAE company papers India needs and how to attest them: notary, UAE foreign ministry, then the Indian mission. Mainland, free zone and offshore.",
    url: "https://www.theaucorp.com/uae-to-india/documents",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "UAE Documents and Attestation for an Indian Company", description: "Which UAE company papers India needs and how to attest them: notary, UAE foreign ministry, then the Indian mission. Mainland, free zone and offshore." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
