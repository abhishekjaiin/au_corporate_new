import type { Metadata } from "next"
import { guideAlternates } from "@/lib/guides/countries"

export const metadata: Metadata = {
  title: { absolute: "Poland to India: Company Setup for a Polish Sp. z o.o." },
  description: "For a Polish sp. z o.o. or S.A.: KRS extract and apostille in Warsaw, 10% dividend and 15% royalty tax, no staff cover, and structures for a first India deal.",
  alternates: guideAlternates("poland", "hub"),
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Poland%20to%20India%3A%20Company%20Setup%20for%20a%20Polish%20Sp.%20z%20o.o.", width: 1200, height: 630, alt: "Poland to India: Company Setup for a Polish Sp. z o.o." }],
    siteName: "AU Corporate",
    title: "Poland to India: Company Setup for a Polish Sp. z o.o.",
    description: "For a Polish sp. z o.o. or S.A.: KRS extract and apostille in Warsaw, 10% dividend and 15% royalty tax, no staff cover, and structures for a first India deal.",
    url: "https://www.theaucorp.com/poland-to-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Poland to India: Company Setup for a Polish Sp. z o.o.", description: "For a Polish sp. z o.o. or S.A.: KRS extract and apostille in Warsaw, 10% dividend and 15% royalty tax, no staff cover, and structures for a first India deal." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
