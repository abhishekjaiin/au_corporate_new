import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    absolute: "About AU Corporate | CA Firm for Foreign-Owned Companies",
  },
  description:
    "CA-led firm in New Delhi, founded in 2016 by Abhishek Jaiin (ICAI 544646). We incorporate and run Indian subsidiaries for foreign parent companies.",
  alternates: {
    canonical: "https://www.theaucorp.com/about",
  },
  openGraph: {
    type: "website",
    images: [{ url: "https://www.theaucorp.com/og?title=About%20AU%20Corporate%20%7C%20CA%20Firm%20for%20Foreign-Owned%20Companies", width: 1200, height: 630, alt: "About AU Corporate | CA Firm for Foreign-Owned Companies" }],
    locale: "en_IN",
    siteName: "AU Corporate",
    title: "About AU Corporate | CA Firm for Foreign-Owned Companies",
    description:
      "CA-led firm in New Delhi, founded in 2016 by Abhishek Jaiin (ICAI 544646). We incorporate and run Indian subsidiaries for foreign parent companies.",
    url: "https://www.theaucorp.com/about",
  },
  twitter: { card: "summary_large_image",
    title: "About AU Corporate | CA Firm for Foreign-Owned Companies",
    description:
      "CA-led firm in New Delhi, founded in 2016 by Abhishek Jaiin (ICAI 544646). We incorporate and run Indian subsidiaries for foreign parent companies.",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
