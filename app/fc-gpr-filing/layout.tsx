import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "FC-GPR Filing in India: Deadline, Documents, Late Fee" },
  description: "FC-GPR is due within 30 days of issuing shares to a foreign investor. Documents, portal set-up, the late fee with worked examples, and how to fix a miss.",
  alternates: { canonical: "https://www.theaucorp.com/fc-gpr-filing" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=FC-GPR%20Filing%20in%20India%3A%20Deadline%2C%20Documents%2C%20Late%20Fee", width: 1200, height: 630, alt: "FC-GPR Filing in India: Deadline, Documents, Late Fee" }],
    siteName: "AU Corporate",
    title: "FC-GPR Filing in India: Deadline, Documents, Late Fee",
    description: "FC-GPR is due within 30 days of issuing shares to a foreign investor. Documents, portal set-up, the late fee with worked examples, and how to fix a miss.",
    url: "https://www.theaucorp.com/fc-gpr-filing",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "FC-GPR Filing in India: Deadline, Documents, Late Fee", description: "FC-GPR is due within 30 days of issuing shares to a foreign investor. Documents, portal set-up, the late fee with worked examples, and how to fix a miss." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
