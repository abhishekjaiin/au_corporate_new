import Link from "@/components/SiteLink"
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
  FileCheck2,
  FileText,
  Handshake,
  Landmark,
  MapPin,
  Mail,
  Phone,
  ExternalLink,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react"

const PAGE_URL = "https://www.theaucorp.com/partners/nihon-bashi"
const NB_SITE = "https://www.n-cpa.com/en/"
const NB_ANNOUNCEMENT = "https://www.n-cpa.com/en/au-corporate-alliance-en/"

const firms = [
  {
    key: "au",
    country: "India",
    name: "AU Corporate",
    legalName: "AU Corporate Private Limited",
    facts: [
      { label: "Headquarters", value: "New Delhi, India" },
      { label: "Established", value: "2016" },
      { label: "Led by", value: "Chartered Accountant Abhishek Jaiin" },
      { label: "Role in the alliance", value: "Professional services in India" },
    ],
    website: { href: "https://www.theaucorp.com/", label: "www.theaucorp.com" },
  },
  {
    key: "nb",
    country: "Japan",
    name: "Nihon-bashi",
    legalName: "Nihon-bashi International Accounting Firm",
    facts: [
      { label: "Location", value: "Nihonbashi, Tokyo, Japan" },
      { label: "Established", value: "February 2009" },
      { label: "Managing Partner", value: "Shunichi Nemoto" },
      { label: "Role in the alliance", value: "Professional services in Japan" },
    ],
    website: { href: NB_SITE, label: "www.n-cpa.com/en" },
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

// Service areas below are limited to those listed on Nihon-bashi
// International Accounting Firm's official English website
// (https://www.n-cpa.com/en/), checked 2 December 2026. Do not add services
// that are not listed there.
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
    desc: "Statutory audits and IFRS or US GAAP audits, including audits of Japanese subsidiaries of overseas groups, as listed by the firm and its related audit firm.",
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
  {
    step: "01",
    title: "First conversation",
    desc: "You contact either firm and describe the plan: entering India from Japan, entering Japan from India, or operating in both.",
  },
  {
    step: "02",
    title: "Scoping both sides",
    desc: "The firm you contacted identifies which work falls in India and which falls in Japan, and what needs to happen in what order.",
  },
  {
    step: "03",
    title: "Introduction",
    desc: "Where your plan needs support in the other country, you are introduced to the partner firm, with your consent, so you can discuss scope and fees directly.",
  },
  {
    step: "04",
    title: "Separate engagements",
    desc: "You engage AU Corporate for the India work and Nihon-bashi for the Japan work, each under its own contract and terms.",
  },
  {
    step: "05",
    title: "Coordination",
    desc: "With your permission, the two teams share the information each needs, so timelines, documents and filings line up across both countries.",
  },
]

const responsibilities = [
  { area: "Setting up the local entity", india: "Indian company, branch, liaison or project office", japan: "Incorporation and establishment of the business in Japan" },
  { area: "Accounting and reporting", india: "Indian books, Ind AS / Indian GAAP reporting and group reporting packs", japan: "Japanese bookkeeping, reporting support and GAAP conversion" },
  { area: "Tax", india: "Indian corporate tax, GST, TDS and transfer pricing", japan: "Japanese tax filing and advisory" },
  { area: "Audit", india: "Audit coordination and support for the Indian statutory audit", japan: "Audit services in Japan, as listed by the firm" },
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

const faqs = [
  {
    q: "Can Japanese companies receive assistance when establishing a business in India?",
    a: "Yes. AU Corporate supports Japanese companies entering India with Indian company incorporation and subsidiary setup, Foreign Direct Investment and FEMA/RBI compliance, corporate tax, GST and transfer pricing, accounting, payroll and financial reporting, and ongoing Companies Act compliance. Japanese companies can contact AU Corporate directly or be introduced through Nihon-bashi International Accounting Firm in Tokyo.",
  },
  {
    q: "Can Indian companies receive assistance when expanding into Japan?",
    a: "Yes. Through the business alliance, Indian companies can connect with Nihon-bashi International Accounting Firm in Tokyo for company incorporation and business establishment in Japan, accounting and bookkeeping, Japanese tax filing and advisory, audit and financial advisory, and ongoing accounting support. The Japan engagement is contracted directly with Nihon-bashi.",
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
    q: "Which firm should I contact first?",
    a: "Contact the firm in the country where you are based, or the one handling the country you are entering first. A Japanese company planning India can start with AU Corporate. An Indian company planning Japan can start with AU Corporate for the Indian side and an introduction, or contact Nihon-bashi directly through its website.",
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
    q: "Where can I verify the alliance?",
    a: "Nihon-bashi International Accounting Firm's announcement of the business alliance with AU Corporate is published on its official English website at n-cpa.com.",
  },
]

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
        dateModified: "2026-12-02",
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
        url: NB_SITE,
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
      <section className="relative min-h-[70vh] py-20 flex items-center justify-center text-center text-white overflow-hidden">
        <Image
          src="/images/pexels-amar-20624924.jpg"
          alt="City business district skyline, representing cross-border business between Japan and India"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#081a42]/80" />
        <Reveal className="relative z-10 max-w-3xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400 mb-4">
            AU Corporate &times; Nihon-bashi International Accounting Firm
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Japan–India Business Support Through Our Alliance with Nihon-bashi
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/85">
            AU Corporate in New Delhi and Nihon-bashi International Accounting
            Firm in Tokyo have formed a business alliance to support Japanese
            companies entering India and Indian companies expanding into Japan,
            from incorporation to accounting, tax and compliance.
          </p>
          <p className="mt-4 text-sm text-white/70">
            Memorandum of Understanding signed 19 October 2026 &middot; Two independent firms &middot; India and Japan
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <InquiryButton />
            <Button asChild variant="outline" className="bg-white/10 text-white border-white/40 hover:bg-white/20 hover:text-white">
              <a href={NB_ANNOUNCEMENT} target="_blank" rel="noopener noreferrer">
                Read Nihon-bashi&apos;s alliance announcement <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </section>

      {/* THE TWO FIRMS */}
      <section aria-labelledby="alliance-firms" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">
              The Alliance at a Glance
            </p>
            <h2 id="alliance-firms" className="text-3xl font-bold text-[#081a42]">
              Two Independent Firms, One Business Alliance
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Each firm advises in its own country. Together they give businesses
              moving between India and Japan a qualified professional contact on
              each side.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-6 md:gap-8 items-stretch">
            {firms.map((firm, i) => (
              <div key={firm.key} className={i === 1 ? "md:order-3" : "md:order-1"}>
                <Reveal delay={i * 0.1} className="h-full p-6 sm:p-8 border rounded-2xl shadow-sm bg-white flex flex-col">
                  <div className="flex items-center gap-4 mb-6">
                    {firm.key === "au" ? (
                      <Image
                        src="/logo.png"
                        alt="AU Corporate logo"
                        width={64}
                        height={64}
                        className="w-16 h-16 object-contain shrink-0"
                      />
                    ) : (
                      // Text wordmark used until Nihon-bashi provides an
                      // approved logo file for use on this site.
                      <div
                        role="img"
                        aria-label="Nihon-bashi International Accounting Firm wordmark"
                        className="w-16 h-16 shrink-0 rounded-xl bg-[#081a42] text-white flex flex-col items-center justify-center leading-none"
                      >
                        <span className="text-lg font-bold tracking-tight">NB</span>
                        <span className="text-[9px] uppercase tracking-widest text-yellow-400 mt-1">Tokyo</span>
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600">
                        {firm.country}
                      </p>
                      <h3 className="text-xl font-bold text-[#081a42] leading-snug">{firm.legalName}</h3>
                    </div>
                  </div>
                  <dl className="space-y-3 text-sm flex-1">
                    {firm.facts.map((fact) => (
                      <div key={fact.label} className="grid grid-cols-[8.5rem_1fr] gap-3 border-b border-gray-100 pb-3">
                        <dt className="text-gray-500">{fact.label}</dt>
                        <dd className="text-gray-800 font-medium">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <a
                    href={firm.website.href}
                    target={firm.key === "nb" ? "_blank" : undefined}
                    rel={firm.key === "nb" ? "noopener noreferrer" : undefined}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#081a42] hover:text-yellow-600"
                  >
                    {firm.key === "nb" ? "Visit Nihon-bashi International Accounting Firm's English website" : "AU Corporate home page"}
                    {firm.key === "nb" ? <ExternalLink size={14} /> : <ArrowRight size={14} />}
                  </a>
                </Reveal>
              </div>
            ))}
            <div className="md:order-2 flex md:flex-col items-center justify-center gap-3 text-center">
              <div className="w-14 h-14 rounded-full bg-yellow-50 border border-yellow-200 flex items-center justify-center">
                <Handshake className="text-[#081a42]" size={24} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">Business Alliance</p>
                <p className="text-sm text-gray-700 font-medium">MOU signed 19 Oct 2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section aria-labelledby="alliance-overview" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">
              Japan–India Business Alliance
            </p>
            <h2 id="alliance-overview" className="text-3xl font-bold text-[#081a42] mb-4">
              Local Expertise in Both Countries
            </h2>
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
              new reporting formats and often a different financial year. With a
              firm on each side that knows its own rules, a business can plan the
              entity, the funding and the first year&apos;s filings in both
              countries without having to find and brief an unknown adviser on its own.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Image
              src="/images/pexels-pixabay-164606.jpg"
              alt="Advisers from two firms reviewing financial documents in a meeting"
              width={1000}
              height={700}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="rounded-2xl w-full h-auto object-cover shadow-lg"
            />
          </Reveal>
        </div>
      </section>

      {/* JAPAN -> INDIA */}
      <section aria-labelledby="japan-to-india" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="mb-12 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">
              Japan &rarr; India &middot; Provided by AU Corporate
            </p>
            <h2 id="japan-to-india" className="text-3xl font-bold text-[#081a42] mb-4">
              Supporting Japanese Companies Entering India
            </h2>
            <p className="text-gray-600 leading-relaxed">
              For Japanese companies, India market entry usually starts with a
              wholly owned subsidiary and continues with years of FEMA, tax and
              company law compliance. AU Corporate acts as the Indian finance and
              compliance team for Japanese parents, reporting in the format and
              timetable the head office uses. For a step-by-step explanation of
              the process, see our{" "}
              <Link href="/japan-to-india" className="text-blue-800 font-semibold hover:underline">
                guide to setting up a subsidiary in India from Japan
              </Link>
              .
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {auServices.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="h-full p-6 border rounded-2xl bg-white flex flex-col">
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
        </div>
      </section>

      {/* INDIA -> JAPAN */}
      <section aria-labelledby="india-to-japan" className="py-20 bg-[#081a42] text-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="mb-12 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-400 mb-3">
              India &rarr; Japan &middot; Provided by Nihon-bashi
            </p>
            <h2 id="india-to-japan" className="text-3xl font-bold mb-4">
              Supporting Indian Companies Entering Japan
            </h2>
            <p className="text-white/75 leading-relaxed">
              Through this alliance, Indian businesses expanding into Japan can
              connect with Nihon-bashi International Accounting Firm in Tokyo. The
              firm serves foreign-owned companies operating in Japan and Japanese
              companies expanding overseas, and works in English. The service
              areas below are those listed on its{" "}
              <a href={NB_SITE} target="_blank" rel="noopener noreferrer" className="text-yellow-400 font-semibold hover:underline">
                official English website
              </a>
              ; scope and fees for any Japan engagement are agreed directly with Nihon-bashi.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nbServices.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="h-full p-6 bg-white text-gray-800 border rounded-2xl shadow-sm">
                  <h3 className="font-semibold text-lg mb-3 text-[#081a42] leading-snug">{s.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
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
          <Reveal className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">
              How Our Alliance Works
            </p>
            <h2 id="how-it-works" className="text-3xl font-bold text-[#081a42]">
              Coordinated Support, Independent Responsibility
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Both firms operate independently and provide professional services in
              their respective jurisdictions. Depending on the client&apos;s
              requirements, the firms coordinate to support cross-border expansion,
              local incorporation, accounting, taxation and compliance.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-3 gap-8 mb-16">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="text-center">
                <div className="w-14 h-14 mx-auto rounded-lg bg-yellow-50 flex items-center justify-center mb-4">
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
          <Reveal className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">
              Who Does What
            </p>
            <h2 id="who-does-what" className="text-3xl font-bold text-[#081a42]">
              Clear Responsibility in Each Country
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Each firm contracts directly with its clients and remains responsible
              for the services it provides in its jurisdiction.
            </p>
          </Reveal>
          <div className="overflow-x-auto rounded-xl border border-gray-300 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <caption className="sr-only">Division of responsibilities between AU Corporate in India and Nihon-bashi International Accounting Firm in Japan</caption>
              <thead className="bg-[#081a42] text-white">
                <tr>
                  <th scope="col" className="p-3 text-left">Area</th>
                  <th scope="col" className="p-3 text-left">India: AU Corporate</th>
                  <th scope="col" className="p-3 text-left">Japan: Nihon-bashi</th>
                </tr>
              </thead>
              <tbody>
                {responsibilities.map((row, i) => (
                  <tr key={row.area} className={i % 2 === 1 ? "bg-gray-50" : undefined}>
                    <th scope="row" className="p-3 text-left font-semibold text-[#081a42] border-t border-gray-200 align-top">{row.area}</th>
                    <td className="p-3 text-gray-700 border-t border-gray-200 align-top">{row.india}</td>
                    <td className="p-3 text-gray-700 border-t border-gray-200 align-top">{row.japan}</td>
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
          <Reveal className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">
              Where the Alliance Helps
            </p>
            <h2 id="scenarios" className="text-3xl font-bold text-[#081a42]">
              Common Cross-Border Situations
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Illustrative examples of how businesses use the alliance. They are not
              descriptions of specific clients.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {scenarios.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1} className="h-full">
                <article className="h-full p-6 border rounded-2xl bg-white shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-2">{s.tag}</p>
                  <h3 className="font-semibold text-lg mb-3 text-[#081a42] leading-snug">{s.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT THE JAPAN PARTNER */}
      <section aria-labelledby="about-partner" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">
              About Our Japan Partner
            </p>
            <h2 id="about-partner" className="text-3xl font-bold text-[#081a42] mb-4">
              Nihon-bashi International Accounting Firm
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Nihon-bashi International Accounting Firm is an independent accounting
              firm in the Nihonbashi district of Tokyo, established in February 2009.
              It provides accounting, tax, audit and financial advisory services, and
              supports both foreign-owned companies doing business in Japan and
              Japanese companies expanding overseas.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              The firm is led by Managing Partner Shunichi Nemoto, a Certified Public
              Accountant (JICPA), US CPA (Washington State) and Certified Tax
              Accountant in Japan. On 19 October 2026 the firm signed a Memorandum of
              Understanding with AU Corporate Private Limited and announced the
              business alliance on its English website.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-500">
                <a href={NB_SITE} target="_blank" rel="noopener noreferrer">
                  Nihon-bashi official English website <ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={NB_ANNOUNCEMENT} target="_blank" rel="noopener noreferrer">
                  Announcement of the AU Corporate alliance <ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="p-6 sm:p-8 bg-white border rounded-2xl">
            <h3 className="font-semibold text-lg mb-4 text-[#081a42]">Partner profile</h3>
            <dl className="space-y-3 text-sm">
              {[
                ["Firm", "Nihon-bashi International Accounting Firm"],
                ["Location", "Nihonbashi, Tokyo, Japan"],
                ["Established", "February 2009"],
                ["Managing Partner", "Shunichi Nemoto"],
                ["Expertise", "Accounting, taxation, audit, financial advisory and cross-border business support"],
                ["Relationship with AU Corporate", "Business alliance (MOU signed 19 October 2026)"],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-1 sm:gap-3 border-b border-gray-100 pb-3">
                  <dt className="text-gray-500">{label}</dt>
                  <dd className="text-gray-800 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ABOUT AU CORPORATE */}
      <section aria-labelledby="about-au" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <Reveal className="md:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">
              About AU Corporate
            </p>
            <h2 id="about-au" className="text-3xl font-bold text-[#081a42] mb-4">
              Your Contact for the India Side
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              AU Corporate Private Limited is a Chartered Accountant-led firm
              headquartered in New Delhi, established in 2016 and led by Chartered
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

      {/* CONTACT */}
      <section aria-labelledby="alliance-contact" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 mb-3">
              Contact
            </p>
            <h2 id="alliance-contact" className="text-3xl font-bold text-[#081a42]">
              Start the Conversation
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Contact AU Corporate about India, or about an introduction to Nihon-bashi
              for Japan. You can also contact Nihon-bashi directly through its website.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Reveal className="p-6 border rounded-xl bg-white">
              <h3 className="font-semibold text-lg mb-3 text-[#081a42]">India: AU Corporate</h3>
              <p className="text-sm text-gray-600 flex items-start gap-2 mb-3">
                <MapPin className="shrink-0 mt-0.5 text-yellow-600" size={16} />
                {OFFICES.newDelhi.lines}
              </p>
              <div className="space-y-2">
                <a href="mailto:partner@theaucorp.com" className="text-sm text-gray-600 flex items-center gap-2 hover:text-yellow-600">
                  <Mail size={16} className="text-yellow-600 shrink-0" /> partner@theaucorp.com
                </a>
                <a href="tel:+919999010513" className="text-sm text-gray-600 flex items-center gap-2 hover:text-yellow-600">
                  <Phone size={16} className="text-yellow-600 shrink-0" /> +91-9999010513
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="p-6 border rounded-xl bg-white">
              <h3 className="font-semibold text-lg mb-3 text-[#081a42]">Japan: Nihon-bashi</h3>
              <p className="text-sm text-gray-600 flex items-start gap-2 mb-3">
                <MapPin className="shrink-0 mt-0.5 text-yellow-600" size={16} />
                Nihonbashi, Tokyo, Japan
              </p>
              <a
                href={NB_SITE}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-600 flex items-center gap-2 hover:text-yellow-600"
              >
                <ExternalLink size={16} className="text-yellow-600 shrink-0" /> Contact details on n-cpa.com/en
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="alliance-faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 id="alliance-faq" className="text-3xl font-bold mb-12 text-center text-[#081a42]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-8">
            {faqs.map((item) => (
              <div key={item.q} className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-bold mb-2 text-[#081a42]">{item.q}</h3>
                <p className="text-gray-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTICE */}
      <section aria-label="Important information about the alliance" className="pb-4 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex gap-3 p-5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-600">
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
      <section className="py-20 bg-gray-100 text-center mt-16">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#081a42] mb-4">
            Planning Business Between Japan and India?
          </h2>
          <p className="text-gray-600 mb-8">
            Tell us whether you are entering India from Japan or expanding into Japan
            from India. We&apos;ll explain the India side and, where you need support in
            Japan, introduce you to Nihon-bashi International Accounting Firm.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-500">
              <Link href="/contact">
                Talk to AU Corporate <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href={NB_SITE} target="_blank" rel="noopener noreferrer">
                Visit Nihon-bashi <ExternalLink className="ml-2 w-4 h-4" />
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
