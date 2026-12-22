import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Import Export Code (IEC) in India: Apply, Renew, Fees" },
  description: "An Indian subsidiary needs an IEC before its first import or export of goods. Documents, the ₹500 fee, the April to June update and what customs asks next.",
  alternates: { canonical: "https://www.theaucorp.com/import-export-code-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Import%20Export%20Code%20%28IEC%29%20in%20India%3A%20Apply%2C%20Renew%2C%20Fees", width: 1200, height: 630, alt: "Import Export Code (IEC) in India: Apply, Renew, Fees" }],
    siteName: "AU Corporate",
    title: "Import Export Code (IEC) in India: Apply, Renew, Fees",
    description: "An Indian subsidiary needs an IEC before its first import or export of goods. Documents, the ₹500 fee, the April to June update and what customs asks next.",
    url: "https://www.theaucorp.com/import-export-code-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Import Export Code (IEC) in India: Apply, Renew, Fees", description: "An Indian subsidiary needs an IEC before its first import or export of goods. Documents, the ₹500 fee, the April to June update and what customs asks next." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
