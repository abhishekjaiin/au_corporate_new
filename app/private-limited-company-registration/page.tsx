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

const PAGE_URL = "https://www.theaucorp.com/private-limited-company-registration"

const toc = [
  { id: "rules", label: "The rules on one page" },
  { id: "why", label: "Why most owners choose it" },
  { id: "shares", label: "Share capital: an example" },
  { id: "steps", label: "How registration works" },
  { id: "compare", label: "Private limited company, LLP or one person company?" },
  { id: "yearly", label: "What it must do each year" },
  { id: "convert", label: "Changing the structure later" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How many people are needed to register a private limited company?", a: "Two shareholders and two directors. The same two people can fill both roles, but one director must be resident in India." },
  { q: "What is the minimum capital for a private limited company in India?", a: "There is no minimum. Many small companies start with ₹1 lakh, but a working subsidiary should hold 12 to 18 months of costs." },
  { q: "Can a foreign company be the only shareholder?", a: "It can own all the value, but the law needs two names. A nominee holds one share on the parent's behalf." },
  { q: "Can a salaried person be a director?", a: "Usually yes, but they should check their employment contract first." },
  { q: "Is an audit compulsory for a private limited company?", a: "Yes, every year, even with no sales." },
  { q: "Can a private limited company be registered at a home address?", a: "Yes, with a utility bill and the owner's no-objection letter. A bank or GST officer may still want to see where the business works." },
  { q: "Can I close a private limited company if the business does not work?", a: "Yes. A company with no debts can be struck off. One with debts or staff usually goes through voluntary liquidation." },
]

const relatedCards = [
  { title: "Company registration in India", desc: "All company types compared.", href: "/company-registration-in-india" },
  { title: "LLP registration", desc: "When a partnership fits better.", href: "/llp-registration-in-india" },
  { title: "India subsidiary registration", desc: "A private limited company owned from abroad.", href: "/india-subsidiary-registration" },
  { title: "Nominee shareholder", desc: "The second shareholder rule.", href: "/nominee-shareholder-india" },
  { title: "Taxes for the company", desc: "Rates and due dates.", href: "/taxes-for-indian-subsidiary" },
  { title: "ESOPs", desc: "Share options for Indian staff.", href: "/esop-india-foreign-owned-companies" },
]

export default function PrivateLimitedCompanyRegistrationPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Private Limited Company Registration in India"}
        description={"Private limited company registration in India: who can own it, directors, share capital, a sample share split, yearly duties and how it compares with an LLP."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Private Limited Company" }]} />

      <GuideHero
        eyebrow={"Private limited company"}
        title={"Private Limited Company Registration in India"}
        updated="22 December 2026"
        answer={<>A private limited company is an Indian company with 2 to 200 shareholders whose shares are not offered to the public. The owners&apos; risk is limited to what they paid for their shares. You need two shareholders, two directors with one resident in India, and an address. There is no minimum capital. It is the structure most foreign companies choose, because they can own 100% of it in most sectors.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="rules" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The rules on one page</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Rule</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shareholders</th><td className="border border-gray-300 p-3">2 to 200, people or companies</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Directors</th><td className="border border-gray-300 p-3">2 to 15; at least one who stayed in India 182 days in the financial year</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Minimum capital</th><td className="border border-gray-300 p-3">None</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Name</th><td className="border border-gray-300 p-3">Ends with &quot;Private Limited&quot;</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sale of shares</th><td className="border border-gray-300 p-3">Restricted by the articles; no offer to the public</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Audit</th><td className="border border-gray-300 p-3">Every year, whatever the turnover</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax on profit</th><td className="border border-gray-300 p-3">About 25.17% under the concessional regime</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign ownership</th><td className="border border-gray-300 p-3">Up to 100% without approval in most sectors</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="why" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why most owners choose it</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Limited risk.</strong> If the company fails, the owners lose their shares, not their other property.</li>
          <li><strong>It lasts.</strong> A change of owner or director does not end the company.</li>
          <li><strong>Easy to fund.</strong> You can issue new shares to a parent, an investor or employees.</li>
          <li><strong>Known to everyone.</strong> Banks, landlords and large customers have a standard process for it.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">The price of this is paperwork. A private limited company needs board meetings, an audit and yearly filings even when it is quiet.</p>

        <h2 id="shares" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Share capital: an example</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Suppose a company starts with ₹10,00,000 in shares of ₹10 each.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Shareholder</th><th scope="col" className="border border-gray-300 p-3 text-left">Shares</th><th scope="col" className="border border-gray-300 p-3 text-left">Amount paid</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Parent company</th><td className="border border-gray-300 p-3">99,999</td><td className="border border-gray-300 p-3">₹9,99,990</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Nominee, holding for the parent</th><td className="border border-gray-300 p-3">1</td><td className="border border-gray-300 p-3">₹10</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>Authorised capital</strong> is the most the company may issue. <strong>Paid-up capital</strong> is what shareholders have paid. Set the authorised amount a little above your first need. The Ministry charges no form fee up to ₹15 lakh, and raising it later costs a fee and a filing. More in <Link href="/share-capital-for-indian-subsidiary" className="text-blue-800 font-semibold hover:underline">share capital</Link> and <Link href="/nominee-shareholder-india" className="text-blue-800 font-semibold hover:underline">nominee shareholder</Link>.</p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How registration works</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Fix the shareholders, directors, capital and address.</li>
          <li>Get digital signatures.</li>
          <li>Reserve the name in SPICe+ Part A.</li>
          <li>File SPICe+ Part B with the memorandum and articles.</li>
          <li>Receive the certificate, PAN and TAN.</li>
          <li>Open the bank account, pay for the shares and file INC-20A.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">The filing stage takes 7 to 15 working days. A foreign-owned company should allow 4 to 6 weeks in all. For each form, see <Link href="/company-incorporation-in-india" className="text-blue-800 font-semibold hover:underline">company incorporation</Link>.</p>

        <h2 id="compare" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Private limited company, LLP or one person company?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Question</th><th scope="col" className="border border-gray-300 p-3 text-left">Private limited</th><th scope="col" className="border border-gray-300 p-3 text-left">LLP</th><th scope="col" className="border border-gray-300 p-3 text-left">One person company</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Can a foreign company own it?</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Only in some sectors</td><td className="border border-gray-300 p-3">No</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Can it issue shares to investors?</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">No, it has partners</td><td className="border border-gray-300 p-3">No</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Yearly audit</th><td className="border border-gray-300 p-3">Always</td><td className="border border-gray-300 p-3">Above ₹40 lakh turnover or ₹25 lakh contribution</td><td className="border border-gray-300 p-3">Always</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax rate on profit</th><td className="border border-gray-300 p-3">About 25.17%</td><td className="border border-gray-300 p-3">30% plus surcharge and cess</td><td className="border border-gray-300 p-3">About 25.17%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Share options for staff</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">No</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="yearly" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What it must do each year</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>At least two board meetings a year if it qualifies as a small company, otherwise four. A company owned by another company does not count as small, so plan for four.</li>
          <li>An audit by an Indian Chartered Accountant.</li>
          <li>An annual general meeting, by 30 September for a March year end.</li>
          <li>Accounts and annual return to the Registrar.</li>
          <li>Income tax return, and monthly or quarterly tax and GST filings.</li>
          <li>With a foreign owner, the yearly FLA return to the RBI by 15 July.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">See <Link href="/annual-cost-of-running-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">what this costs in a year</Link>.</p>

        <h2 id="convert" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Changing the structure later</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A private limited company can become a public company when it wants to list, and an LLP can become a private limited company when it wants investors. Both need a fresh filing and new documents, and customers and banks must be told. It is easier to begin with the form you will need in three years.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Register a Private Limited Company"} description={"Tell us who the shareholders and directors will be. We will check the rules for your sector and quote a fixed fee."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "foreign-investment", "llp"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Register a Private Limited Company"} description={"Tell us who the shareholders and directors will be. We will check the rules for your sector and quote a fixed fee."} />
    </main>
  )
}
