import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Company Registration in Delhi: Consultants, Rules, Process" },
  description: "Company registration in Delhi with a CA firm near Connaught Place. Which of the two Delhi Registrars applies, stamp duty, shops registration and the steps.",
  alternates: { canonical: "https://www.theaucorp.com/company-registration-in-delhi" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Company%20Registration%20in%20Delhi%3A%20Consultants%2C%20Rules%2C%20Process", width: 1200, height: 630, alt: "Company Registration in Delhi: Consultants, Rules, Process" }],
    siteName: "AU Corporate",
    title: "Company Registration in Delhi: Consultants, Rules, Process",
    description: "Company registration in Delhi with a CA firm near Connaught Place. Which of the two Delhi Registrars applies, stamp duty, shops registration and the steps.",
    url: "https://www.theaucorp.com/company-registration-in-delhi",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Company Registration in Delhi: Consultants, Rules, Process", description: "Company registration in Delhi with a CA firm near Connaught Place. Which of the two Delhi Registrars applies, stamp duty, shops registration and the steps." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
