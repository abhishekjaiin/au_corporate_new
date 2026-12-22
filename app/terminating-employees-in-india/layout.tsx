import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Terminating Employees in India: Notice, Pay and Rules" },
  description: "How a foreign employer ends employment in India: no at-will rule, notice, 15 days pay per year, two-day final settlement and what counts as a worker.",
  alternates: { canonical: "https://www.theaucorp.com/terminating-employees-in-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Terminating%20Employees%20in%20India%3A%20Notice%2C%20Pay%20and%20Rules", width: 1200, height: 630, alt: "Terminating Employees in India: Notice, Pay and Rules" }],
    siteName: "AU Corporate",
    title: "Terminating Employees in India: Notice, Pay and Rules",
    description: "How a foreign employer ends employment in India: no at-will rule, notice, 15 days pay per year, two-day final settlement and what counts as a worker.",
    url: "https://www.theaucorp.com/terminating-employees-in-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Terminating Employees in India: Notice, Pay and Rules", description: "How a foreign employer ends employment in India: no at-will rule, notice, 15 days pay per year, two-day final settlement and what counts as a worker." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
