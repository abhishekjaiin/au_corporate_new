import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Foreign Company Registration in India: 4 Routes, FC-1 Rules" },
  description: "Foreign company registration in India means forming an Indian company, or registering your own with Form FC-1. See which one you need, and how to do it.",
  alternates: { canonical: "https://www.theaucorp.com/foreign-company-registration-in-india" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Foreign%20Company%20Registration%20in%20India%3A%204%20Routes%2C%20FC-1%20Rules", width: 1200, height: 630, alt: "Foreign Company Registration in India: 4 Routes, FC-1 Rules" }],
    siteName: "AU Corporate",
    title: "Foreign Company Registration in India: 4 Routes, FC-1 Rules",
    description: "Foreign company registration in India means forming an Indian company, or registering your own with Form FC-1. See which one you need, and how to do it.",
    url: "https://www.theaucorp.com/foreign-company-registration-in-india",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Foreign Company Registration in India: 4 Routes, FC-1 Rules", description: "Foreign company registration in India means forming an Indian company, or registering your own with Form FC-1. See which one you need, and how to do it." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
