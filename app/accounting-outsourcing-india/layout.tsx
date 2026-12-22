import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Accounting Outsourcing in India for Foreign Companies" },
  description: "Should your Indian subsidiary hire an accountant or outsource? Compare cost, control and cover, see a month-end timetable and learn who approves payments.",
  alternates: { canonical: "https://www.theaucorp.com/accounting-outsourcing-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Accounting%20Outsourcing%20in%20India%20for%20Foreign%20Companies", width: 1200, height: 630, alt: "Accounting Outsourcing in India for Foreign Companies" }],
    siteName: "AU Corporate",
    title: "Accounting Outsourcing in India for Foreign Companies",
    description: "Should your Indian subsidiary hire an accountant or outsource? Compare cost, control and cover, see a month-end timetable and learn who approves payments.",
    url: "https://www.theaucorp.com/accounting-outsourcing-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Accounting Outsourcing in India for Foreign Companies", description: "Should your Indian subsidiary hire an accountant or outsource? Compare cost, control and cover, see a month-end timetable and learn who approves payments." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
