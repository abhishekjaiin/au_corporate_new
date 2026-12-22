import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Manitoba RST on SaaS and Cloud Since January 2026 (7%)" },
  description: "Manitoba has charged 7% retail sales tax on SaaS, PaaS, IaaS and cloud storage since 1 January 2026. Who collects, the change-over rule and how to file.",
  alternates: { canonical: "https://www.theaucorp.com/manitoba-rst-registration-saas" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Manitoba%20RST%20on%20SaaS%20and%20Cloud%20Since%20January%202026%20%287%25%29", width: 1200, height: 630, alt: "Manitoba RST on SaaS and Cloud Since January 2026 (7%)" }],
    siteName: "AU Corporate",
    title: "Manitoba RST on SaaS and Cloud Since January 2026 (7%)",
    description: "Manitoba has charged 7% retail sales tax on SaaS, PaaS, IaaS and cloud storage since 1 January 2026. Who collects, the change-over rule and how to file.",
    url: "https://www.theaucorp.com/manitoba-rst-registration-saas",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Manitoba RST on SaaS and Cloud Since January 2026 (7%)", description: "Manitoba has charged 7% retail sales tax on SaaS, PaaS, IaaS and cloud storage since 1 January 2026. Who collects, the change-over rule and how to file." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
