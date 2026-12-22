import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Change Your Accountant or Compliance Firm in India" },
  description: "How a foreign parent moves its Indian subsidiary to a new accounting and compliance firm: handover list, first checks, missed filings and the auditor.",
  alternates: { canonical: "https://www.theaucorp.com/switch-compliance-provider-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Change%20Your%20Accountant%20or%20Compliance%20Firm%20in%20India", width: 1200, height: 630, alt: "Change Your Accountant or Compliance Firm in India" }],
    siteName: "AU Corporate",
    title: "Change Your Accountant or Compliance Firm in India",
    description: "How a foreign parent moves its Indian subsidiary to a new accounting and compliance firm: handover list, first checks, missed filings and the auditor.",
    url: "https://www.theaucorp.com/switch-compliance-provider-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Change Your Accountant or Compliance Firm in India", description: "How a foreign parent moves its Indian subsidiary to a new accounting and compliance firm: handover list, first checks, missed filings and the auditor." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
