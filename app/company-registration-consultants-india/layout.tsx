import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Company Registration Consultants in India | AU Corporate" },
  description: "Chartered Accountants and Company Secretaries who register companies in India for foreign owners. What we do, the fee, and 10 questions to ask any consultant.",
  alternates: { canonical: "https://www.theaucorp.com/company-registration-consultants-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Company%20Registration%20Consultants%20in%20India%20%7C%20AU%20Corporate", width: 1200, height: 630, alt: "Company Registration Consultants in India | AU Corporate" }],
    siteName: "AU Corporate",
    title: "Company Registration Consultants in India | AU Corporate",
    description: "Chartered Accountants and Company Secretaries who register companies in India for foreign owners. What we do, the fee, and 10 questions to ask any consultant.",
    url: "https://www.theaucorp.com/company-registration-consultants-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Company Registration Consultants in India | AU Corporate", description: "Chartered Accountants and Company Secretaries who register companies in India for foreign owners. What we do, the fee, and 10 questions to ask any consultant." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
