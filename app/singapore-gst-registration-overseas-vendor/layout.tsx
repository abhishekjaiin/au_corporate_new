import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Singapore GST: Overseas Vendor Registration for SaaS and AI" },
  description: "Overseas SaaS and AI sellers register for 9% Singapore GST only if two sales tests are met. Tests, 30-day deadline, B2C meaning and quarterly returns.",
  alternates: { canonical: "https://www.theaucorp.com/singapore-gst-registration-overseas-vendor" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Singapore%20GST%3A%20Overseas%20Vendor%20Registration%20for%20SaaS%20and%20AI", width: 1200, height: 630, alt: "Singapore GST: Overseas Vendor Registration for SaaS and AI" }],
    siteName: "AU Corporate",
    title: "Singapore GST: Overseas Vendor Registration for SaaS and AI",
    description: "Overseas SaaS and AI sellers register for 9% Singapore GST only if two sales tests are met. Tests, 30-day deadline, B2C meaning and quarterly returns.",
    url: "https://www.theaucorp.com/singapore-gst-registration-overseas-vendor",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Singapore GST: Overseas Vendor Registration for SaaS and AI", description: "Overseas SaaS and AI sellers register for 9% Singapore GST only if two sales tests are met. Tests, 30-day deadline, B2C meaning and quarterly returns." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
