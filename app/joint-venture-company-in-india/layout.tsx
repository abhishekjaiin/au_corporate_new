import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Joint Venture Company in India: Terms, Control and Exit" },
  description: "How a foreign company sets up a joint venture in India: company or contract, what 51% and 26% really give, vetoes, exit pricing and approvals.",
  alternates: { canonical: "https://www.theaucorp.com/joint-venture-company-in-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Joint%20Venture%20Company%20in%20India%3A%20Terms%2C%20Control%20and%20Exit", width: 1200, height: 630, alt: "Joint Venture Company in India: Terms, Control and Exit" }],
    siteName: "AU Corporate",
    title: "Joint Venture Company in India: Terms, Control and Exit",
    description: "How a foreign company sets up a joint venture in India: company or contract, what 51% and 26% really give, vetoes, exit pricing and approvals.",
    url: "https://www.theaucorp.com/joint-venture-company-in-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Joint Venture Company in India: Terms, Control and Exit", description: "How a foreign company sets up a joint venture in India: company or contract, what 51% and 26% really give, vetoes, exit pricing and approvals." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
