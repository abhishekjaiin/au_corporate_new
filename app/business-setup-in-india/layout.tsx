import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Business Setup in India: Registrations, Licences, 90 Days" },
  description: "Business setup in India after the company is formed: which registrations you need, which you do not, who gives them, and a 90-day plan for foreign owners.",
  alternates: { canonical: "https://www.theaucorp.com/business-setup-in-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Business%20Setup%20in%20India%3A%20Registrations%2C%20Licences%2C%2090%20Days", width: 1200, height: 630, alt: "Business Setup in India: Registrations, Licences, 90 Days" }],
    siteName: "AU Corporate",
    title: "Business Setup in India: Registrations, Licences, 90 Days",
    description: "Business setup in India after the company is formed: which registrations you need, which you do not, who gives them, and a 90-day plan for foreign owners.",
    url: "https://www.theaucorp.com/business-setup-in-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Business Setup in India: Registrations, Licences, 90 Days", description: "Business setup in India after the company is formed: which registrations you need, which you do not, who gives them, and a 90-day plan for foreign owners." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
