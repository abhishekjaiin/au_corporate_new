import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Company Registration in Bengaluru (Bangalore) for Tech Teams" },
  description: "Company registration in Bengaluru for foreign technology companies: when to form your own company, code ownership, Karnataka rules changed in 2026 and hiring.",
  alternates: { canonical: "https://www.theaucorp.com/company-registration-in-bengaluru" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Company%20Registration%20in%20Bengaluru%20%28Bangalore%29%20for%20Tech%20Teams", width: 1200, height: 630, alt: "Company Registration in Bengaluru (Bangalore) for Tech Teams" }],
    siteName: "AU Corporate",
    title: "Company Registration in Bengaluru (Bangalore) for Tech Teams",
    description: "Company registration in Bengaluru for foreign technology companies: when to form your own company, code ownership, Karnataka rules changed in 2026 and hiring.",
    url: "https://www.theaucorp.com/company-registration-in-bengaluru",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Company Registration in Bengaluru (Bangalore) for Tech Teams", description: "Company registration in Bengaluru for foreign technology companies: when to form your own company, code ownership, Karnataka rules changed in 2026 and hiring." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
