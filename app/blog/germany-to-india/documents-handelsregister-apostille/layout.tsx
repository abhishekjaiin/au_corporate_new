import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: {
    absolute: "German Documents for India: Legalisation, Not Apostille",
  },
  description:
    "The document checklist for a German parent forming an Indian subsidiary: Handelsregister extract, articles of association, shareholder resolution.",
  alternates: guideAlternates("germany", "documents-and-apostille"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=German%20Documents%20for%20India%3A%20Legalisation%2C%20Not%20Apostille", width: 1200, height: 630, alt: "German Documents for India: Legalisation, Not Apostille" }],
    siteName: "AU Corporate",
    title: "German Documents for India: Legalisation, Not Apostille",
    description:
      "The document checklist for a German parent forming an Indian subsidiary: Handelsregister extract, articles of association, shareholder resolution.",
    url: "https://www.theaucorp.com/germany-to-india/documents-handelsregister-apostille",
    locale: "en_DE",
  },
  twitter: { card: "summary_large_image",
    title: "German Documents for India: Legalisation, Not Apostille",
    description:
      "The document checklist for a German parent forming an Indian subsidiary: Handelsregister extract, articles of association, shareholder resolution.",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
