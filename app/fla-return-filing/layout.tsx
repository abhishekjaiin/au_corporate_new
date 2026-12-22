import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "FLA Return Filing: Due Date 15 July, Who Files and How" },
  description: "The FLA return is due by 15 July for every Indian company with foreign investment. Who files, what figures to use, how to revise it and the late fee.",
  alternates: { canonical: "https://www.theaucorp.com/fla-return-filing" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=FLA%20Return%20Filing%3A%20Due%20Date%2015%20July%2C%20Who%20Files%20and%20How", width: 1200, height: 630, alt: "FLA Return Filing: Due Date 15 July, Who Files and How" }],
    siteName: "AU Corporate",
    title: "FLA Return Filing: Due Date 15 July, Who Files and How",
    description: "The FLA return is due by 15 July for every Indian company with foreign investment. Who files, what figures to use, how to revise it and the late fee.",
    url: "https://www.theaucorp.com/fla-return-filing",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "FLA Return Filing: Due Date 15 July, Who Files and How", description: "The FLA return is due by 15 July for every Indian company with foreign investment. Who files, what figures to use, how to revise it and the late fee." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
