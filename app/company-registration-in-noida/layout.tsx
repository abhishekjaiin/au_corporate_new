import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { absolute: "Company Registration in Noida: Registrar, Rules and Areas" },
  description: "Company registration in Noida and Greater Noida: the new Noida Registrar, Uttar Pradesh stamp duty and labour rules, office areas, and Noida or Gurugram.",
  alternates: { canonical: "https://www.theaucorp.com/company-registration-in-noida" },
  openGraph: {
    type: "article",
    images: [{ url: "https://www.theaucorp.com/og?title=Company%20Registration%20in%20Noida%3A%20Registrar%2C%20Rules%20and%20Areas", width: 1200, height: 630, alt: "Company Registration in Noida: Registrar, Rules and Areas" }],
    siteName: "AU Corporate",
    title: "Company Registration in Noida: Registrar, Rules and Areas",
    description: "Company registration in Noida and Greater Noida: the new Noida Registrar, Uttar Pradesh stamp duty and labour rules, office areas, and Noida or Gurugram.",
    url: "https://www.theaucorp.com/company-registration-in-noida",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Company Registration in Noida: Registrar, Rules and Areas", description: "Company registration in Noida and Greater Noida: the new Noida Registrar, Uttar Pradesh stamp duty and labour rules, office areas, and Noida or Gurugram." },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
