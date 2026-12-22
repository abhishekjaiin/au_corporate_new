import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Acquire an Indian Company: Steps, Due Diligence and Tax" },
  description: "Buying shares in an Indian company from abroad: due diligence checks, the FEMA price floor, deferred payment limits, FC-TRS filing, stamp duty and tax.",
  alternates: { canonical: "https://www.theaucorp.com/acquire-indian-company" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Acquire%20an%20Indian%20Company%3A%20Steps%2C%20Due%20Diligence%20and%20Tax", width: 1200, height: 630, alt: "Acquire an Indian Company: Steps, Due Diligence and Tax" }],
    siteName: "AU Corporate",
    title: "Acquire an Indian Company: Steps, Due Diligence and Tax",
    description: "Buying shares in an Indian company from abroad: due diligence checks, the FEMA price floor, deferred payment limits, FC-TRS filing, stamp duty and tax.",
    url: "https://www.theaucorp.com/acquire-indian-company",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Acquire an Indian Company: Steps, Due Diligence and Tax", description: "Buying shares in an Indian company from abroad: due diligence checks, the FEMA price floor, deferred payment limits, FC-TRS filing, stamp duty and tax." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
