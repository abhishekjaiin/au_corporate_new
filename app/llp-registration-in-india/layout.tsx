import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "LLP Registration in India: Process, Tax, Foreign Partners" },
  description: "LLP registration in India: steps, documents, designated partners, 30% tax, yearly filings, and when a foreign partner may invest. With a company comparison.",
  alternates: { canonical: "https://www.theaucorp.com/llp-registration-in-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=LLP%20Registration%20in%20India%3A%20Process%2C%20Tax%2C%20Foreign%20Partners", width: 1200, height: 630, alt: "LLP Registration in India: Process, Tax, Foreign Partners" }],
    siteName: "AU Corporate",
    title: "LLP Registration in India: Process, Tax, Foreign Partners",
    description: "LLP registration in India: steps, documents, designated partners, 30% tax, yearly filings, and when a foreign partner may invest. With a company comparison.",
    url: "https://www.theaucorp.com/llp-registration-in-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "LLP Registration in India: Process, Tax, Foreign Partners", description: "LLP registration in India: steps, documents, designated partners, 30% tax, yearly filings, and when a foreign partner may invest. With a company comparison." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
