import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "How to Close an Indian Subsidiary: 3 Ways, Time and Cost" },
  description: "Three ways to close an Indian subsidiary: strike-off, voluntary liquidation or sale. Conditions, time, cost, tax, staff and getting the last money out.",
  alternates: { canonical: "https://www.theaucorp.com/how-to-close-an-indian-subsidiary" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=How%20to%20Close%20an%20Indian%20Subsidiary%3A%203%20Ways%2C%20Time%20and%20Cost", width: 1200, height: 630, alt: "How to Close an Indian Subsidiary: 3 Ways, Time and Cost" }],
    siteName: "AU Corporate",
    title: "How to Close an Indian Subsidiary: 3 Ways, Time and Cost",
    description: "Three ways to close an Indian subsidiary: strike-off, voluntary liquidation or sale. Conditions, time, cost, tax, staff and getting the last money out.",
    url: "https://www.theaucorp.com/how-to-close-an-indian-subsidiary",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "How to Close an Indian Subsidiary: 3 Ways, Time and Cost", description: "Three ways to close an Indian subsidiary: strike-off, voluntary liquidation or sale. Conditions, time, cost, tax, staff and getting the last money out." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
