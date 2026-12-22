import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    absolute: "Indian Subsidiary Registration: Process, Documents, Timeline",
  },
  description:
    "Register an Indian subsidiary in 4 to 6 weeks: incorporation, PAN, TAN, bank account, share issue and FC-GPR. Fixed fee of USD 750 to 1,000.",
  alternates: {
    canonical: "https://www.theaucorp.com/india-subsidiary-registration",
  },
  openGraph: {
    type: "website",
    images: [{ url: "https://www.theaucorp.com/og?title=Indian%20Subsidiary%20Registration%20for%20Foreign%20Companies", width: 1200, height: 630, alt: "Indian Subsidiary Registration: Process, Documents, Timeline" }],
    locale: "en_IN",
    siteName: "AU Corporate",
    title: "Indian Subsidiary Registration: Process, Documents, Timeline",
    description:
      "Register an Indian subsidiary in 4 to 6 weeks: incorporation, PAN, TAN, bank account, share issue and FC-GPR. Fixed fee of USD 750 to 1,000.",
    url: "https://www.theaucorp.com/india-subsidiary-registration",
  },
  twitter: { card: "summary_large_image",
    title: "Indian Subsidiary Registration: Process, Documents, Timeline",
    description:
      "Register an Indian subsidiary in 4 to 6 weeks: incorporation, PAN, TAN, bank account, share issue and FC-GPR. Fixed fee of USD 750 to 1,000.",
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
