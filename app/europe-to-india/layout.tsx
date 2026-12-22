import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Set Up a Subsidiary in India from Europe: 2026 Guide" },
  description: "How European companies set up a subsidiary in India: country differences, tax treaties, social security, the EU trade agreement, GDPR and setup steps.",
  alternates: { canonical: "https://www.theaucorp.com/europe-to-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Set%20Up%20a%20Subsidiary%20in%20India%20from%20Europe%3A%202026%20Guide", width: 1200, height: 630, alt: "Set Up a Subsidiary in India from Europe: 2026 Guide" }],
    siteName: "AU Corporate",
    title: "Set Up a Subsidiary in India from Europe: 2026 Guide",
    description: "How European companies set up a subsidiary in India: country differences, tax treaties, social security, the EU trade agreement, GDPR and setup steps.",
    url: "https://www.theaucorp.com/europe-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Set Up a Subsidiary in India from Europe: 2026 Guide", description: "How European companies set up a subsidiary in India: country differences, tax treaties, social security, the EU trade agreement, GDPR and setup steps." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
