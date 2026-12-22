import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Statutory Audit of an Indian Subsidiary: Rules and Dates" },
  description: "Every Indian company needs a yearly audit, whatever its size. Who can sign it, the calendar from March to October and how to be ready for your group auditor.",
  alternates: { canonical: "https://www.theaucorp.com/statutory-audit-indian-subsidiary" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Statutory%20Audit%20of%20an%20Indian%20Subsidiary%3A%20Rules%20and%20Dates", width: 1200, height: 630, alt: "Statutory Audit of an Indian Subsidiary: Rules and Dates" }],
    siteName: "AU Corporate",
    title: "Statutory Audit of an Indian Subsidiary: Rules and Dates",
    description: "Every Indian company needs a yearly audit, whatever its size. Who can sign it, the calendar from March to October and how to be ready for your group auditor.",
    url: "https://www.theaucorp.com/statutory-audit-indian-subsidiary",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Statutory Audit of an Indian Subsidiary: Rules and Dates", description: "Every Indian company needs a yearly audit, whatever its size. Who can sign it, the calendar from March to October and how to be ready for your group auditor." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
