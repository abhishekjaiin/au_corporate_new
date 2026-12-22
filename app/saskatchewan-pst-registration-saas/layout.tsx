import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Saskatchewan PST on SaaS, Cloud and AI Services (6%)" },
  description: "Saskatchewan charges 6% PST on SaaS, cloud, custom code, support and training, with no minimum for sellers outside the province. How to register and file.",
  alternates: { canonical: "https://www.theaucorp.com/saskatchewan-pst-registration-saas" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Saskatchewan%20PST%20on%20SaaS%2C%20Cloud%20and%20AI%20Services%20%286%25%29", width: 1200, height: 630, alt: "Saskatchewan PST on SaaS, Cloud and AI Services (6%)" }],
    siteName: "AU Corporate",
    title: "Saskatchewan PST on SaaS, Cloud and AI Services (6%)",
    description: "Saskatchewan charges 6% PST on SaaS, cloud, custom code, support and training, with no minimum for sellers outside the province. How to register and file.",
    url: "https://www.theaucorp.com/saskatchewan-pst-registration-saas",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Saskatchewan PST on SaaS, Cloud and AI Services (6%)", description: "Saskatchewan charges 6% PST on SaaS, cloud, custom code, support and training, with no minimum for sellers outside the province. How to register and file." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
