import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    absolute: "India Entry Guides for Foreign Companies, by Country",
  },
  description:
    "Country-by-country guides for foreign companies setting up in India: registration, FEMA, tax treaties, payroll, compliance and exit, by a Chartered Accountant.",
  alternates: {
    canonical: "https://www.theaucorp.com/blog",
  },
  openGraph: {
    type: "website",
    images: [{ url: "https://www.theaucorp.com/og?title=India%20Entry%20Guides%20for%20Foreign%20Companies%2C%20by%20Country", width: 1200, height: 630, alt: "India Entry Guides for Foreign Companies, by Country" }],
    locale: "en_IN",
    siteName: "AU Corporate",
    title: "India Entry Guides for Foreign Companies, by Country",
    description:
      "Country-by-country guides for foreign companies setting up in India: registration, FEMA, tax treaties, payroll, compliance and exit, by a Chartered Accountant.",
    url: "https://www.theaucorp.com/blog",
  },
  twitter: { card: "summary_large_image",
    title: "India Entry Guides for Foreign Companies, by Country",
    description:
      "Country-by-country guides for foreign companies setting up in India: registration, FEMA, tax treaties, payroll, compliance and exit, by a Chartered Accountant.",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
