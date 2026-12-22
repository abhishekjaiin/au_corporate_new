import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Open a Bank Account for an Indian Subsidiary: 2026 Guide" },
  description: "How a foreign-owned company opens an Indian bank account: documents, the 10% owner rule, why video ID fails from abroad, share capital and common delays.",
  alternates: { canonical: "https://www.theaucorp.com/bank-account-for-indian-subsidiary" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Open%20a%20Bank%20Account%20for%20an%20Indian%20Subsidiary%3A%202026%20Guide", width: 1200, height: 630, alt: "Open a Bank Account for an Indian Subsidiary: 2026 Guide" }],
    siteName: "AU Corporate",
    title: "Open a Bank Account for an Indian Subsidiary: 2026 Guide",
    description: "How a foreign-owned company opens an Indian bank account: documents, the 10% owner rule, why video ID fails from abroad, share capital and common delays.",
    url: "https://www.theaucorp.com/bank-account-for-indian-subsidiary",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Open a Bank Account for an Indian Subsidiary: 2026 Guide", description: "How a foreign-owned company opens an Indian bank account: documents, the 10% owner rule, why video ID fails from abroad, share capital and common delays." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
