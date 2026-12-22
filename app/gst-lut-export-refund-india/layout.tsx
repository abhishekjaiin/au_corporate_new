import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "GST LUT and Export Refund: Guide for Indian Subsidiaries" },
  description: "An Indian subsidiary can bill its foreign parent without GST. The five export tests, the yearly LUT, a refund worked example and the payment deadlines.",
  alternates: { canonical: "https://www.theaucorp.com/gst-lut-export-refund-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=GST%20LUT%20and%20Export%20Refund%3A%20Guide%20for%20Indian%20Subsidiaries", width: 1200, height: 630, alt: "GST LUT and Export Refund: Guide for Indian Subsidiaries" }],
    siteName: "AU Corporate",
    title: "GST LUT and Export Refund: Guide for Indian Subsidiaries",
    description: "An Indian subsidiary can bill its foreign parent without GST. The five export tests, the yearly LUT, a refund worked example and the payment deadlines.",
    url: "https://www.theaucorp.com/gst-lut-export-refund-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "GST LUT and Export Refund: Guide for Indian Subsidiaries", description: "An Indian subsidiary can bill its foreign parent without GST. The five export tests, the yearly LUT, a refund worked example and the payment deadlines." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
