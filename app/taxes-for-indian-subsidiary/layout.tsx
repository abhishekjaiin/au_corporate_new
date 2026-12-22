import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Taxes an Indian Subsidiary Pays: 2026-27 Rates and Dates" },
  description: "Corporate tax at 25.17%, GST, tax deducted at source, dividend tax by country and transfer pricing: what an Indian subsidiary pays, and when.",
  alternates: { canonical: "https://www.theaucorp.com/taxes-for-indian-subsidiary" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Taxes%20an%20Indian%20Subsidiary%20Pays%3A%202026-27%20Rates%20and%20Dates", width: 1200, height: 630, alt: "Taxes an Indian Subsidiary Pays: 2026-27 Rates and Dates" }],
    siteName: "AU Corporate",
    title: "Taxes an Indian Subsidiary Pays: 2026-27 Rates and Dates",
    description: "Corporate tax at 25.17%, GST, tax deducted at source, dividend tax by country and transfer pricing: what an Indian subsidiary pays, and when.",
    url: "https://www.theaucorp.com/taxes-for-indian-subsidiary",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Taxes an Indian Subsidiary Pays: 2026-27 Rates and Dates", description: "Corporate tax at 25.17%, GST, tax deducted at source, dividend tax by country and transfer pricing: what an Indian subsidiary pays, and when." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
