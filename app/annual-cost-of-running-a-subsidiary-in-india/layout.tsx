import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Annual Cost of Running a Subsidiary in India (2026)" },
  description: "What an Indian subsidiary costs each year: accounting from USD 240 a month, plus audit, tax, Registrar and RBI filings. With three sample budgets.",
  alternates: { canonical: "https://www.theaucorp.com/annual-cost-of-running-a-subsidiary-in-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Annual%20Cost%20of%20Running%20a%20Subsidiary%20in%20India%20%282026%29", width: 1200, height: 630, alt: "Annual Cost of Running a Subsidiary in India (2026)" }],
    siteName: "AU Corporate",
    title: "Annual Cost of Running a Subsidiary in India (2026)",
    description: "What an Indian subsidiary costs each year: accounting from USD 240 a month, plus audit, tax, Registrar and RBI filings. With three sample budgets.",
    url: "https://www.theaucorp.com/annual-cost-of-running-a-subsidiary-in-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Annual Cost of Running a Subsidiary in India (2026)", description: "What an Indian subsidiary costs each year: accounting from USD 240 a month, plus audit, tax, Registrar and RBI filings. With three sample budgets." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
