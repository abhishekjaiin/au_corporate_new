import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "India Withholding Tax Rates 2026: DTAA Rates by Country" },
  description: "India withholding tax on dividends, interest, royalties and service fees: the 2026 domestic rate, treaty rates for 30 countries and the forms to file.",
  alternates: { canonical: "https://www.theaucorp.com/india-withholding-tax-dtaa-rates" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=India%20Withholding%20Tax%20Rates%202026%3A%20DTAA%20Rates%20by%20Country", width: 1200, height: 630, alt: "India Withholding Tax Rates 2026: DTAA Rates by Country" }],
    siteName: "AU Corporate",
    title: "India Withholding Tax Rates 2026: DTAA Rates by Country",
    description: "India withholding tax on dividends, interest, royalties and service fees: the 2026 domestic rate, treaty rates for 30 countries and the forms to file.",
    url: "https://www.theaucorp.com/india-withholding-tax-dtaa-rates",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "India Withholding Tax Rates 2026: DTAA Rates by Country", description: "India withholding tax on dividends, interest, royalties and service fees: the 2026 domestic rate, treaty rates for 30 countries and the forms to file." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
