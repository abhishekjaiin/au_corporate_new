/**
 * Primary sources for the rules quoted across the site. Every URL here was
 * opened and checked on RULE_SOURCES_CHECKED. Re-open each link before moving
 * that date forward.
 */
export const RULE_SOURCES_CHECKED = "22 December 2026"

export const ruleSources = {
  "foreign-investment": { label: "RBI Master Direction: Foreign Investment in India", note: "updated 15 June 2026", href: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=11200" },
  "fema-reporting": { label: "RBI Master Direction: Reporting under FEMA, 1999", note: "updated 1 October 2026", href: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=10202" },
  "late-fee": { label: "RBI A.P. (DIR Series) Circular No. 16: Late Submission Fee", note: "30 September 2022", href: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12393&Mode=0" },
  "branch-liaison-project": { label: "RBI Master Direction: Branch, Liaison and Project Offices", note: "updated 18 May 2021", href: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=10404" },
  ecb: { label: "RBI Master Direction: External Commercial Borrowings", note: "updated 8 September 2026", href: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=11510" },
  fema: { label: "Foreign Exchange Management Act, 1999", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496326" },
  companies: { label: "Companies Act, 2013", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496128" },
  cgst: { label: "Central Goods and Services Tax Act, 2017", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496310" },
  igst: { label: "Integrated Goods and Services Tax Act, 2017", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496312" },
  wages: { label: "Code on Wages, 2019", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496699" },
  "social-security": { label: "Code on Social Security, 2020", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496700" },
  "industrial-relations": { label: "Industrial Relations Code, 2020", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496702" },
  llp: { label: "Limited Liability Partnership Act, 2008", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496127" },
  kyc: { label: "RBI (Commercial Banks – Know Your Customer) Directions, 2025", note: "updated 27 November 2026", href: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13141" },
  dpdp: { label: "Digital Personal Data Protection Act, 2023", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496508" },
  arbitration: { label: "Arbitration and Conciliation Act, 1996", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496493" },
  "civil-procedure": { label: "Code of Civil Procedure, 1908", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496430" },
  insolvency: { label: "Insolvency and Bankruptcy Code, 2016", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496276" },
  copyright: { label: "Copyright Act, 1957", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496733" },
  immigration: { label: "Immigration and Foreigners Act, 2025", note: "India Code", href: "https://indiacode.gov.in/handle/123456789/496587" },
  apostille: { label: "HCCH: countries in the Apostille Convention", note: "status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
  "treaty-uk": { label: "UK-India tax treaty texts", note: "GOV.UK", href: "https://www.gov.uk/government/publications/india-tax-treaties" },
  "treaty-usa": { label: "US-India tax treaty: technical explanation", note: "IRS, PDF", href: "https://www.irs.gov/pub/irs-trty/inditech.pdf" },
  "treaty-hong-kong": { label: "Hong Kong-India tax treaty: synthesised text", note: "Hong Kong IRD, PDF", href: "https://www.ird.gov.hk/eng/pdf/Synthesised_Text_HKSAR_India.pdf" },
} as const

export type RuleSourceId = keyof typeof ruleSources
