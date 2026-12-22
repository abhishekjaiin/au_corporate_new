import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Japan Consumption Tax (JCT) for Foreign SaaS and AI Sellers" },
  description: "When a foreign SaaS or AI company must pay 10% Japan consumption tax: the ¥10 million test, B2B notice, platform taxation, tax agent and yearly return.",
  alternates: { canonical: "https://www.theaucorp.com/japan-consumption-tax-registration-saas" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Japan%20Consumption%20Tax%20%28JCT%29%20for%20Foreign%20SaaS%20and%20AI%20Sellers", width: 1200, height: 630, alt: "Japan Consumption Tax (JCT) for Foreign SaaS and AI Sellers" }],
    siteName: "AU Corporate",
    title: "Japan Consumption Tax (JCT) for Foreign SaaS and AI Sellers",
    description: "When a foreign SaaS or AI company must pay 10% Japan consumption tax: the ¥10 million test, B2B notice, platform taxation, tax agent and yearly return.",
    url: "https://www.theaucorp.com/japan-consumption-tax-registration-saas",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Japan Consumption Tax (JCT) for Foreign SaaS and AI Sellers", description: "When a foreign SaaS or AI company must pay 10% Japan consumption tax: the ¥10 million test, B2B notice, platform taxation, tax agent and yearly return." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
