import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "British Columbia PST on SaaS, AI Tools and Software (7%)" },
  description: "BC charges 7% PST on SaaS, APIs, apps and AI tools, for business customers too. Foreign sellers register above C$10,000. Evidence and FIN 443 explained.",
  alternates: { canonical: "https://www.theaucorp.com/british-columbia-pst-registration-saas" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=British%20Columbia%20PST%20on%20SaaS%2C%20AI%20Tools%20and%20Software%20%287%25%29", width: 1200, height: 630, alt: "British Columbia PST on SaaS, AI Tools and Software (7%)" }],
    siteName: "AU Corporate",
    title: "British Columbia PST on SaaS, AI Tools and Software (7%)",
    description: "BC charges 7% PST on SaaS, APIs, apps and AI tools, for business customers too. Foreign sellers register above C$10,000. Evidence and FIN 443 explained.",
    url: "https://www.theaucorp.com/british-columbia-pst-registration-saas",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "British Columbia PST on SaaS, AI Tools and Software (7%)", description: "BC charges 7% PST on SaaS, APIs, apps and AI tools, for business customers too. Foreign sellers register above C$10,000. Evidence and FIN 443 explained." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
