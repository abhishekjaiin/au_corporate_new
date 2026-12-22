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

const PAGE_URL = "https://www.theaucorp.com/secondment-to-india-gst-tax"

const toc = [
  { id: "models", label: "Four ways to send someone" },
  { id: "gst", label: "GST on the salary recharge" },
  { id: "example", label: "What GST means in cash: an example" },
  { id: "tax", label: "Income tax: two separate questions" },
  { id: "pf", label: "Provident fund: often forgotten" },
  { id: "contract", label: "What the secondment agreement should say" },
  { id: "order", label: "Before the first day in India" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is GST payable on salary reimbursed to a foreign parent?", a: "It can be. If the parent remains the real employer, the recharge can be taxed at 18% under reverse charge. With full credit and no invoice, a 2024 circular allows the value to be nil." },
  { q: "Is TDS required on salary reimbursement to the parent?", a: "This is disputed. A pure cost repayment may not be income of the parent, but tax officers often treat it as a service fee. Get an opinion before the first payment." },
  { q: "Does a seconded employee create a permanent establishment?", a: "Not automatically. The risk is low when the person works only for the Indian company, under its control and at its cost." },
  { q: "Must a seconded foreigner join the Indian provident fund?", a: "Yes, on full salary, unless they hold a certificate of coverage from a country that has an agreement with India." },
  { q: "Can we pay the salary abroad?", a: "Yes. Part or all can be paid at home, but the full salary for work in India is taxed in India and must go through Indian payroll tax." },
]

const relatedCards = [
  { title: "Payroll and expat services", desc: "Payroll, visas and registration.", href: "/payroll-expat-services" },
  { title: "Withholding tax and treaty rates", desc: "What applies to group payments.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Permanent establishment risk", desc: "How a parent becomes taxable in India.", href: "/usa-to-india/dtaa-pe-risk" },
  { title: "Cost of hiring in India", desc: "Compare a posting with a local hire.", href: "/cost-of-hiring-employees-in-india" },
  { title: "Employment visa and FRRO", desc: "Visas for US staff, step by step.", href: "/usa-to-india/expat-visa" },
  { title: "GST on exports and refunds", desc: "Turn GST credit into cash.", href: "/gst-lut-export-refund-india" },
]

export default function SecondmentToIndiaGstTaxPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Secondment to India: GST, Tax and Social Security"}
        description={"Sending staff to your Indian subsidiary? How GST, withholding tax, permanent establishment and provident fund apply, with an example and contract points."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Secondment to India" }]} />

      <GuideHero
        eyebrow={"Seconded staff"}
        title={"Secondment to India: GST, Tax and Social Security"}
        updated="22 December 2026"
        answer={<>When a foreign parent sends an employee to its Indian subsidiary and recharges the salary, three Indian taxes can apply. The recharge can be seen as a supply of manpower, with 18% GST paid by the Indian company. It can be seen as a fee, with withholding tax. And the employee can create a taxable presence for the parent. Courts have decided both ways since the Supreme Court&apos;s 2022 ruling, so the contract and the facts must show that the Indian company is the real employer.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="models" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Four ways to send someone</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Model</th><th scope="col" className="border border-gray-300 p-3 text-left">Who pays the salary</th><th scope="col" className="border border-gray-300 p-3 text-left">GST risk</th><th scope="col" className="border border-gray-300 p-3 text-left">Tax presence risk</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Local hire: the person resigns abroad and joins the Indian company</th><td className="border border-gray-300 p-3">Indian company, in India</td><td className="border border-gray-300 p-3">None</td><td className="border border-gray-300 p-3">Low</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dual contract: Indian contract for the posting, home job on hold</th><td className="border border-gray-300 p-3">Indian company; part may be paid at home and recharged</td><td className="border border-gray-300 p-3">Medium</td><td className="border border-gray-300 p-3">Low to medium</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Classic secondment: stays on the parent&apos;s payroll, full cost recharged</th><td className="border border-gray-300 p-3">Parent</td><td className="border border-gray-300 p-3">High</td><td className="border border-gray-300 p-3">Medium</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Service visit: the parent sends staff to deliver its own service</th><td className="border border-gray-300 p-3">Parent, which charges a fee</td><td className="border border-gray-300 p-3">GST on the fee</td><td className="border border-gray-300 p-3">High for long stays</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">If the posting is for two years or more, look first at the local hire. It removes most of the questions on this page.</p>

        <h2 id="gst" className="text-2xl font-bold text-gray-900 mt-12 mb-4">GST on the salary recharge</h2>
        <p className="text-gray-600 leading-relaxed mb-4">In 2022 the Supreme Court held, in the Northern Operating Systems case, that staff seconded by a group company were a taxable supply of manpower. The parent had kept the real power over their jobs.</p>

        <p className="text-gray-600 leading-relaxed mb-4">Since then:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>The tax department told its officers in December 2023 not to apply that ruling to every case without looking at the facts.</li>
          <li>Some High Courts and the tax tribunal have found for companies where the Indian company was the true employer.</li>
          <li>A 2024 circular says that if the Indian company can claim <strong>full credit</strong> and raises no invoice, the value can be treated as <strong>nil</strong>.</li>
        </ul>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Your Indian company</th><th scope="col" className="border border-gray-300 p-3 text-left">What many do</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Can claim full GST credit</th><td className="border border-gray-300 p-3">Rely on the circular, or pay and claim the credit. Keep the reasoning on file</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Cannot claim full credit, such as a hospital, school or lender</th><td className="border border-gray-300 p-3">Get an opinion first: GST here is a real cost</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="example" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What GST means in cash: an example</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The parent recharges ₹1 crore of salary for the year.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Step</th><th scope="col" className="border border-gray-300 p-3 text-left">Amount</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">GST at 18%, paid in cash by the Indian company</th><td className="border border-gray-300 p-3">₹18 lakh</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Credit claimed in the same return</th><td className="border border-gray-300 p-3">₹18 lakh</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Final cost with full credit</th><td className="border border-gray-300 p-3">Nil, but cash is tied up</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Final cost with no credit</th><td className="border border-gray-300 p-3">₹18 lakh</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">An exporter can ask for the credit back as a <Link href="/gst-lut-export-refund-india" className="text-blue-800 font-semibold hover:underline">refund</Link>.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Income tax: two separate questions</h2>
        <p className="text-gray-600 leading-relaxed mb-4"><strong>1. Is the recharge a fee?</strong> If the Indian company only repays salary at cost, there is an argument that it is not income of the parent. Officers often disagree and call it a technical service fee. Some companies apply for a certificate at a lower rate before the first payment. Add no mark-up to the recharge.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>2. Does the person create a permanent establishment?</strong> The risk rises when they work for the parent&apos;s benefit, sign contracts for it, or report only to it. If a presence exists, India can tax a share of the parent&apos;s profit at the foreign company rate of 35% plus surcharge and cess.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>The employee&apos;s own salary</strong> is taxed in India from the first day of work here, wherever it is paid. The Indian company deducts the tax each month. Treaties exempt short stays, usually up to 183 days, but only if the Indian company does not bear the cost.</p>

        <h2 id="pf" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Provident fund: often forgotten</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A foreign national working in India is an international worker. Provident fund is due on the <strong>full</strong> salary, with no upper limit: 12% from the employee and 12% from the employer.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Exempt</strong> if the home country has a social security agreement with India and the person holds a certificate of coverage.</li>
          <li><strong>Not exempt</strong> from countries with no agreement, such as the UAE, Singapore, China, Russia, Taiwan, Italy, Ireland, Poland, Israel, New Zealand, Malaysia and Saudi Arabia.</li>
          <li>On salary of ₹1 crore, both shares together come to ₹24 lakh a year. Budget for it.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">See the guide for <Link href="/japan-to-india/tax-and-social-security-treaties" className="text-blue-800 font-semibold hover:underline">Japan</Link>, <Link href="/germany-to-india/german-employees-in-india-ssa" className="text-blue-800 font-semibold hover:underline">Germany</Link>, <Link href="/australia-to-india/foreign-employee-treaty-ssa" className="text-blue-800 font-semibold hover:underline">Australia</Link> or <Link href="/uk-to-india/uk-employees-in-india-dcc" className="text-blue-800 font-semibold hover:underline">the UK</Link>.</p>

        <h2 id="contract" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What the secondment agreement should say</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>The Indian company directs the daily work, sets goals and approves leave.</li>
          <li>It can send the person back or end the posting.</li>
          <li>It bears the full cost and the risk of the work.</li>
          <li>The person does not sign contracts for the parent while in India.</li>
          <li>The home job is on hold. Pension and insurance continue only to protect rights.</li>
          <li>The recharge is at cost, with payslips as proof.</li>
          <li>A separate letter of appointment from the Indian company.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">Then live by it. In audits, emails and reporting lines count for more than the paper.</p>

        <h2 id="order" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Before the first day in India</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Choose the model and test the tax result.</li>
          <li>Sign the Indian appointment letter and the agreement.</li>
          <li>Apply for the certificate of coverage at home, if there is one.</li>
          <li>Apply for an <Link href="/usa-to-india/expat-visa" className="text-blue-800 font-semibold hover:underline">employment visa</Link>.</li>
          <li>Get the person a PAN and add them to Indian payroll.</li>
          <li>Register with the immigration office within 14 days of arrival for stays above 180 days.</li>
        </ol>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Sending Someone to India?"} description={"Tell us the home country, the salary and the length of the posting. We will compare the four models with the tax and provident fund cost of each."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["cgst", "social-security", "immigration"]} />
        <GuideSources sources={[
          { label: "GST portal", href: "https://www.gst.gov.in/" },
          { label: "Income Tax Department of India", href: "https://www.incometax.gov.in/" },
          { label: "Employees' Provident Fund Organisation", href: "https://www.epfindia.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Sending Someone to India?"} description={"Tell us the home country, the salary and the length of the posting. We will compare the four models with the tax and provident fund cost of each."} />
    </main>
  )
}
