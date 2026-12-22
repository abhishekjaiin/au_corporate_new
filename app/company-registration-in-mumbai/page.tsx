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

const PAGE_URL = "https://www.theaucorp.com/company-registration-in-mumbai"

const toc = [
  { id: "licence", label: "First question: do you need a regulator?" },
  { id: "registrar", label: "Second question: Mumbai or Navi Mumbai Registrar?" },
  { id: "brands", label: "Consumer brands and importers" },
  { id: "payroll", label: "What payroll deducts in Mumbai" },
  { id: "areas", label: "Where companies take space" },
  { id: "order", label: "The right order for a Mumbai company" },
  { id: "local-help", label: "Local help in Mumbai" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Which Registrar of Companies covers Mumbai?", a: "Mumbai-I covers the Mumbai City and Mumbai Suburban districts. Thane, Navi Mumbai, Raigad and Palghar come under Mumbai-II at Navi Mumbai, since 16 February 2026." },
  { q: "Can a foreign company start a finance company in Mumbai?", a: "Yes, but it must register with the RBI before it lends. Decide this before incorporation, because it affects the name, purpose and capital." },
  { q: "How much professional tax is deducted in Mumbai?", a: "₹200 a month and ₹300 in February for men earning above ₹10,000. Women earning up to ₹25,000 a month pay nothing." },
  { q: "Is it cheaper to register in Navi Mumbai than in Mumbai?", a: "The state stamp duty is the same, because both are in Maharashtra. Office rent is lower in Navi Mumbai." },
  { q: "Can a foreign brand sell in India from a Mumbai company?", a: "Yes. Wholesale is open to full foreign ownership. Retail shops and online stores have extra conditions." },
  { q: "Does AU Corporate have people in Mumbai?", a: "We have associates in Mumbai who do local work when it is needed. Our own offices are in New Delhi and Gurugram, and we stay your contact throughout." },
]

const relatedCards = [
  { title: "Company registration in India", desc: "Types, cost and time.", href: "/company-registration-in-india" },
  { title: "Company name check", desc: "Words that need approval.", href: "/company-name-registration-india" },
  { title: "100% foreign ownership", desc: "Limits for insurance, retail and others.", href: "/can-a-foreign-company-own-100-percent-of-an-indian-company" },
  { title: "Pune", desc: "Three hours away, for engineering teams.", href: "/company-registration-in-pune" },
  { title: "India entry strategy", desc: "Compare cities and routes.", href: "/india-entry-strategy" },
]

export default function CompanyRegistrationInMumbaiPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Registration in Mumbai: Financial, Consumer and Trading Businesses"}
        description={"Company registration in Mumbai for foreign companies: Mumbai-I or Navi Mumbai Registrar, RBI, SEBI and IRDAI licences, professional tax and office areas."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Registration in Mumbai" }]} />

      <GuideHero
        eyebrow={"City guide: Mumbai"}
        title={"Company Registration in Mumbai: Financial, Consumer and Trading Businesses"}
        updated="22 December 2026"
        answer={<>Registering a company in Mumbai takes one online form, but two questions come first. Will your business need a licence from the RBI, SEBI or IRDAI? And is your office in the city or in Thane or Navi Mumbai, which now have a different Registrar? A business without a licence can be registered, with a bank account, in 4 to 6 weeks. A financial business should plan the licence before it picks a name or a capital amount.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="licence" className="text-2xl font-bold text-gray-900 mt-12 mb-4">First question: do you need a regulator?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Mumbai is home to the central bank, the securities regulator and the main stock exchanges, so many foreign owners come here for finance. In that case company registration is the easy part.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Your business</th><th scope="col" className="border border-gray-300 p-3 text-left">Regulator</th><th scope="col" className="border border-gray-300 p-3 text-left">What it changes before you register</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Lending or leasing</th><td className="border border-gray-300 p-3">RBI</td><td className="border border-gray-300 p-3">Minimum capital; the purpose clause; no lending until registered</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Payments, wallets, cross-border collection</th><td className="border border-gray-300 p-3">RBI</td><td className="border border-gray-300 p-3">Net worth rules; authorisation before launch</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Fund management, broking, research, investment advice</th><td className="border border-gray-300 p-3">SEBI</td><td className="border border-gray-300 p-3">Qualified people, net worth, office</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Insurance or insurance broking</th><td className="border border-gray-300 p-3">IRDAI</td><td className="border border-gray-300 p-3">Capital, name and ownership conditions</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Software sold to banks</th><td className="border border-gray-300 p-3">None, usually</td><td className="border border-gray-300 p-3">Your customer will still ask for audits and data rules in the contract</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Holding shares in group companies</th><td className="border border-gray-300 p-3">RBI, in some cases</td><td className="border border-gray-300 p-3">A test on assets and income decides</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Words such as &quot;finance&quot;, &quot;capital&quot; or &quot;insurance&quot; in the name can make the Registrar ask for the regulator&apos;s approval. If you do not plan a licensed business, <Link href="/company-name-registration-india" className="text-blue-800 font-semibold hover:underline">choose a name</Link> without them.</p>

        <h2 id="registrar" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Second question: Mumbai or Navi Mumbai Registrar?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">On 16 February 2026 the Mumbai office was split.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Registered office in</th><th scope="col" className="border border-gray-300 p-3 text-left">Registrar</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Mumbai City and Mumbai Suburban districts, such as Fort, BKC, Andheri and Powai</th><td className="border border-gray-300 p-3">Mumbai-I</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Thane, Navi Mumbai, Raigad and Palghar</th><td className="border border-gray-300 p-3">Mumbai-II, at Navi Mumbai</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A company that registers in Andheri and later moves to Airoli for cheaper space changes Registrar, even though its people travel on the same train line. The move needs a formal order, so think one lease ahead. Older companies should check their office on the Ministry&apos;s portal.</p>

        <h2 id="brands" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Consumer brands and importers</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Many foreign brands choose Mumbai for its ports, distributors, agencies and media. They need a different list from a bank:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Trademark first.</strong> File in India before you talk to distributors.</li>
          <li><strong>Importer code and GST.</strong> Goods cannot clear customs without them. See <Link href="/business-setup-in-india" className="text-blue-800 font-semibold hover:underline">business setup in India</Link>.</li>
          <li><strong>Product rules.</strong> Food needs a food safety licence, cosmetics need import registration, and many electrical goods need a quality mark.</li>
          <li><strong>Labels.</strong> Indian law asks for the importer&apos;s name, the retail price and other details on the pack.</li>
          <li><strong>Retail ownership rules.</strong> Wholesale is open to 100% foreign ownership. Shops and online stores have conditions. Check them <Link href="/can-a-foreign-company-own-100-percent-of-an-indian-company" className="text-blue-800 font-semibold hover:underline">here</Link>.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Warehouses are usually outside the city, around Bhiwandi and Panvel. Each is added to the GST registration as another place of business.</p>

        <h2 id="payroll" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What payroll deducts in Mumbai</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Item</th><th scope="col" className="border border-gray-300 p-3 text-left">Amount</th><th scope="col" className="border border-gray-300 p-3 text-left">When</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax, men earning above ₹10,000 a month</th><td className="border border-gray-300 p-3">₹200, and ₹300 in February</td><td className="border border-gray-300 p-3">Monthly</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax, women earning up to ₹25,000 a month</th><td className="border border-gray-300 p-3">Nil</td><td className="border border-gray-300 p-3">—</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Labour welfare fund</th><td className="border border-gray-300 p-3">₹25 from the employee and ₹75 from the employer</td><td className="border border-gray-300 p-3">Twice a year, for June and December</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The company needs two professional tax registrations: one for itself and one for its payroll. Professional tax cannot be more than ₹2,500 a person in a year. The labour welfare fund applies from five employees.</p>

        <h2 id="areas" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Where companies take space</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Bandra Kurla Complex:</strong> banks, funds and consulates. The address financial customers expect, at a price to match.</li>
          <li><strong>Nariman Point and Fort:</strong> law firms, shipping and older trading houses.</li>
          <li><strong>Lower Parel and Worli:</strong> media, consumer brands and head offices.</li>
          <li><strong>Andheri and Powai:</strong> technology, film and mid-sized firms near the airport.</li>
          <li><strong>Airoli, Vashi and Thane:</strong> large support teams at lower rent, under the Navi Mumbai Registrar.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Housing is expensive and commutes are long. Ask your first three hires where they live before you sign a lease.</p>

        <h2 id="order" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The right order for a Mumbai company</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Settle the licence question in writing.</li>
          <li>Fix the address, and so the Registrar.</li>
          <li>Sign and <Link href="/documents-required-to-register-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">apostille the parent&apos;s papers</Link>.</li>
          <li>File the <Link href="/company-incorporation-in-india" className="text-blue-800 font-semibold hover:underline">incorporation</Link>; allow 7 to 15 working days.</li>
          <li>Open the bank account, send the capital, issue shares and report them in <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link>.</li>
          <li>Apply for the licence, if you need one, in the company&apos;s name. This step can take many months, so budget for rent and salaries without income.</li>
        </ol>

        <h2 id="local-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Local help in Mumbai</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate works from New Delhi and Gurugram and has associates in Mumbai. Most steps are online, so many clients never need them. When a step does need a person on the spot, such as checking an office before you sign or taking papers to a bank branch, an associate does it and we stay your contact.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Planning a Company in Mumbai?"} description={"Tell us what you will sell and to whom. We will tell you if you need a licence before you spend money on registration."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment", "fema-reporting"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Reserve Bank of India", href: "https://www.rbi.org.in/" },
          { label: "Securities and Exchange Board of India", href: "https://www.sebi.gov.in/" },
          { label: "Government of Maharashtra", href: "https://www.maharashtra.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Planning a Company in Mumbai?"} description={"Tell us what you will sell and to whom. We will tell you if you need a licence before you spend money on registration."} />
    </main>
  )
}
