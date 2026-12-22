import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Company Name Check in India: Rules, Rejections, Approval" },
  description: "How to check and reserve a company name in India: where to search, how to use a foreign parent's name, words that need approval and why names are rejected.",
  alternates: { canonical: "https://www.theaucorp.com/company-name-registration-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Company%20Name%20Check%20in%20India%3A%20Rules%2C%20Rejections%2C%20Approval", width: 1200, height: 630, alt: "Company Name Check in India: Rules, Rejections, Approval" }],
    siteName: "AU Corporate",
    title: "Company Name Check in India: Rules, Rejections, Approval",
    description: "How to check and reserve a company name in India: where to search, how to use a foreign parent's name, words that need approval and why names are rejected.",
    url: "https://www.theaucorp.com/company-name-registration-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Company Name Check in India: Rules, Rejections, Approval", description: "How to check and reserve a company name in India: where to search, how to use a foreign parent's name, words that need approval and why names are rejected." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
