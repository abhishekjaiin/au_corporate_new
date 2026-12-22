import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Hire in India Without a Company: EOR or Contractor?" },
  description: "Three ways to hire in India before you have a company: employer of record, contractor or your own subsidiary. Cost break-even, tax risk and who owns the work.",
  alternates: { canonical: "https://www.theaucorp.com/hire-employees-in-india-without-a-company" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Hire%20in%20India%20Without%20a%20Company%3A%20EOR%20or%20Contractor%3F", width: 1200, height: 630, alt: "Hire in India Without a Company: EOR or Contractor?" }],
    siteName: "AU Corporate",
    title: "Hire in India Without a Company: EOR or Contractor?",
    description: "Three ways to hire in India before you have a company: employer of record, contractor or your own subsidiary. Cost break-even, tax risk and who owns the work.",
    url: "https://www.theaucorp.com/hire-employees-in-india-without-a-company",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Hire in India Without a Company: EOR or Contractor?", description: "Three ways to hire in India before you have a company: employer of record, contractor or your own subsidiary. Cost break-even, tax risk and who owns the work." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
