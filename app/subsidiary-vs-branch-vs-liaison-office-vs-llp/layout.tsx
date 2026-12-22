import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Subsidiary, Branch, Liaison Office or LLP in India?" },
  description: "Compare the five ways a foreign company can enter India: what each may do, the tax rate, approval, liability, yearly filings and how each is closed.",
  alternates: { canonical: "https://www.theaucorp.com/subsidiary-vs-branch-vs-liaison-office-vs-llp" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Subsidiary%2C%20Branch%2C%20Liaison%20Office%20or%20LLP%20in%20India%3F", width: 1200, height: 630, alt: "Subsidiary, Branch, Liaison Office or LLP in India?" }],
    siteName: "AU Corporate",
    title: "Subsidiary, Branch, Liaison Office or LLP in India?",
    description: "Compare the five ways a foreign company can enter India: what each may do, the tax rate, approval, liability, yearly filings and how each is closed.",
    url: "https://www.theaucorp.com/subsidiary-vs-branch-vs-liaison-office-vs-llp",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Subsidiary, Branch, Liaison Office or LLP in India?", description: "Compare the five ways a foreign company can enter India: what each may do, the tax rate, approval, liability, yearly filings and how each is closed." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
