import { RuleSources } from "@/components/guide/RuleSources"
import Link from "@/components/SiteLink"
import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/company-registration-in-delhi"

const toc = [
  { id: "registrar", label: "Delhi now has two Registrars" },
  { id: "local", label: "What Delhi adds to the national process" },
  { id: "address", label: "Choosing a registered office in Delhi" },
  { id: "who", label: "Who should pick Delhi" },
  { id: "steps", label: "Steps and time" },
  { id: "visit", label: "Meet us in New Delhi" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Which Registrar of Companies covers New Delhi?", a: "Since 16 February 2026, Delhi-I covers New Delhi, South, South West, South East and East districts. Delhi-II covers the rest of Delhi." },
  { q: "How long does company registration in Delhi take?", a: "The filing stage takes 7 to 15 working days. A foreign-owned company needs 4 to 6 weeks in total, including the bank account." },
  { q: "Is professional tax payable in Delhi?", a: "No. Delhi does not charge professional tax." },
  { q: "Can I register a company in Delhi at a residential address?", a: "Yes, with a recent utility bill and the owner's no-objection letter. Using the home as a working office is a separate question, and local rules limit it." },
  { q: "Is there a company registration consultant near Connaught Place?", a: "Yes. AU Corporate is in the Surya Kiran Building on KG Marg, close to Connaught Place." },
  { q: "Can a Delhi company hire people in other states?", a: "Yes. The company registers for labour and tax rules in the states where its people work." },
]

const relatedCards = [
  { title: "Company registration in India", desc: "Types, cost and time.", href: "/company-registration-in-india" },
  { title: "Registration consultants", desc: "What we do and what we charge.", href: "/company-registration-consultants-india" },
  { title: "Gurugram", desc: "Next door, under Haryana rules.", href: "/company-registration-in-gurugram" },
  { title: "Noida", desc: "Next door, under Uttar Pradesh rules.", href: "/company-registration-in-noida" },
  { title: "Registered office service", desc: "An address in Delhi.", href: "/registered-office-service-india" },
  { title: "Contact us", desc: "Our offices and phone numbers.", href: "/contact" },
]

export default function CompanyRegistrationInDelhiPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Registration in Delhi: Which Registrar, Local Rules and Our Office"}
        description={"Company registration in Delhi with a CA firm near Connaught Place. Which of the two Delhi Registrars applies, stamp duty, shops registration and the steps."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Registration in Delhi" }]} />

      <GuideHero
        eyebrow={"City guide: Delhi"}
        title={"Company Registration in Delhi: Which Registrar, Local Rules and Our Office"}
        updated="22 December 2026"
        answer={<>You register a company in Delhi online, through the same national form used everywhere. Three things are local: which of the two Delhi Registrars you come under, the Delhi stamp duty, and registration under the Delhi shops law. Delhi has no professional tax. AU Corporate&apos;s head office is on KG Marg, near Connaught Place, so you can meet us, or do everything by video and courier.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="registrar" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Delhi now has two Registrars</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Since 16 February 2026 the old office for Delhi and Haryana has been split. Your registered office address decides which one you use.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Office</th><th scope="col" className="border border-gray-300 p-3 text-left">Districts</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Delhi-I</th><td className="border border-gray-300 p-3">New Delhi, South, South West, South East, East</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Delhi-II</th><td className="border border-gray-300 p-3">Central, North, North West, North East, West, Shahdara</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Haryana companies, including those in <Link href="/company-registration-in-gurugram" className="text-blue-800 font-semibold hover:underline">Gurugram</Link>, moved to a separate Registrar at Chandigarh. Filing is online, so you rarely visit. But the right office matters for letters, hearings and applications. If your company was formed earlier, check the office shown on the Ministry&apos;s portal before you reply to a notice.</p>

        <h2 id="local" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What Delhi adds to the national process</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Rule</th><th scope="col" className="border border-gray-300 p-3 text-left">Position in Delhi</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Stamp duty</th><td className="border border-gray-300 p-3">Charged on the incorporation papers; part of it rises with share capital</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shops registration</th><td className="border border-gray-300 p-3">Delhi Shops and Establishments Act, 1954</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax</th><td className="border border-gray-300 p-3">Not charged</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Labour welfare fund</th><td className="border border-gray-300 p-3">Applies to establishments with five or more employees</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST</th><td className="border border-gray-300 p-3">Registered with a Delhi address; each other state with a place of business needs its own</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="address" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Choosing a registered office in Delhi</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The address decides your Registrar and is printed on every invoice.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Connaught Place, Barakhamba Road, KG Marg:</strong> central offices, near banks and ministries.</li>
          <li><strong>Aerocity:</strong> beside the international airport, used by visiting teams.</li>
          <li><strong>Nehru Place, Okhla, Jasola:</strong> more space for technology and service firms.</li>
          <li><strong>Saket:</strong> newer offices in the south.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Many homes in Delhi are in areas where only limited office use is allowed. A home address can work for registration, but check the lease and local rules before you put staff there. You can also use our <Link href="/registered-office-service-india" className="text-blue-800 font-semibold hover:underline">registered office service</Link>.</p>

        <h2 id="who" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who should pick Delhi</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Delhi suits a head office that deals with ministries, regulators, embassies and trade bodies. It also suits companies that want a registered address in the capital while the team works elsewhere. For a large technology team, <Link href="/company-registration-in-noida" className="text-blue-800 font-semibold hover:underline">Noida</Link> and Gurugram usually offer more space for the money. For a comparison of cities, see <Link href="/india-entry-strategy" className="text-blue-800 font-semibold hover:underline">India entry strategy</Link>.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Steps and time</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Call with us, in the office or by video.</li>
          <li>We check the name and the address papers.</li>
          <li>Foreign papers are apostilled; Indian directors give PAN and Aadhaar.</li>
          <li>We file SPICe+ and receive the certificate, PAN and TAN in 7 to 15 working days.</li>
          <li>The bank opens the account.</li>
          <li>In the first months, the company files <Link href="/company-incorporation-in-india" className="text-blue-800 font-semibold hover:underline">INC-20A</Link> within 180 days and reports foreign-held shares in <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link> within 30 days of issue.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">A foreign-owned company should allow 4 to 6 weeks from complete documents.</p>

        <h2 id="visit" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Meet us in New Delhi</h2>
        <p className="text-gray-600 leading-relaxed mb-4"><strong>AU Corporate</strong>, 408, Surya Kiran Building, 19 KG Marg, New Delhi 110001. The office is a short walk from Connaught Place. Please <Link href="/free-consultation" className="text-blue-800 font-semibold hover:underline">book a time</Link> first, so that a Chartered Accountant is free to see you.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Register a Company in Delhi"} description={"Visit us on KG Marg or meet by video. The first consultation is free."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Government of NCT of Delhi, Labour Department", href: "https://labour.delhi.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Register a Company in Delhi"} description={"Visit us on KG Marg or meet by video. The first consultation is free."} />
    </main>
  )
}
