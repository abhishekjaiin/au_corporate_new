import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Private Limited Company Registration in India: Rules, Steps" },
  description: "Private limited company registration in India: who can own it, directors, share capital, a sample share split, yearly duties and how it compares with an LLP.",
  alternates: { canonical: "https://www.theaucorp.com/private-limited-company-registration" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Private%20Limited%20Company%20Registration%20in%20India%3A%20Rules%2C%20Steps", width: 1200, height: 630, alt: "Private Limited Company Registration in India: Rules, Steps" }],
    siteName: "AU Corporate",
    title: "Private Limited Company Registration in India: Rules, Steps",
    description: "Private limited company registration in India: who can own it, directors, share capital, a sample share split, yearly duties and how it compares with an LLP.",
    url: "https://www.theaucorp.com/private-limited-company-registration",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Private Limited Company Registration in India: Rules, Steps", description: "Private limited company registration in India: who can own it, directors, share capital, a sample share split, yearly duties and how it compares with an LLP." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
