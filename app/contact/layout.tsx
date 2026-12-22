import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    absolute: "Contact AU Corporate | Set Up a Company in India",
  },
  description:
    "Talk to a Chartered Accountant about setting up or running a company in India. Free 30-minute call in your time zone. Reply within 24 hours.",
  alternates: {
    canonical: "https://www.theaucorp.com/contact",
  },
  openGraph: {
    type: "website",
    images: [{ url: "https://www.theaucorp.com/og?title=Contact%20AU%20Corporate%20%7C%20Set%20Up%20a%20Company%20in%20India", width: 1200, height: 630, alt: "Contact AU Corporate | Set Up a Company in India" }],
    locale: "en_IN",
    siteName: "AU Corporate",
    title: "Contact AU Corporate | Set Up a Company in India",
    description:
      "Talk to a Chartered Accountant about setting up or running a company in India. Free 30-minute call in your time zone. Reply within 24 hours.",
    url: "https://www.theaucorp.com/contact",
  },
  twitter: { card: "summary_large_image",
    title: "Contact AU Corporate | Set Up a Company in India",
    description:
      "Talk to a Chartered Accountant about setting up or running a company in India. Free 30-minute call in your time zone. Reply within 24 hours.",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
