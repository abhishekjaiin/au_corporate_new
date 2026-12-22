import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Demat of Shares for Private Companies: Foreign Owner Guide" },
  description: "A foreign-owned private company in India must hold its shares in electronic form. Deadlines, documents the parent needs, and what stops if you do nothing.",
  alternates: { canonical: "https://www.theaucorp.com/demat-shares-indian-subsidiary" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Demat%20of%20Shares%20for%20Private%20Companies%3A%20Foreign%20Owner%20Guide", width: 1200, height: 630, alt: "Demat of Shares for Private Companies: Foreign Owner Guide" }],
    siteName: "AU Corporate",
    title: "Demat of Shares for Private Companies: Foreign Owner Guide",
    description: "A foreign-owned private company in India must hold its shares in electronic form. Deadlines, documents the parent needs, and what stops if you do nothing.",
    url: "https://www.theaucorp.com/demat-shares-indian-subsidiary",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Demat of Shares for Private Companies: Foreign Owner Guide", description: "A foreign-owned private company in India must hold its shares in electronic form. Deadlines, documents the parent needs, and what stops if you do nothing." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
