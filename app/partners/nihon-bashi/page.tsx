import { GuideAnswerBox } from "@/components/guide/GuideAnswerBox"
import Link from "@/components/SiteLink"
import { FaqAccordion } from "@/components/FaqAccordion"
import { OFFICES } from "@/lib/site"
import Image from "next/image"
import { Breadcrumb } from "@/components/Breadcrumb"
import { Reveal } from "@/components/Reveal"
import { InquiryButton } from "@/components/InquiryButton"
import { RelatedResources } from "@/components/RelatedResources"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Building2,
  Calculator,
  CalendarDays,
  CircleCheck,
  ClipboardList,
  FileCheck2,
  FileText,
  Globe2,
  Handshake,
  Landmark,
  MapPin,
  Mail,
  Percent,
  Phone,
  ExternalLink,
  Quote,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react"

const PAGE_URL = "https://www.theaucorp.com/partners/nihon-bashi"
const NB_SITE = "https://www.n-cpa.com/en/"
const NB_ANNOUNCE_EN = "https://www.n-cpa.com/en/au-corporate-alliance-en/"
const NB_ANNOUNCE_JA = "https://www.n-cpa.com/au-corporate-alliance/"
const NB_CONTACT = "https://www.n-cpa.com/en/contact-us/"

// Facts about Nihon-bashi International Accounting Firm on this page are
// taken from its official English website (https://www.n-cpa.com/en/) and
// its alliance announcement, checked 2 December 2026. Do not add claims
// about the firm that are not stated there.

const stats = [
  { value: "19 Oct 2026", label: "MOU signed" },
  { value: "2", label: "Independent firms" },
  { value: "2016", label: "AU Corporate established" },
  { value: "2009", label: "Nihon-bashi established" },
]

const firms = [
  {
    key: "au",
    country: "India",
    legalName: "AU Corporate Private Limited",
    logo: { src: "/logo.png", alt: "AU Corporate logo" },
    facts: [
      { label: "Offices", value: "New Delhi (head office) and Gurugram, India" },
      { label: "Established", value: "2016" },
      { label: "Led by", value: "Chartered Accountant Abhishek Jaiin" },
      { label: "Role in the alliance", value: "Professional services in India" },
    ],
  },
  {
    key: "nb",
    country: "Japan",
    legalName: "Nihon-bashi International Accounting Firm",
    logo: { src: "/images/partners/nihon-bashi-mark.png", alt: "Nihon-bashi International Accounting Firm logo" },
    facts: [
      { label: "Location", value: "Nihon-bashi, Tokyo, Japan" },
      { label: "Established", value: "February 2009" },
      { label: "Managing Partner", value: "Shunichi Nemoto (JICPA, USCPA, Certified Tax Accountant)" },
      { label: "Role in the alliance", value: "Professional services in Japan" },
    ],
  },
]

const corridorPoints = [
  {
    icon: CalendarDays,
    title: "A shared 31 March year end",
    desc: "Most Japanese groups close their books on 31 March, as Indian companies must. The Indian audit and the Japanese consolidation can run on one timetable.",
    href: "/japan-to-india/compliance-calendar",
    linkLabel: "Indian compliance calendar for Japanese groups",
  },
  {
    icon: Percent,
    title: "The India–Japan tax treaty",
    desc: "The double taxation avoidance agreement limits Indian tax on dividends paid to a Japanese parent to 10%, with a certificate of residence and Form 41.",
    href: "/japan-to-india/tax-and-social-security-treaties/india-japan-dtaa-guide",
    linkLabel: "India–Japan DTAA guide",
  },
  {
    icon: ShieldCheck,
    title: "Social security agreement",
    desc: "Employees posted between the two countries can stay in their home pension system for up to five years with a Certificate of Coverage.",
    href: "/japan-to-india/tax-and-social-security-treaties/india-japan-social-security-agreement",
    linkLabel: "India–Japan social security agreement",
  },
  {
    icon: Globe2,
    title: "Open route for Japanese investment",
    desc: "Most sectors in India allow 100% foreign ownership under the Automatic Route, and Press Note 3 does not apply to investors from Japan.",
    href: "/japan-to-india/subsidiary-vs-branch-vs-liaison-office-vs-llp",
    linkLabel: "Choosing an entity in India",
  },
]

const auServices = [
  {
    icon: Building2,
    title: "Indian company incorporation and subsidiary setup",
    desc: "Choosing between a wholly owned subsidiary, branch, liaison or project office, then the name approval, SPICe+ filing, PAN, TAN and bank account for a Japanese KK or GK's Indian entity.",
    href: "/india-subsidiary-registration",
    linkLabel: "India subsidiary registration",
  },
  {
    icon: Landmark,
    title: "FDI and FEMA/RBI compliance",
    desc: "Share valuation, receipt of capital from Japan, FC-GPR reporting within 30 days of allotment, the annual FLA return and later rounds of funding or intra-group loans.",
    href: "/fema-rbi-compliance",
    linkLabel: "FEMA and RBI compliance",
  },
  {
    icon: Scale,
    title: "Corporate tax, GST and transfer pricing",
    desc: "Indian corporate tax returns, GST registration and returns, TDS, India–Japan treaty claims and transfer pricing documentation for transactions with the Japanese parent.",
    href: "/corporate-tax-gst-transfer-pricing",
    linkLabel: "Corporate tax, GST and transfer pricing",
  },
  {
    icon: Calculator,
    title: "Accounting, payroll and financial reporting",
    desc: "Monthly bookkeeping, management reporting in the format and timetable your head office uses, statutory audit support, and payroll for local staff and chuzaiin.",
    href: "/accounting-reporting-audit-support",
    linkLabel: "Accounting, reporting and audit support",
  },
  {
    icon: FileCheck2,
    title: "Companies Act and ongoing statutory compliance",
    desc: "Board and general meetings, statutory registers, ROC filings such as AOC-4 and MGT-7, director KYC and the yearly compliance calendar for the Indian company.",
    href: "/secretarial-roc-compliance",
    linkLabel: "Secretarial and ROC compliance",
  },
  {
    icon: Users,
    title: "Payroll and expatriate services",
    desc: "Salary structuring, provident fund and state filings, and the Indian tax position of Japanese employees posted to India, including the Certificate of Coverage.",
    href: "/payroll-expat-services",
    linkLabel: "Payroll and expat services",
  },
]

const indiaChecklist = [
  "At least one director of the Indian company must have stayed in India for 182 days or more in the financial year.",
  "Japanese company documents are notarised, certified and apostilled by the Ministry of Foreign Affairs of Japan, with certified English translations.",
  "Share capital is reported to the Reserve Bank of India in Form FC-GPR within 30 days of allotting shares.",
  "Transactions with the Japanese parent need transfer pricing documentation that matches the Japanese local file.",
  "Incorporation usually takes 4 to 6 weeks once the apostilled documents reach India.",
]

const japanDesk = [
  {
    title: "Japanese-language communication",
    desc: "Where the head office prefers to discuss plans, approvals and documents in Japanese, the Japan Desk can involve Nihon-bashi's team in Tokyo alongside AU Corporate.",
  },
  {
    title: "Documents prepared in Japan",
    desc: "Coordination on the board resolutions, certificates and translations the Japanese parent prepares in Japan, so they match what Indian incorporation needs.",
  },
  {
    title: "Parent-side accounting and tax",
    desc: "Where the Japanese parent needs advice on its own accounting or Japanese tax treatment of the Indian investment, that work is handled by Nihon-bashi in Japan.",
  },
  {
    title: "One coordinated timetable",
    desc: "AU Corporate runs the Indian incorporation and compliance; the Japan Desk keeps the Japan-side steps aligned with it, from first plan to first audit.",
  },
]

const nbServices = [
  {
    title: "Company incorporation in Japan",
    desc: "Support with incorporating and establishing a business in Japan, one of the service areas listed on Nihon-bashi's official English website.",
  },
  {
    title: "Accounting and bookkeeping",
    desc: "Accounting outsourcing and reporting support for companies operating in Japan, including conversion work between Japanese GAAP, IFRS and US GAAP.",
  },
  {
    title: "Japanese tax filing and advisory",
    desc: "Corporate tax filing in Japan and closing support for foreign-affiliated companies, through the firm and its related tax advisory practice.",
  },
  {
    title: "Audit services",
    desc: "Statutory, IFRS and US GAAP audits, including audits of Japanese subsidiaries of overseas groups (Indian-owned companies among them), are provided by J-Bridge International Audit Firm, a related firm of Nihon-bashi International Accounting Firm.",
  },
  {
    title: "Financial advisory",
    desc: "Share valuation, due diligence support and internal control work, which can be relevant for acquisitions, investments and group restructuring in Japan.",
  },
  {
    title: "Ongoing accounting and regulatory support",
    desc: "Continuing accounting, tax and reporting support once the business in Japan is running, so the Japanese entity stays current year after year.",
  },
]

const japanChecklist = [
  "Which form the business in Japan should take, and what that means for the Indian parent's own reporting.",
  "Who in Japan will sign documents, hold the bank relationship and handle day-to-day administration.",
  "The financial year for the Japanese entity, and how its figures will feed into the Indian group's consolidation.",
  "How intra-group services, licences or loans between India and Japan will be priced and documented on both sides.",
  "The Indian overseas investment rules and filings the Indian parent must complete before and after investing.",
]

const principles = [
  {
    icon: Handshake,
    title: "Two independent firms",
    desc: "AU Corporate and Nihon-bashi International Accounting Firm are separate, independently owned firms. Neither is a branch, subsidiary or part of the other.",
  },
  {
    icon: MapPin,
    title: "Each works in its own jurisdiction",
    desc: "AU Corporate provides professional services in India. Nihon-bashi provides professional services in Japan. Each applies the law and practice of its own country.",
  },
  {
    icon: FileText,
    title: "Direct contracts with clients",
    desc: "Each firm contracts directly with its clients, issues its own engagement terms and fees, and remains responsible for the services it provides in its jurisdiction.",
  },
]

const steps = [
  { step: "01", title: "First conversation", desc: "You contact AU Corporate and describe the plan: entering India from Japan, entering Japan from India, or operating in both." },
  { step: "02", title: "Scoping both sides", desc: "AU Corporate identifies which work falls in India and which falls in Japan, and what needs to happen in what order." },
  { step: "03", title: "Introduction", desc: "Where your plan needs support in Japan, AU Corporate introduces you to Nihon-bashi, with your consent, and coordinates the scope with them." },
  { step: "04", title: "Separate engagements", desc: "You engage AU Corporate for the India work and Nihon-bashi for the Japan work, each under its own contract and terms." },
  { step: "05", title: "Coordination", desc: "With your permission, the two teams share the information each needs, so timelines, documents and filings line up across both countries." },
]

const responsibilities = [
  { area: "Setting up the local entity", india: "Indian company, branch, liaison or project office", japan: "Incorporation and establishment of the business in Japan" },
  { area: "Accounting and reporting", india: "Indian books, Ind AS / Indian GAAP reporting and group reporting packs", japan: "Japanese bookkeeping, reporting support and GAAP conversion" },
  { area: "Tax", india: "Indian corporate tax, GST, TDS and transfer pricing", japan: "Japanese tax filing and advisory" },
  { area: "Audit", india: "Audit coordination and support for the Indian statutory audit", japan: "Statutory, IFRS and US GAAP audits by J-Bridge International Audit Firm, a related firm of Nihon-bashi" },
  { area: "Regulatory filings", india: "FEMA/RBI reporting and Companies Act / ROC compliance", japan: "Accounting and regulatory support for the Japanese entity" },
  { area: "Client contract and fees", india: "Contracted and billed by AU Corporate", japan: "Contracted and billed by Nihon-bashi" },
]

const scenarios = [
  {
    tag: "Japan → India",
    title: "A Japanese manufacturer opening an Indian subsidiary",
    body: "A KK decides to set up a wholly owned company in India to serve Indian customers. AU Corporate handles the Indian incorporation, the inward remittance and FC-GPR reporting, and the first year's accounting and tax. Where the Japanese parent wants Japanese-side accounting or tax input on the investment, it can speak with Nihon-bashi in Tokyo.",
  },
  {
    tag: "India → Japan",
    title: "An Indian technology company establishing a presence in Japan",
    body: "An Indian software company wins its first Japanese clients and wants a local entity. AU Corporate advises on the Indian side, including the overseas investment and the parent's own compliance, and introduces the company to Nihon-bashi for incorporation, accounting and tax filing in Japan.",
  },
  {
    tag: "Both countries",
    title: "A group with entities in India and Japan",
    body: "A group already operating in both countries needs consistent year-end figures and intra-group pricing that holds up in each jurisdiction. Each firm prepares the work for its own country, and with the client's consent the two teams align timetables and the information they exchange.",
  },
]

const timeline = [
  { date: "February 2009", title: "Nihon-bashi International Accounting Firm established", desc: "Founded in Tokyo, Japan to serve foreign-owned companies in Japan and Japanese companies expanding overseas." },
  { date: "2016", title: "AU Corporate established", desc: "Founded in New Delhi, India by Chartered Accountant Abhishek Jaiin to help foreign companies set up and stay compliant in India." },
  { date: "19 October 2026", title: "Memorandum of Understanding signed", desc: "The two firms sign an MOU to work together on cross-border business support between Japan and India." },
  { date: "November 2026", title: "Alliance announced", desc: "Nihon-bashi publishes the announcement of its business alliance with AU Corporate on its English website." },
]

const prepareItems = [
  { icon: Building2, title: "Your group structure", desc: "Who will own the new entity, and the parent company's country, legal form and financial year." },
  { icon: ClipboardList, title: "Your business plan", desc: "What the entity will do, who its customers are, and when you need it operating." },
  { icon: Users, title: "Your people", desc: "Who will be directors or managers, and whether staff will be posted from the other country." },
  { icon: Landmark, title: "Your funding", desc: "How much capital you plan to invest at first, and whether intra-group loans or service fees are expected." },
]

const faqs = [
  {
    q: "Can Japanese companies receive assistance when establishing a business in India?",
    a: "Yes. AU Corporate supports Japanese companies entering India with Indian company incorporation and subsidiary setup, Foreign Direct Investment and FEMA/RBI compliance, corporate tax, GST and transfer pricing, accounting, payroll and financial reporting, and ongoing Companies Act compliance. Japanese companies can contact AU Corporate directly or be introduced through Nihon-bashi International Accounting Firm in Tokyo.",
  },
  {
    q: "What is the Japan Desk?",
    a: "When a Japanese company incorporates in India with AU Corporate, we can bring in a Japan Desk if needed. It works with Nihon-bashi International Accounting Firm in Tokyo on the Japan side of the project, such as Japanese-language communication with the head office, documents prepared in Japan and the parent's Japanese accounting and tax questions. The Indian incorporation and compliance stay with AU Corporate, and any Japan-side work is contracted with Nihon-bashi, with AU Corporate coordinating.",
  },
  {
    q: "Can Indian companies receive assistance when expanding into Japan?",
    a: "Yes. Through the business alliance, AU Corporate can introduce Indian companies to Nihon-bashi International Accounting Firm in Tokyo, Japan for company incorporation and business establishment in Japan, accounting and bookkeeping, Japanese tax filing and advisory, financial advisory and ongoing accounting support. Statutory, IFRS and US GAAP audits are provided by J-Bridge International Audit Firm, a related firm of Nihon-bashi. AU Corporate can coordinate the introduction, or you can contact Nihon-bashi directly; the Japan engagement itself is contracted with Nihon-bashi (or with J-Bridge for audits).",
  },
  {
    q: "Are AU Corporate and Nihon-bashi International Accounting Firm the same organisation?",
    a: "No. AU Corporate Private Limited and Nihon-bashi International Accounting Firm are independent firms. The relationship is a business alliance formalised by a Memorandum of Understanding signed on 19 October 2026. It is not a joint venture, and neither firm is a branch, subsidiary or part of the other.",
  },
  {
    q: "Can both firms coordinate on cross-border assignments?",
    a: "Yes. Depending on the client's requirements, the two firms coordinate to support cross-border business expansion, local incorporation, accounting, taxation and compliance between India and Japan. Each firm provides services in its own jurisdiction under a direct contract with the client, and information is shared between the firms only with the client's consent.",
  },
  {
    q: "When was the alliance formalised?",
    a: "AU Corporate Private Limited and Nihon-bashi International Accounting Firm signed a Memorandum of Understanding on 19 October 2026. Nihon-bashi published an announcement of the business alliance on its official English website.",
  },
  {
    q: "Do I need to sign separate agreements with each firm?",
    a: "Yes, if you use both. India work is contracted with AU Corporate and Japan work is contracted with Nihon-bashi International Accounting Firm. Each firm quotes and bills its own fees and is responsible for the services it provides.",
  },
  {
    q: "How do I get started?",
    a: "Contact AU Corporate. We handle the India side directly and, where your plans also involve Japan, coordinate the introduction to Nihon-bashi International Accounting Firm and keep both sides aligned. Indian companies considering Japan can also contact Nihon-bashi directly through its contact page at n-cpa.com/en/contact-us/.",
  },
  {
    q: "Can we work with the firms in English?",
    a: "Yes. AU Corporate works in English. Nihon-bashi International Accounting Firm describes English-language communication and international accounting expertise as central to how it serves foreign-owned companies in Japan.",
  },
  {
    q: "Does the alliance replace my existing auditors or tax advisers?",
    a: "No. You are free to keep your existing advisers in either country. The alliance gives you access to an independent firm in the other jurisdiction if you need one; it does not require you to use both firms.",
  },
  {
    q: "Is the alliance exclusive?",
    a: "No. It is a business alliance between two independent firms. AU Corporate continues to serve clients from many countries, and each firm decides independently which clients it accepts.",
  },
  {
    q: "How are fees charged?",
    a: "Each firm sets and bills its own fees for the work it does in its own country. AU Corporate quotes for the India work; Nihon-bashi quotes for the Japan work. There is no combined fee.",
  },
  {
    q: "Where can I verify the alliance?",
    a: "Nihon-bashi International Accounting Firm has published its announcement of the business alliance in English (n-cpa.com/en/au-corporate-alliance-en/) and in Japanese (n-cpa.com/au-corporate-alliance/). Both are linked in the partner profile on this page.",
  },
]

function SectionIntro({
  eyebrow,
  title,
  id,
  children,
  dark = false,
  center = true,
}: {
  eyebrow: string
  title: string
  id: string
  children?: React.ReactNode
  dark?: boolean
  center?: boolean
}) {
  return (
    <Reveal className={center ? "text-center mb-12 max-w-3xl mx-auto" : "mb-12 max-w-3xl"}>
      <p className={`text-xs font-semibold uppercase tracking-[0.18em] mb-3 ${dark ? "text-yellow-400" : "text-yellow-600"}`}>
        {eyebrow}
      </p>
      <h2 id={id} className={`text-3xl font-bold ${dark ? "text-white" : "text-[#081a42]"}`}>
        {title}
      </h2>
      <div className={`h-1 w-12 bg-yellow-400 rounded-full mt-4 ${center ? "mx-auto" : ""}`} aria-hidden="true" />
      {children && (
        <div className={`mt-5 leading-relaxed ${dark ? "text-white/75" : "text-gray-600"}`}>{children}</div>
      )}
    </Reveal>
  )
}

export default function NihonBashiPartnerPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Japan–India Business Alliance | AU Corporate × Nihon-bashi",
        description:
          "AU Corporate partners with Nihon-bashi International Accounting Firm in Japan to support Japanese businesses entering India and Indian businesses expanding into Japan through incorporation, accounting, taxation and compliance.",
        inLanguage: "en-IN",
        isPartOf: { "@id": "https://www.theaucorp.com/#website" },
        publisher: { "@id": "https://www.theaucorp.com/#organization" },
        about: [
          { "@id": "https://www.theaucorp.com/#organization" },
          { "@id": `${PAGE_URL}#nihon-bashi` },
        ],
        mentions: { "@id": `${PAGE_URL}#nihon-bashi` },
        dateModified: "2026-12-22",
      },
      {
        "@type": "Organization",
        "@id": "https://www.theaucorp.com/#organization",
        name: "AU Corporate",
        legalName: "AU Corporate Private Limited",
        url: "https://www.theaucorp.com/",
      },
      {
        "@type": "AccountingService",
        "@id": `${PAGE_URL}#nihon-bashi`,
        name: "Nihon-bashi International Accounting Firm",
        alternateName: "日本橋国際会計事務所",
        url: NB_SITE,
        logo: "https://www.theaucorp.com/images/partners/nihon-bashi-mark.png",
        image: "https://www.theaucorp.com/images/partners/nihon-bashi-logo.png",
        foundingDate: "2009-02",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tokyo",
          addressCountry: "JP",
        },
        areaServed: { "@type": "Country", name: "Japan" },
        employee: {
          "@type": "Person",
          name: "Shunichi Nemoto",
          jobTitle: "Managing Partner",
        },
        memberOf: [
          { "@type": "Organization", name: "Japanese Institute of Certified Public Accountants" },
          { "@type": "Organization", name: "Japan Federation of Certified Public Tax Accountants' Associations" },
        ],
        sameAs: [NB_SITE],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  }

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="max-w-7xl mx-auto px-4">
        <Breadcrumb items={[{ label: "Partners" }, { label: "Nihon-bashi Alliance (Japan)" }]} />
      </div>

      {/* HERO */}
      <section className="relative pt-16 pb-28 sm:pt-20 sm:pb-32 flex items-center justify-center text-center text-white overflow-hidden">
        <Image
          src="/images/pexels-amar-20624924.jpg"
          alt="City business district skyline, representing cross-border business between Japan and India"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#081a42]/90 via-[#081a42]/80 to-[#081a42]/95" />
        <Reveal className="relative z-10 max-w-3xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400 mb-4">
            India &middot; Japan Business Alliance
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Japan–India Business Support Through Our Alliance with Nihon-bashi
          </h1>
          <GuideAnswerBox title="Short answer">
            Nihon-bashi International Accounting Firm in Tokyo is AU Corporate&apos;s alliance partner for Japan, under an MOU dated 19 October 2026. AU Corporate handles incorporation, FEMA, tax and compliance in India; Nihon-bashi supports the Japan side when needed, and the two firms stay independent.
          </GuideAnswerBox>
          <p className="mt-5 text-base sm:text-lg text-white/85">
            AU Corporate in New Delhi, India and Nihon-bashi International
            Accounting Firm in Tokyo, Japan have formed a business alliance to support Japanese
            companies entering India and Indian companies expanding into Japan,
            from incorporation to accounting, tax and compliance.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <InquiryButton />
            <Button asChild variant="outline" className="bg-white/10 text-white border-white/40 hover:bg-white/20 hover:text-white">
              <a href="#how-it-works">
                How the alliance works <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </section>

      {/* KEY FACTS STRIP */}
      <section aria-label="Alliance key facts" className="relative z-10 -mt-16 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl border grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {stats.map((s, i) => (
            <div key={s.label} className={`p-5 sm:p-6 text-center ${i % 2 === 1 ? "border-l border-gray-100 md:border-l-0" : ""}`}>
              <p className="text-xl sm:text-2xl font-bold text-[#081a42]">{s.value}</p>
              <p className="text-xs uppercase tracking-wider text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* THE TWO FIRMS */}
      <section aria-labelledby="alliance-firms" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionIntro eyebrow="The Alliance at a Glance" title="Two Independent Firms, One Business Alliance" id="alliance-firms">
            Each firm advises in its own country. Together they give businesses moving
            between India and Japan a qualified professional firm on each side.
          </SectionIntro>

          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-6 md:gap-8 items-stretch">
            {firms.map((firm, i) => (
              <div key={firm.key} className={i === 1 ? "md:order-3" : "md:order-1"}>
                <Reveal delay={i * 0.1} className="h-full rounded-2xl border shadow-sm bg-white overflow-hidden flex flex-col">
                  <div className={`h-1.5 ${firm.key === "au" ? "bg-yellow-400" : "bg-sky-500"}`} aria-hidden="true" />
                  <div className="p-6 sm:p-8 flex flex-col flex-1">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-xl bg-gray-50 border flex items-center justify-center shrink-0">
                        <Image src={firm.logo.src} alt={firm.logo.alt} width={48} height={48} className="w-12 h-12 object-contain" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600">{firm.country}</p>
                        <h3 className="text-xl font-bold text-[#081a42] leading-snug">{firm.legalName}</h3>
                      </div>
                    </div>
                    <dl className="space-y-3 text-sm flex-1">
                      {firm.facts.map((fact) => (
                        <div key={fact.label} className="grid grid-cols-[8rem_1fr] sm:grid-cols-[8.5rem_1fr] gap-3 border-b border-gray-100 pb-3">
                          <dt className="text-gray-500">{fact.label}</dt>
                          <dd className="text-gray-800 font-medium">{fact.value}</dd>
                        </div>
                      ))}
                    </dl>
                    {firm.key === "nb" ? (
                      <a href="#about-partner" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#081a42] hover:text-yellow-600">
                        About our Japan partner <ArrowRight size={14} />
                      </a>
                    ) : (
                      <Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#081a42] hover:text-yellow-600">
                        About AU Corporate <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                </Reveal>
              </div>
            ))}
            <div className="md:order-2 flex md:flex-col items-center justify-center gap-3 text-center">
              <div className="w-16 h-16 rounded-full bg-[#081a42] flex items-center justify-center shadow-lg">
                <Handshake className="text-yellow-400" size={26} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">Business Alliance</p>
                <p className="text-sm text-gray-700 font-medium">MOU signed 19 Oct 2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW + QUOTE */}
      <section aria-labelledby="alliance-overview" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">Japan–India Business Alliance</p>
            <h2 id="alliance-overview" className="text-3xl font-bold text-[#081a42] mb-4">Local Expertise in Both Countries</h2>
            <div className="h-1 w-12 bg-yellow-400 rounded-full mb-5" aria-hidden="true" />
            <p className="text-gray-600 leading-relaxed mb-4">
              AU Corporate has entered into a business alliance with Nihon-bashi
              International Accounting Firm, an independent accounting and tax
              advisory firm based in Tokyo, Japan, to support businesses operating
              or planning to expand between India and Japan.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Through this alliance, both firms aim to make business expansion
              between India and Japan easier by connecting businesses with local
              professional expertise and coordinated support in both jurisdictions.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Moving into a new country means a new company law, a new tax system,
              new reporting formats and often a different way of working with
              regulators. With a firm on each side that knows its own rules, a
              business can plan the entity, the funding and the first year&apos;s
              filings in both countries without having to find and brief an
              unknown adviser on its own.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6">
            <Image
              src="/images/pexels-pixabay-164606.jpg"
              alt="Advisers reviewing financial documents in a meeting"
              width={1000}
              height={700}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="rounded-2xl w-full h-auto object-cover shadow-lg"
            />
            <figure className="relative bg-white rounded-2xl p-6 border-l-4 border-yellow-400 shadow-sm">
              <Quote className="absolute top-4 right-4 text-yellow-200" size={32} aria-hidden="true" />
              <blockquote className="text-[#081a42] font-medium leading-relaxed pr-8">
                &ldquo;Professionals in both countries will work together to support
                Japanese companies planning to enter or expand in India, and Indian
                companies planning to enter Japan.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm text-gray-500">
                From Nihon-bashi International Accounting Firm&apos;s announcement of the
                business alliance
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* WHY INDIA AND JAPAN */}
      <section aria-labelledby="why-corridor" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionIntro eyebrow="The India–Japan Corridor" title="Why Businesses Move Between India and Japan" id="why-corridor">
            Several features of the India–Japan relationship make cross-border
            structures easier to plan. Each point links to our detailed guide.
          </SectionIntro>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {corridorPoints.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08} className="h-full">
                <div className="h-full p-6 rounded-2xl bg-gradient-to-b from-yellow-50/70 to-white border flex flex-col">
                  <div className="w-12 h-12 rounded-lg bg-white border flex items-center justify-center mb-4 shadow-sm">
                    <c.icon className="text-[#081a42]" size={22} aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-[#081a42] leading-snug">{c.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">{c.desc}</p>
                  <Link href={c.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-800 hover:underline">
                    {c.linkLabel} <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* JAPAN -> INDIA */}
      <section aria-labelledby="japan-to-india" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <SectionIntro eyebrow="Japan → India · Provided by AU Corporate" title="Supporting Japanese Companies Entering India" id="japan-to-india" center={false}>
            For Japanese companies, India market entry usually starts with a wholly
            owned subsidiary and continues with years of FEMA, tax and company law
            compliance. AU Corporate acts as the Indian finance and compliance team
            for Japanese parents, reporting in the format and timetable the head
            office uses, with a{" "}
            <a href="#japan-desk" className="text-blue-800 font-semibold hover:underline">Japan Desk</a>{" "}
            available when you need support on the Japan side. For the step-by-step process, see our{" "}
            <Link href="/japan-to-india" className="text-blue-800 font-semibold hover:underline">
              guide to setting up a subsidiary in India from Japan
            </Link>
            .
          </SectionIntro>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {auServices.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="group h-full p-6 border rounded-2xl bg-white flex flex-col hover:shadow-lg transition-shadow duration-300">
                  <div className="w-12 h-12 rounded-lg bg-yellow-50 flex items-center justify-center mb-4">
                    <s.icon className="text-[#081a42]" size={22} aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-[#081a42] leading-snug">{s.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">{s.desc}</p>
                  <Link href={s.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-800 hover:underline">
                    {s.linkLabel} <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 grid md:grid-cols-[1fr_1.4fr] gap-8 items-start bg-white rounded-2xl border p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-bold text-[#081a42] mb-2">Five things Japanese parents should know about India</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Points that most often affect the timeline and the head-office approval.
                Our{" "}
                <Link href="/japan-to-india/incorporation-process" className="text-blue-800 font-semibold hover:underline">Japan incorporation steps</Link>{" "}
                answer many more.
              </p>
            </div>
            <ul className="space-y-3">
              {indiaChecklist.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-gray-700 leading-relaxed">
                  <CircleCheck className="text-yellow-500 shrink-0 mt-0.5" size={18} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* JAPAN DESK */}
      <section aria-labelledby="japan-desk" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1fr_1.3fr] gap-12 items-start">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">
              Japan Desk &middot; When You Need It
            </p>
            <h2 id="japan-desk" className="text-3xl font-bold text-[#081a42] mb-4">
              A Japan Desk for Japanese Companies Incorporating in India
            </h2>
            <div className="h-1 w-12 bg-yellow-400 rounded-full mb-5" aria-hidden="true" />
            <p className="text-gray-600 leading-relaxed mb-4">
              When a Japanese company incorporates in India with AU Corporate, we can
              bring in a Japan Desk if the client needs it. The Japan Desk works with
              our alliance partner, Nihon-bashi International Accounting Firm in Tokyo,
              on the parts of the project that sit in Japan.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              The Japan Desk is optional. Many Japanese groups work with AU Corporate
              directly in English; others prefer support on the Japan side as well.
              AU Corporate coordinates the Japan Desk; any Japan-side work is contracted
              with Nihon-bashi.
            </p>
            <div className="flex flex-wrap gap-3">
              <InquiryButton />
              <Button asChild variant="outline">
                <Link href="/japan-to-india/incorporation-process">
                  Incorporation process from Japan <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {japanDesk.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.08} className="h-full">
                <div className="h-full p-6 rounded-2xl border bg-gradient-to-br from-sky-50/70 to-white">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-full bg-[#081a42] text-yellow-400 text-xs font-bold flex items-center justify-center">{`0${i + 1}`}</span>
                    <h3 className="font-semibold text-[#081a42] leading-snug">{d.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{d.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INDIA -> JAPAN */}
      <section aria-labelledby="india-to-japan" className="py-20 bg-[#081a42] text-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionIntro eyebrow="India → Japan · Provided by Nihon-bashi" title="Supporting Indian Companies Entering Japan" id="india-to-japan" dark center={false}>
            Through this alliance, AU Corporate introduces Indian businesses expanding
            into Japan to Nihon-bashi International Accounting Firm in Tokyo, Japan. The firm serves
            foreign-owned companies operating in Japan and Japanese companies
            expanding overseas, and works in English. The service areas below are
            those listed on its official English website. AU Corporate coordinates the introduction; the Japan engagement itself is
            contracted with Nihon-bashi.
          </SectionIntro>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nbServices.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="h-full p-6 bg-white/[0.06] border border-white/15 rounded-2xl hover:bg-white/[0.1] transition-colors duration-300">
                  <div className="w-8 h-1 bg-sky-400 rounded-full mb-4" aria-hidden="true" />
                  <h3 className="font-semibold text-lg mb-3 text-white leading-snug">{s.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 grid md:grid-cols-[1fr_1.4fr] gap-8 items-start bg-white text-gray-800 rounded-2xl p-6 sm:p-8">
            <div>
              <h3 className="text-xl font-bold text-[#081a42] mb-2">Questions to settle before entering Japan</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                A short planning list for Indian companies. Japanese law and tax
                questions are for Nihon-bashi; the Indian parent&apos;s side is for
                AU Corporate.
              </p>
            </div>
            <ul className="space-y-3">
              {japanChecklist.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-gray-700 leading-relaxed">
                  <CircleCheck className="text-sky-500 shrink-0 mt-0.5" size={18} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <p className="mt-8 text-sm text-white/60">
            AU Corporate does not provide professional services in Japan. Services in
            Japan are provided by Nihon-bashi International Accounting Firm under its
            own engagement terms.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section aria-labelledby="how-it-works" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionIntro eyebrow="How Our Alliance Works" title="Coordinated Support, Independent Responsibility" id="how-it-works">
            Both firms operate independently and provide professional services in their
            respective jurisdictions. Depending on the client&apos;s requirements, the
            firms coordinate to support cross-border expansion, local incorporation,
            accounting, taxation and compliance.
          </SectionIntro>

          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="text-center p-6 rounded-2xl border bg-white">
                <div className="w-14 h-14 mx-auto rounded-full bg-yellow-50 flex items-center justify-center mb-4">
                  <p.icon className="text-[#081a42]" size={24} aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-[#081a42]">{p.title}</h3>
                <p className="text-sm text-gray-600">{p.desc}</p>
              </Reveal>
            ))}
          </div>

          <h3 className="text-xl font-bold text-[#081a42] mb-8 text-center">A typical cross-border engagement</h3>
          <div className="relative">
            <div className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-px bg-gray-200" aria-hidden="true" />
            <ol className="relative grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
              {steps.map((item, i) => (
                <li key={item.step} className="relative list-none">
                  <Reveal delay={i * 0.08}>
                    <div className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center font-bold mb-4 bg-white border-2 border-yellow-400 text-[#081a42]">
                      {item.step}
                    </div>
                    <h4 className="font-semibold text-base mb-2 text-[#081a42]">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* RESPONSIBILITY TABLE */}
      <section aria-labelledby="who-does-what" className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <SectionIntro eyebrow="Who Does What" title="Clear Responsibility in Each Country" id="who-does-what">
            Each firm contracts directly with its clients and remains responsible for
            the services it provides in its jurisdiction.
          </SectionIntro>
          <div className="overflow-x-auto rounded-2xl border border-gray-300 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <caption className="sr-only">Division of responsibilities between AU Corporate in India and Nihon-bashi International Accounting Firm in Japan</caption>
              <thead className="bg-[#081a42] text-white">
                <tr>
                  <th scope="col" className="p-4 text-left">Area</th>
                  <th scope="col" className="p-4 text-left"><span className="inline-block w-2 h-2 rounded-full bg-yellow-400 mr-2" aria-hidden="true" />India: AU Corporate</th>
                  <th scope="col" className="p-4 text-left"><span className="inline-block w-2 h-2 rounded-full bg-sky-400 mr-2" aria-hidden="true" />Japan: Nihon-bashi</th>
                </tr>
              </thead>
              <tbody>
                {responsibilities.map((row, i) => (
                  <tr key={row.area} className={i % 2 === 1 ? "bg-gray-50" : undefined}>
                    <th scope="row" className="p-4 text-left font-semibold text-[#081a42] border-t border-gray-200 align-top">{row.area}</th>
                    <td className="p-4 text-gray-700 border-t border-gray-200 align-top">{row.india}</td>
                    <td className="p-4 text-gray-700 border-t border-gray-200 align-top">{row.japan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SCENARIOS */}
      <section aria-labelledby="scenarios" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionIntro eyebrow="Where the Alliance Helps" title="Common Cross-Border Situations" id="scenarios">
            Illustrative examples of how businesses use the alliance. They are not
            descriptions of specific clients.
          </SectionIntro>
          <div className="grid md:grid-cols-3 gap-6">
            {scenarios.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1} className="h-full">
                <article className="h-full p-6 border rounded-2xl bg-white shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#081a42] bg-yellow-100 rounded-full px-3 py-1 mb-4">{s.tag}</span>
                  <h3 className="font-semibold text-lg mb-3 text-[#081a42] leading-snug">{s.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section aria-labelledby="alliance-timeline" className="py-20 bg-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <SectionIntro eyebrow="Milestones" title="How the Alliance Came Together" id="alliance-timeline" />
          <ol className="relative border-l-2 border-yellow-300 ml-3 space-y-10">
            {timeline.map((t, i) => (
              <li key={t.title} className="pl-8 relative">
                <span className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-white border-4 border-yellow-400" aria-hidden="true" />
                <Reveal delay={i * 0.06}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-1">{t.date}</p>
                  <h3 className="text-lg font-bold text-[#081a42] mb-1">{t.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{t.desc}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ABOUT THE JAPAN PARTNER */}
      <section aria-labelledby="about-partner" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">About Our Japan Partner</p>
            <h2 id="about-partner" className="text-3xl font-bold text-[#081a42] mb-4">Nihon-bashi International Accounting Firm</h2>
            <div className="h-1 w-12 bg-yellow-400 rounded-full mb-6" aria-hidden="true" />
            <Image
              src="/images/partners/nihon-bashi-logo.png"
              alt="Nihon-bashi International Accounting Firm (日本橋国際会計事務所) logo"
              width={841}
              height={117}
              sizes="(max-width: 768px) 90vw, 420px"
              loading="lazy"
              className="w-full max-w-[420px] h-auto mb-6"
            />
            <p className="text-gray-600 leading-relaxed mb-4">
              Nihon-bashi International Accounting Firm is an independent accounting
              firm in the Nihon-bashi district of Tokyo, established in February 2009.
              It provides accounting, tax and financial advisory services, and
              supports both foreign-owned companies doing business in Japan and
              Japanese companies expanding overseas, drawing on English-language
              communication and international accounting expertise.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              The firm works alongside its related practices, J-Bridge International
              Audit Firm and Nihon-bashi International Tax Advisory Firm, and is a
              member of the Japanese Institute of Certified Public Accountants and the
              Japan Federation of Certified Public Tax Accountants&apos; Associations.
              Its services include IFRS and US GAAP reporting work, incorporation in
              Japan, tax filing, valuation and due diligence. Statutory, IFRS and US GAAP
              audits, including audits of Japanese subsidiaries of overseas groups
              (Indian-owned companies among them), are provided by J-Bridge
              International Audit Firm, a related firm of Nihon-bashi International
              Accounting Firm.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              The firm is led by Managing Partner Shunichi Nemoto, a Certified Public
              Accountant (JICPA), US CPA (Washington State) and Certified Tax
              Accountant in Japan. On 19 October 2026 the firm signed a Memorandum of
              Understanding with AU Corporate Private Limited and announced the
              business alliance on its website.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Read Nihon-bashi&apos;s announcement:{" "}
              <a href={NB_ANNOUNCE_EN} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-800 hover:underline">English</a>
              {" "}&middot;{" "}
              <a href={NB_ANNOUNCE_JA} target="_blank" rel="noopener noreferrer" lang="ja" className="font-semibold text-blue-800 hover:underline">日本語</a>
              . AU Corporate&apos;s notice in Japanese:{" "}
              <Link href="/ja/japan-alliance" lang="ja" className="font-semibold text-blue-800 hover:underline">日本橋国際会計事務所との業務提携に関するお知らせ</Link>
            </p>
            <div className="flex flex-wrap gap-3">
              <InquiryButton />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-2xl border bg-white shadow-sm overflow-hidden">
            <div className="bg-[#081a42] px-6 sm:px-8 py-4">
              <h3 className="font-semibold text-lg text-white">Partner profile</h3>
            </div>
            <dl className="p-6 sm:p-8 space-y-3 text-sm">
              {[
                ["Firm", "Nihon-bashi International Accounting Firm (日本橋国際会計事務所)"],
                ["Location", "Nihon-bashi, Tokyo, Japan"],
                ["Established", "February 2009"],
                ["Managing Partner", "Shunichi Nemoto: JICPA, USCPA (Washington State), Certified Tax Accountant (Japan)"],
                ["Memberships", "Japanese Institute of Certified Public Accountants; Japan Federation of Certified Public Tax Accountants' Associations"],
                ["Related firms", "J-Bridge International Audit Firm; Nihon-bashi International Tax Advisory Firm"],
                ["Expertise", "Accounting, taxation, financial advisory and cross-border business support. Audits are provided by J-Bridge International Audit Firm"],
                ["Relationship with AU Corporate", "Business alliance (MOU signed 19 October 2026)"],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-1 sm:gap-3 border-b border-gray-100 pb-3 last:border-0">
                  <dt className="text-gray-500">{label}</dt>
                  <dd className="text-gray-800 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ABOUT AU CORPORATE */}
      <section aria-labelledby="about-au" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <Reveal className="md:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">About AU Corporate</p>
            <h2 id="about-au" className="text-3xl font-bold text-[#081a42] mb-4">Your Contact for the India Side</h2>
            <div className="h-1 w-12 bg-yellow-400 rounded-full mb-5" aria-hidden="true" />
            <p className="text-gray-600 leading-relaxed mb-4">
              AU Corporate Private Limited is a Chartered Accountant-led firm
              headquartered in New Delhi, India, established in 2016 and led by Chartered
              Accountant Abhishek Jaiin. We help foreign companies set up in India and
              then handle the accounting, FEMA/RBI, tax, secretarial and payroll
              compliance that follows.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Japanese clients can also read our detailed guides on{" "}
              <Link href="/japan-to-india/incorporation-process" className="text-blue-800 font-semibold hover:underline">the incorporation process from Japan</Link>,{" "}
              <Link href="/japan-to-india/subsidiary-vs-branch-vs-liaison-office-vs-llp" className="text-blue-800 font-semibold hover:underline">choosing between a subsidiary, branch or liaison office</Link>{" "}
              and{" "}
              <Link href="/japan-to-india/tax-and-social-security-treaties" className="text-blue-800 font-semibold hover:underline">the India–Japan tax treaty and social security agreement</Link>.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:order-1">
            <Image
              src="/images/pexels-followingnyc-16094899.jpg"
              alt="Office towers in a business district where corporate advisory work takes place"
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="rounded-2xl w-full h-auto object-cover shadow-lg"
            />
          </Reveal>
        </div>
      </section>

      {/* WHAT TO PREPARE */}
      <section aria-labelledby="what-to-prepare" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionIntro eyebrow="Getting Started" title="What to Have Ready for the First Conversation" id="what-to-prepare">
            You don&apos;t need everything decided. These four points let us give you a
            useful first answer on both the India and the Japan side.
          </SectionIntro>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {prepareItems.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="p-6 rounded-2xl border bg-white">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-9 h-9 rounded-full bg-[#081a42] text-yellow-400 text-sm font-bold flex items-center justify-center">{i + 1}</span>
                  <p.icon className="text-[#081a42]" size={20} aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-[#081a42] mb-1">{p.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section aria-labelledby="alliance-contact" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <SectionIntro eyebrow="Contact" title="Start the Conversation" id="alliance-contact">
            Contact AU Corporate for the India side and for coordinated support on both
            sides. Indian companies considering Japan can also contact Nihon-bashi
            International Accounting Firm directly for Japan-side enquiries.
          </SectionIntro>
          <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            <Reveal className="rounded-2xl bg-white border overflow-hidden flex flex-col">
              <div className="h-1.5 bg-yellow-400" aria-hidden="true" />
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7a5c00] mb-4">India side</p>
                <div className="flex items-center gap-4 mb-4">
                  <Image src="/logo.png" alt="AU Corporate logo" width={56} height={56} className="w-14 h-14 object-contain" />
                  <h3 className="font-semibold text-lg text-[#081a42]">AU Corporate Private Limited</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">
                  Your contact for India, and for coordinated India–Japan support.
                </p>
                <p className="text-sm text-gray-600 flex items-start gap-2 mb-3">
                  <MapPin className="shrink-0 mt-0.5 text-yellow-600" size={16} />
                  <span>
                    New Delhi: {OFFICES.newDelhi.lines}
                    <br />
                    Gurugram: {OFFICES.gurugram.lines}
                  </span>
                </p>
                <div className="space-y-2">
                  <a href="mailto:partner@theaucorp.com" className="text-sm text-gray-600 flex items-center gap-2 hover:text-yellow-600">
                    <Mail size={16} className="text-yellow-600 shrink-0" /> partner@theaucorp.com
                  </a>
                  <a href="tel:+919999010513" className="text-sm text-gray-600 flex items-center gap-2 hover:text-yellow-600">
                    <Phone size={16} className="text-yellow-600 shrink-0" /> +91-9999010513
                  </a>
                </div>
                <div className="mt-auto pt-6">
                  <InquiryButton />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="rounded-2xl bg-white border overflow-hidden flex flex-col">
              <div className="h-1.5 bg-[#081a42]" aria-hidden="true" />
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#081a42]/70 mb-4">Japan side</p>
                <div className="flex items-center gap-4 mb-4">
                  <Image src="/images/partners/nihon-bashi-mark.png" alt="Nihon-bashi International Accounting Firm logo" width={56} height={56} className="w-14 h-14 object-contain" />
                  <h3 className="font-semibold text-lg text-[#081a42]">
                    Nihon-bashi International Accounting Firm
                    <span lang="ja" className="block text-sm font-normal text-gray-500">日本橋国際会計事務所</span>
                  </h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">
                  Your contact in Japan. Indian companies considering Japan can contact the firm directly for
                  Japan-side enquiries.
                </p>
                <p className="text-sm text-gray-600 flex items-start gap-2 mb-3">
                  <MapPin className="shrink-0 mt-0.5 text-[#081a42]" size={16} />
                  <span>Nihon-bashi, Tokyo, Japan</span>
                </p>
                <p className="text-sm text-gray-600">
                  Statutory, IFRS and US GAAP audits are provided by its related firm, J-Bridge International Audit Firm.
                </p>
                <div className="mt-auto pt-6">
                  <Button asChild className="bg-[#081a42] text-white hover:bg-[#0d2a5c]">
                    <a href={NB_CONTACT} target="_blank" rel="noopener noreferrer">
                      Contact Nihon-bashi <ExternalLink className="ml-2 w-4 h-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="alliance-faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <SectionIntro eyebrow="FAQ" title="Frequently Asked Questions" id="alliance-faq" />
          <FaqAccordion faqs={faqs} />

          <div className="mt-10 flex gap-3 p-5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-600">
            <ShieldCheck className="shrink-0 text-[#081a42] mt-0.5" size={18} aria-hidden="true" />
            <p>
              AU Corporate Private Limited and Nihon-bashi International Accounting
              Firm are independent firms in a business alliance. The alliance is not a
              joint venture, and neither firm is a branch, subsidiary, agent or member
              of the other. Each firm provides services in its own jurisdiction under a
              direct contract with the client and is solely responsible for those
              services. Information on this page is general and is not legal, tax or
              accounting advice.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#081a42] text-center text-white">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Planning Business Between Japan and India?
          </h2>
          <p className="text-white/75 mb-8">
            Tell us whether you are entering India from Japan or expanding into Japan
            from India. We&apos;ll handle the India side and, where you need support in
            Japan, coordinate it through our alliance with Nihon-bashi International
            Accounting Firm.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-500">
              <Link href="/contact">
                Talk to AU Corporate <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-white/10 text-white border-white/40 hover:bg-white/20 hover:text-white">
              <a href={NB_CONTACT} target="_blank" rel="noopener noreferrer">
                Contact Nihon-bashi (Japan side) <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pb-16">
        <RelatedResources
          links={[
            { label: "Set Up a Subsidiary in India from Japan", href: "/japan-to-india", description: "The full guide for Japanese KKs and GKs entering India." },
            { label: "India Subsidiary Registration", href: "/india-subsidiary-registration", description: "AU Corporate's incorporation service for foreign parents." },
            { label: "FEMA and RBI Compliance", href: "/fema-rbi-compliance", description: "FC-GPR, FLA and foreign investment reporting in India." },
            { label: "UniproAsia Partnership", href: "/partners/uniproasia", description: "Our partner for Hong Kong, Singapore and Mainland China." },
          ]}
        />
      </div>
    </div>
  )
}
