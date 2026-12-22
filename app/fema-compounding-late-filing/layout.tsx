import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "FEMA Compounding and Late Submission Fee: RBI Guide 2026" },
  description: "Missed FC-GPR, FC-TRS or FLA? See when a late submission fee is enough, when RBI compounding is needed, how the amount is worked out and how long it takes.",
  alternates: { canonical: "https://www.theaucorp.com/fema-compounding-late-filing" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=FEMA%20Compounding%20and%20Late%20Submission%20Fee%3A%20RBI%20Guide%202026", width: 1200, height: 630, alt: "FEMA Compounding and Late Submission Fee: RBI Guide 2026" }],
    siteName: "AU Corporate",
    title: "FEMA Compounding and Late Submission Fee: RBI Guide 2026",
    description: "Missed FC-GPR, FC-TRS or FLA? See when a late submission fee is enough, when RBI compounding is needed, how the amount is worked out and how long it takes.",
    url: "https://www.theaucorp.com/fema-compounding-late-filing",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "FEMA Compounding and Late Submission Fee: RBI Guide 2026", description: "Missed FC-GPR, FC-TRS or FLA? See when a late submission fee is enough, when RBI compounding is needed, how the amount is worked out and how long it takes." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
