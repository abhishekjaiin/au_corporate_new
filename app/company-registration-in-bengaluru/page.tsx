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

const PAGE_URL = "https://www.theaucorp.com/company-registration-in-bengaluru"

const toc = [
  { id: "when", label: "When to form your own company" },
  { id: "code", label: "Who owns the code?" },
  { id: "karnataka", label: "Karnataka rules, with the 2026 changes" },
  { id: "hire", label: "What hiring is like" },
  { id: "areas", label: "Pick the office by commute" },
  { id: "steps", label: "From decision to first payroll" },
  { id: "local-help", label: "If something needs a visit" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How long does company registration in Bangalore take?", a: "About 4 to 6 weeks from complete documents, including the bank account. Allow two to three weeks more before the first payroll." },
  { q: "Should I use an employer of record or register a company in Bengaluru?", a: "For a handful of people, an employer of record is quicker. Once you plan for about ten, your own company usually costs less per person and gives direct control of code and options." },
  { q: "Who owns software written by an Indian subsidiary?", a: "The Indian company, unless a written agreement assigns it to the parent. Put the assignment in the service agreement and in each employment contract." },
  { q: "How much professional tax is deducted in Bengaluru?", a: "₹200 a month on salaries of ₹25,000 or more, and ₹300 in February." },
  { q: "Does a Karnataka shops registration need renewal?", a: "Not since the September 2026 change. It stays valid until the business closes." },
  { q: "Can Indian staff receive share options in the foreign parent?", a: "Yes. Tax applies when they exercise, and the Indian company has reporting and withholding duties." },
  { q: "Is there a local contact in Bengaluru?", a: "We have associates in Bengaluru for work that needs a person there. Your main contact is our team in New Delhi and Gurugram." },
]

const relatedCards = [
  { title: "GCC setup", desc: "Entity, pricing and payroll for larger teams.", href: "/gcc-setup-india" },
  { title: "Hire without a company", desc: "Employer of record compared.", href: "/hire-employees-in-india-without-a-company" },
  { title: "ESOPs", desc: "Share options for Indian staff.", href: "/esop-india-foreign-owned-companies" },
  { title: "Company registration in India", desc: "Types, cost and time.", href: "/company-registration-in-india" },
  { title: "Hyderabad", desc: "The nearest rival for technology teams.", href: "/company-registration-in-hyderabad" },
]

export default function CompanyRegistrationInBengaluruPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Registration in Bengaluru for Software and Product Teams"}
        description={"Company registration in Bengaluru for foreign technology companies: when to form your own company, code ownership, Karnataka rules changed in 2026 and hiring."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Registration in Bengaluru" }]} />

      <GuideHero
        eyebrow={"City guide: Bengaluru"}
        title={"Company Registration in Bengaluru for Software and Product Teams"}
        updated="22 December 2026"
        answer={<>Foreign companies come to Bengaluru, also called Bangalore, to hire engineers. So the useful question is not only how to register a company, but when. Many start with a few people through an employer of record and form their own company as the team nears ten. Registration takes 4 to 6 weeks with the bank account. The points that cause trouble later are code ownership, share options and Karnataka&apos;s own employment rules, which changed in 2026.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="when" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When to form your own company</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Team in Bengaluru</th><th scope="col" className="border border-gray-300 p-3 text-left">Usual choice</th><th scope="col" className="border border-gray-300 p-3 text-left">Why</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1 to 5 people, testing the market</th><td className="border border-gray-300 p-3"><Link href="/hire-employees-in-india-without-a-company" className="text-blue-800 font-semibold hover:underline">Employer of record</Link></td><td className="border border-gray-300 p-3">Fast; no yearly filings</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">5 to 10, product work begins</th><td className="border border-gray-300 p-3">Start registration now</td><td className="border border-gray-300 p-3">It takes weeks, and moving staff takes a month or two more</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">More than 10</th><td className="border border-gray-300 p-3">Your own company</td><td className="border border-gray-300 p-3">Lower cost per person, direct control of code and options</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">50 or more</th><td className="border border-gray-300 p-3">Own company with a lease</td><td className="border border-gray-300 p-3">See <Link href="/gcc-setup-india" className="text-blue-800 font-semibold hover:underline">GCC setup</Link></td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Moving people from an employer of record means new contracts, new provident fund transfers and a decision on past service for gratuity. Agree who carries that cost before anyone signs.</p>

        <h2 id="code" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Who owns the code?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">By default, work by an employee belongs to the Indian employer, not to the parent abroad. Close the gap in three steps:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>The <strong>employment contract</strong> assigns inventions and code to the Indian company.</li>
          <li>The <strong>service agreement</strong> assigns them from the Indian company to the parent.</li>
          <li><strong>Contractors and employer-of-record staff</strong> sign their own assignment, because the employee rule does not cover them.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">An investor or buyer will ask for these papers. Collecting signatures from people who have left is slow.</p>

        <h2 id="karnataka" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Karnataka rules, with the 2026 changes</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Rule</th><th scope="col" className="border border-gray-300 p-3 text-left">Position</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shops registration</th><td className="border border-gray-300 p-3">Apply online within 30 days of starting. Since the September 2026 change, a certificate stays valid until the business closes, with no renewal</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Safety code</th><td className="border border-gray-300 p-3">The same 2026 law exempts some offices registered under the national safety code from state registration; the headcount test is worth checking for your office</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Professional tax</th><td className="border border-gray-300 p-3">₹200 a month on salaries of ₹25,000 or more, and ₹300 in February</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Labour welfare fund</th><td className="border border-gray-300 p-3">₹50 from each employee and ₹100 from the employer, once a year in January. The threshold fell to 10 employees in January 2026</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Leaving staff</th><td className="border border-gray-300 p-3">A service certificate within 7 days of a request; you may not keep original documents</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Technology companies in Karnataka have had a state exemption from standing orders, the formal rulebook larger employers must file. It comes with conditions, such as a committee on harassment and a grievance process. Ask us if it still covers you under the new national code.</p>

        <h2 id="hire" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What hiring is like</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Notice periods</strong> of 60 to 90 days are common, so a person who says yes in January may start in April.</li>
          <li><strong>Counter-offers</strong> are normal. Expect some accepted offers to fall through.</li>
          <li><strong>Share options</strong> are widely expected at product companies. Options over the foreign parent&apos;s shares are possible, with tax and reporting in India. See <Link href="/esop-india-foreign-owned-companies" className="text-blue-800 font-semibold hover:underline">ESOPs for foreign-owned companies</Link>.</li>
          <li><strong>Total cost</strong> is more than salary. See <Link href="/cost-of-hiring-employees-in-india" className="text-blue-800 font-semibold hover:underline">the cost of hiring</Link>.</li>
        </ul>

        <h2 id="areas" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Pick the office by commute</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Corridor</th><th scope="col" className="border border-gray-300 p-3 text-left">Known for</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Outer Ring Road, Bellandur, Marathahalli</th><td className="border border-gray-300 p-3">Large global centres</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Whitefield</th><td className="border border-gray-300 p-3">Campuses in the east, now on the metro</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Koramangala, HSR Layout, Indiranagar</th><td className="border border-gray-300 p-3">Start-ups and small product teams</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Electronic City</th><td className="border border-gray-300 p-3">Older campuses and electronics</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Hebbal, Manyata, Devanahalli</th><td className="border border-gray-300 p-3">North side, close to the airport; aerospace</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Traffic decides who will accept your offer. Many small teams take a flexible office in the centre for the first year and choose a corridor once they know where people live. Get the address papers for <Link href="/registered-office-service-india" className="text-blue-800 font-semibold hover:underline">registration</Link> from the operator before you pay.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">From decision to first payroll</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Weeks</th><th scope="col" className="border border-gray-300 p-3 text-left">Company</th><th scope="col" className="border border-gray-300 p-3 text-left">Team</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1 to 3</th><td className="border border-gray-300 p-3">Parent&apos;s papers signed and apostilled; <Link href="/company-name-registration-india" className="text-blue-800 font-semibold hover:underline">name</Link> chosen</td><td className="border border-gray-300 p-3">Offer letters drafted, to be signed by the new company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">3 to 5</th><td className="border border-gray-300 p-3">Incorporation filed with the Registrar for Karnataka, at Bengaluru</td><td className="border border-gray-300 p-3">Interviews continue</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">5 to 7</th><td className="border border-gray-300 p-3">Bank account; capital received</td><td className="border border-gray-300 p-3">Office agreement signed</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">7 to 9</th><td className="border border-gray-300 p-3">Shares issued and reported in <Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link>; state registrations</td><td className="border border-gray-300 p-3">First people join; provident fund starts</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Do not let the parent pay Indian salaries directly while you wait. It creates tax duties for the parent in India and leaves staff without provident fund.</p>

        <h2 id="local-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">If something needs a visit</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Company and payroll filings are done online from our offices in New Delhi and Gurugram. For the few things that are not, such as an inspection at your office or original papers to hand over, we have associates in Bengaluru.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Building a Team in Bengaluru?"} description={"Tell us how many people you plan to hire this year. We will tell you if it is time for your own company."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment", "wages", "copyright"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
          { label: "Government of Karnataka", href: "https://www.karnataka.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Building a Team in Bengaluru?"} description={"Tell us how many people you plan to hire this year. We will tell you if it is time for your own company."} />
    </main>
  )
}
