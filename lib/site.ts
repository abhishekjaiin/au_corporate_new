/** Office addresses and author links shown across the site. Change them here, not in pages. */

export const OFFICES = {
  newDelhi: {
    label: "New Delhi (HQ)",
    lines: "408, Surya Kiran Building, 19 KG Marg, New Delhi-110001, India",
    streetAddress: "408, Surya Kiran Building, 19 KG Marg",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110001",
  },
  gurugram: {
    label: "Gurugram",
    lines: "4th Floor, G-27, South City-1, Gurugram, Haryana 122001, India",
    streetAddress: "4th Floor, G-27, South City-1",
    addressLocality: "Gurugram",
    addressRegion: "Haryana",
    postalCode: "122001",
  },
} as const

/** schema.org PostalAddress list for the Organization. */
export const OFFICE_ADDRESSES_SCHEMA = Object.values(OFFICES).map((o) => ({
  "@type": "PostalAddress",
  streetAddress: o.streetAddress,
  addressLocality: o.addressLocality,
  addressRegion: o.addressRegion,
  ...("postalCode" in o ? { postalCode: o.postalCode } : {}),
  addressCountry: "IN",
}))

/**
 * Independent partner firms, by city and country only (no street address).
 * They are not AU Corporate offices: never add them to OFFICES or to the
 * Organization address in the schema. Add a new partner here and it shows on
 * the contact page and in the footer.
 */
export const PARTNER_FIRMS = [
  { name: "Nihon-bashi International Accounting Firm", location: "Tokyo, Japan", helps: "Japan-side accounting and tax", href: "/partners/nihon-bashi" },
  { name: "UniproAsia", location: "Hong Kong, Singapore and Mainland China", helps: "Company setup, accounting and tax in those places", href: "/partners/uniproasia" },
] as const

/** Cities where associates do local work for us when needed. Not AU Corporate offices. */
export const ASSOCIATE_CITIES = [
  { city: "Mumbai", href: "/company-registration-in-mumbai" },
  { city: "Pune", href: "/company-registration-in-pune" },
  { city: "Bengaluru", href: "/company-registration-in-bengaluru" },
  { city: "Hyderabad", href: "/company-registration-in-hyderabad" },
  { city: "Chennai", href: "/company-registration-in-chennai" },
] as const

export const AUTHOR_LINKEDIN = "https://www.linkedin.com/in/abhishek-jaiin/"

/** Messaging apps clients can reach the team on. Each link opens the app's profile or chat. */
export const MESSAGING = [
  { label: "WhatsApp", href: "https://wa.me/919999010513", detail: "+91-9999010513" },
  { label: "Botim", href: "https://g.botim.me/invite" },
  { label: "imo", href: "https://s.imoim.net/UwxJ4y" },
  {
    label: "DingTalk",
    href: "https://n.dingtalk.com/dingding/h5-profile/outside/index.html?fr_source=13&uidCipher=RVtNMnXzCN51i8SU7VyZWg%3D%3D&cardToken=eac4044b35&profile=%40kgDOf1gpvQ",
    detail: "ID: utsav92",
  },
] as const
