import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Documents Required to Register a Subsidiary in India (List)" },
  description: "Every document a foreign parent, its directors and the Indian office need for registration in India, with the apostille route by country and a printable list.",
  alternates: { canonical: "https://www.theaucorp.com/documents-required-to-register-subsidiary-in-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Documents%20Required%20to%20Register%20a%20Subsidiary%20in%20India%20%28List%29", width: 1200, height: 630, alt: "Documents Required to Register a Subsidiary in India (List)" }],
    siteName: "AU Corporate",
    title: "Documents Required to Register a Subsidiary in India (List)",
    description: "Every document a foreign parent, its directors and the Indian office need for registration in India, with the apostille route by country and a printable list.",
    url: "https://www.theaucorp.com/documents-required-to-register-subsidiary-in-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Documents Required to Register a Subsidiary in India (List)", description: "Every document a foreign parent, its directors and the Indian office need for registration in India, with the apostille route by country and a printable list." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
