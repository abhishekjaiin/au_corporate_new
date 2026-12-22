import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Nominee Shareholder for an Indian Subsidiary: Rules, Forms" },
  description: "An Indian private company needs two shareholders. How a nominee holds one share for the foreign parent: who can do it, Forms MGT-4, 5 and 6, and risks.",
  alternates: { canonical: "https://www.theaucorp.com/nominee-shareholder-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Nominee%20Shareholder%20for%20an%20Indian%20Subsidiary%3A%20Rules%2C%20Forms", width: 1200, height: 630, alt: "Nominee Shareholder for an Indian Subsidiary: Rules, Forms" }],
    siteName: "AU Corporate",
    title: "Nominee Shareholder for an Indian Subsidiary: Rules, Forms",
    description: "An Indian private company needs two shareholders. How a nominee holds one share for the foreign parent: who can do it, Forms MGT-4, 5 and 6, and risks.",
    url: "https://www.theaucorp.com/nominee-shareholder-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Nominee Shareholder for an Indian Subsidiary: Rules, Forms", description: "An Indian private company needs two shareholders. How a nominee holds one share for the foreign parent: who can do it, Forms MGT-4, 5 and 6, and risks." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
