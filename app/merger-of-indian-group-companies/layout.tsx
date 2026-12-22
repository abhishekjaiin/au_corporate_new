import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Merger of Indian Group Companies: Fast Track Route 2026" },
  description: "Two or more Indian companies in your group? How the wider fast track merger under section 233 works, who qualifies, the forms, tax, and simpler options.",
  alternates: { canonical: "https://www.theaucorp.com/merger-of-indian-group-companies" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Merger%20of%20Indian%20Group%20Companies%3A%20Fast%20Track%20Route%202026", width: 1200, height: 630, alt: "Merger of Indian Group Companies: Fast Track Route 2026" }],
    siteName: "AU Corporate",
    title: "Merger of Indian Group Companies: Fast Track Route 2026",
    description: "Two or more Indian companies in your group? How the wider fast track merger under section 233 works, who qualifies, the forms, tax, and simpler options.",
    url: "https://www.theaucorp.com/merger-of-indian-group-companies",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Merger of Indian Group Companies: Fast Track Route 2026", description: "Two or more Indian companies in your group? How the wider fast track merger under section 233 works, who qualifies, the forms, tax, and simpler options." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
