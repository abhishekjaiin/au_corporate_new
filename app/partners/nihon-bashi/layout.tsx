import type { Metadata } from "next"

const TITLE = "Japan–India Business Alliance | AU Corporate × Nihon-bashi"
const DESCRIPTION =
  "AU Corporate and Nihon-bashi International Accounting Firm (Tokyo) support Japanese companies entering India and Indian companies expanding into Japan."
const URL = "https://www.theaucorp.com/partners/nihon-bashi"

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: [
    "Japan India business alliance",
    "Nihon-bashi International Accounting Firm",
    "AU Corporate Japan partner",
    "Japanese companies entering India",
    "India market entry from Japan",
    "Indian companies expanding into Japan",
    "company incorporation in Japan for Indian companies",
    "India Japan cross-border accounting and tax",
  ],
  alternates: {
    canonical: URL,
    languages: { en: URL, ja: "https://www.theaucorp.com/ja/japan-alliance", "x-default": URL },
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    images: [
      {
        url: "https://www.theaucorp.com/og?title=Japan%E2%80%93India%20Business%20Alliance%3A%20AU%20Corporate%20%C3%97%20Nihon-bashi",
        width: 1200,
        height: 630,
        alt: "Japan–India Business Alliance: AU Corporate and Nihon-bashi International Accounting Firm",
      },
    ],
    locale: "en_IN",
    siteName: "AU Corporate",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
