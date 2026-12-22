import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Parent Company Loan to an Indian Subsidiary: ECB Rules 2026" },
  description: "New RBI rules from February 2026 for loans from a foreign parent: three-year minimum, how much you can borrow, banned uses, LRN, Form ECB 2 and interest tax.",
  alternates: { canonical: "https://www.theaucorp.com/parent-company-loan-ecb-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Parent%20Company%20Loan%20to%20an%20Indian%20Subsidiary%3A%20ECB%20Rules%202026", width: 1200, height: 630, alt: "Parent Company Loan to an Indian Subsidiary: ECB Rules 2026" }],
    siteName: "AU Corporate",
    title: "Parent Company Loan to an Indian Subsidiary: ECB Rules 2026",
    description: "New RBI rules from February 2026 for loans from a foreign parent: three-year minimum, how much you can borrow, banned uses, LRN, Form ECB 2 and interest tax.",
    url: "https://www.theaucorp.com/parent-company-loan-ecb-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Parent Company Loan to an Indian Subsidiary: ECB Rules 2026", description: "New RBI rules from February 2026 for loans from a foreign parent: three-year minimum, how much you can borrow, banned uses, LRN, Form ECB 2 and interest tax." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
