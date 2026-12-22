import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Trademark Registration in India for Foreign Companies" },
  description: "Protect your brand in India: file directly or through Madrid, official fees per class, steps, timeline, who in the group should own it and when to use ®.",
  alternates: { canonical: "https://www.theaucorp.com/trademark-registration-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Trademark%20Registration%20in%20India%20for%20Foreign%20Companies", width: 1200, height: 630, alt: "Trademark Registration in India for Foreign Companies" }],
    siteName: "AU Corporate",
    title: "Trademark Registration in India for Foreign Companies",
    description: "Protect your brand in India: file directly or through Madrid, official fees per class, steps, timeline, who in the group should own it and when to use ®.",
    url: "https://www.theaucorp.com/trademark-registration-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Trademark Registration in India for Foreign Companies", description: "Protect your brand in India: file directly or through Madrid, official fees per class, steps, timeline, who in the group should own it and when to use ®." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
