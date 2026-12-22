import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Registered Office Service in India for Foreign Companies" },
  description: "An Indian registered office for your subsidiary before you lease space: what the law asks, what is included, GST and bank checks, and how to move later.",
  alternates: { canonical: "https://www.theaucorp.com/registered-office-service-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Registered%20Office%20Service%20in%20India%20for%20Foreign%20Companies", width: 1200, height: 630, alt: "Registered Office Service in India for Foreign Companies" }],
    siteName: "AU Corporate",
    title: "Registered Office Service in India for Foreign Companies",
    description: "An Indian registered office for your subsidiary before you lease space: what the law asks, what is included, GST and bank checks, and how to move later.",
    url: "https://www.theaucorp.com/registered-office-service-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Registered Office Service in India for Foreign Companies", description: "An Indian registered office for your subsidiary before you lease space: what the law asks, what is included, GST and bank checks, and how to move later." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
