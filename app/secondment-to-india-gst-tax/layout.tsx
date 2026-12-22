import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Secondment to India: GST and Tax on Seconded Employees" },
  description: "Sending staff to your Indian subsidiary? How GST, withholding tax, permanent establishment and provident fund apply, with an example and contract points.",
  alternates: { canonical: "https://www.theaucorp.com/secondment-to-india-gst-tax" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Secondment%20to%20India%3A%20GST%20and%20Tax%20on%20Seconded%20Employees", width: 1200, height: 630, alt: "Secondment to India: GST and Tax on Seconded Employees" }],
    siteName: "AU Corporate",
    title: "Secondment to India: GST and Tax on Seconded Employees",
    description: "Sending staff to your Indian subsidiary? How GST, withholding tax, permanent establishment and provident fund apply, with an example and contract points.",
    url: "https://www.theaucorp.com/secondment-to-india-gst-tax",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Secondment to India: GST and Tax on Seconded Employees", description: "Sending staff to your Indian subsidiary? How GST, withholding tax, permanent establishment and provident fund apply, with an example and contract points." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
