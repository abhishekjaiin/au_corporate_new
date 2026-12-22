import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Internal Audit in India: Limits, Scope and Checklist" },
  description: "When internal audit is compulsory for a private company in India, how it differs from the statutory audit, and a first-year plan for a foreign-owned one.",
  alternates: { canonical: "https://www.theaucorp.com/internal-audit-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Internal%20Audit%20in%20India%3A%20Limits%2C%20Scope%20and%20Checklist", width: 1200, height: 630, alt: "Internal Audit in India: Limits, Scope and Checklist" }],
    siteName: "AU Corporate",
    title: "Internal Audit in India: Limits, Scope and Checklist",
    description: "When internal audit is compulsory for a private company in India, how it differs from the statutory audit, and a first-year plan for a foreign-owned one.",
    url: "https://www.theaucorp.com/internal-audit-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Internal Audit in India: Limits, Scope and Checklist", description: "When internal audit is compulsory for a private company in India, how it differs from the statutory audit, and a first-year plan for a foreign-owned one." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
