import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "UK VAT for Overseas SaaS and AI Companies: 2027 Changes" },
  description: "Overseas SaaS and AI sellers owe 20% UK VAT from the first consumer sale. From April 2027 the reverse charge narrows to VAT-registered customers. What to do.",
  alternates: { canonical: "https://www.theaucorp.com/uk-vat-registration-saas-digital-services" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=UK%20VAT%20for%20Overseas%20SaaS%20and%20AI%20Companies%3A%202027%20Changes", width: 1200, height: 630, alt: "UK VAT for Overseas SaaS and AI Companies: 2027 Changes" }],
    siteName: "AU Corporate",
    title: "UK VAT for Overseas SaaS and AI Companies: 2027 Changes",
    description: "Overseas SaaS and AI sellers owe 20% UK VAT from the first consumer sale. From April 2027 the reverse charge narrows to VAT-registered customers. What to do.",
    url: "https://www.theaucorp.com/uk-vat-registration-saas-digital-services",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "UK VAT for Overseas SaaS and AI Companies: 2027 Changes", description: "Overseas SaaS and AI sellers owe 20% UK VAT from the first consumer sale. From April 2027 the reverse charge narrows to VAT-registered customers. What to do." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
