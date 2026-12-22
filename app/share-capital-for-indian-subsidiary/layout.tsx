import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Share Capital for an Indian Subsidiary: How Much to Send" },
  description: "There is no legal minimum capital for an Indian private company. How much to start with, how to send it, the 60 and 30 day limits, and loans or shares.",
  alternates: { canonical: "https://www.theaucorp.com/share-capital-for-indian-subsidiary" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Share%20Capital%20for%20an%20Indian%20Subsidiary%3A%20How%20Much%20to%20Send", width: 1200, height: 630, alt: "Share Capital for an Indian Subsidiary: How Much to Send" }],
    siteName: "AU Corporate",
    title: "Share Capital for an Indian Subsidiary: How Much to Send",
    description: "There is no legal minimum capital for an Indian private company. How much to start with, how to send it, the 60 and 30 day limits, and loans or shares.",
    url: "https://www.theaucorp.com/share-capital-for-indian-subsidiary",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Share Capital for an Indian Subsidiary: How Much to Send", description: "There is no legal minimum capital for an Indian private company. How much to start with, how to send it, the 60 and 30 day limits, and loans or shares." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
