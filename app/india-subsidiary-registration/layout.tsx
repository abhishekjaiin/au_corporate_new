import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    absolute: "Indian Subsidiary Registration: Process, Documents, Timeline",
  },
  description:
    "Register your India subsidiary with AU Corporate: incorporation, PAN, TAN and bank account in 4–6 weeks, then share issue and FC-GPR. USD 750–1,000 all-inclusive.",
  alternates: {
    canonical: "https://www.theaucorp.com/india-subsidiary-registration",
  },
  openGraph: {
    type: "website",
    images: [{ url: "https://www.theaucorp.com/og?title=Indian%20Subsidiary%20Registration%20for%20Foreign%20Companies", width: 1200, height: 630, alt: "Indian Subsidiary Registration: Process, Documents, Timeline" }],
    locale: "en_IN",
    siteName: "AU Corporate",
    title: "Indian Subsidiary Registration: Process, Documents, Timeline",
    description:
      "Register your India subsidiary with AU Corporate: incorporation, PAN, TAN and bank account in 4–6 weeks, then share issue and FC-GPR. USD 750–1,000 all-inclusive.",
    url: "https://www.theaucorp.com/india-subsidiary-registration",
  },
  twitter: { card: "summary_large_image",
    title: "Indian Subsidiary Registration: Process, Documents, Timeline",
    description:
      "Register your India subsidiary with AU Corporate: incorporation, PAN, TAN and bank account in 4–6 weeks, then share issue and FC-GPR. USD 750–1,000 all-inclusive.",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
