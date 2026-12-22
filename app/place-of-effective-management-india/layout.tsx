import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Place of Effective Management (POEM) in India Explained" },
  description: "A foreign company run from India can become tax resident there. The ₹50 crore limit, the active business test and board habits that change the risk.",
  alternates: { canonical: "https://www.theaucorp.com/place-of-effective-management-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Place%20of%20Effective%20Management%20%28POEM%29%20in%20India%20Explained", width: 1200, height: 630, alt: "Place of Effective Management (POEM) in India Explained" }],
    siteName: "AU Corporate",
    title: "Place of Effective Management (POEM) in India Explained",
    description: "A foreign company run from India can become tax resident there. The ₹50 crore limit, the active business test and board habits that change the risk.",
    url: "https://www.theaucorp.com/place-of-effective-management-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Place of Effective Management (POEM) in India Explained", description: "A foreign company run from India can become tax resident there. The ₹50 crore limit, the active business test and board habits that change the risk." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
