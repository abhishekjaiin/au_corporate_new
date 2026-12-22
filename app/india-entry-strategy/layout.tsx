import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "India Entry Strategy: 6 Decisions for Foreign Companies" },
  description: "An India entry strategy for foreign companies in six decisions: test or commit, structure, state, funding, people and exit. With costs that are hard to undo.",
  alternates: { canonical: "https://www.theaucorp.com/india-entry-strategy" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=India%20Entry%20Strategy%3A%206%20Decisions%20for%20Foreign%20Companies", width: 1200, height: 630, alt: "India Entry Strategy: 6 Decisions for Foreign Companies" }],
    siteName: "AU Corporate",
    title: "India Entry Strategy: 6 Decisions for Foreign Companies",
    description: "An India entry strategy for foreign companies in six decisions: test or commit, structure, state, funding, people and exit. With costs that are hard to undo.",
    url: "https://www.theaucorp.com/india-entry-strategy",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "India Entry Strategy: 6 Decisions for Foreign Companies", description: "An India entry strategy for foreign companies in six decisions: test or commit, structure, state, funding, people and exit. With costs that are hard to undo." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
