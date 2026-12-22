import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Company Registration in Chennai: Tamil Nadu Rules, Steps" },
  description: "Company registration in Chennai for foreign companies: half-yearly professional tax, Tamil Nadu labour rules, factory areas, port access and the timeline.",
  alternates: { canonical: "https://www.theaucorp.com/company-registration-in-chennai" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Company%20Registration%20in%20Chennai%3A%20Tamil%20Nadu%20Rules%2C%20Steps", width: 1200, height: 630, alt: "Company Registration in Chennai: Tamil Nadu Rules, Steps" }],
    siteName: "AU Corporate",
    title: "Company Registration in Chennai: Tamil Nadu Rules, Steps",
    description: "Company registration in Chennai for foreign companies: half-yearly professional tax, Tamil Nadu labour rules, factory areas, port access and the timeline.",
    url: "https://www.theaucorp.com/company-registration-in-chennai",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Company Registration in Chennai: Tamil Nadu Rules, Steps", description: "Company registration in Chennai for foreign companies: half-yearly professional tax, Tamil Nadu labour rules, factory areas, port access and the timeline." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
