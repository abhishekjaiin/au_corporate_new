import { RuleSources } from "@/components/guide/RuleSources"
import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"

const PAGE_URL = "https://www.theaucorp.com/terminating-employees-in-india"

const toc = [
  { id: "two", label: "Two groups, two sets of rules" },
  { id: "reasons", label: "Four kinds of exit" },
  { id: "retrench", label: "Retrenchment step by step" },
  { id: "large", label: "When you need government approval" },
  { id: "final", label: "Final settlement checklist" },
  { id: "safe", label: "How to lower the risk" },
  { id: "home", label: "What surprises foreign employers" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Is at-will employment allowed?", a: "No. A contract clause saying so does not remove the legal rules on notice, reasons and compensation." },
  { q: "How much notice is required?", a: "For workers with a year of service, at least one month in writing with reasons, or pay instead. Contracts often give one to three months. Large factories, mines and plantations need three." },
  { q: "Can we end employment during probation?", a: "Yes, with the shorter notice in the contract. Keep a short written reason." },
  { q: "Is severance pay compulsory?", a: "For workers who are retrenched, 15 days' average pay for each year is compulsory. For managers it depends on the contract. Gratuity is separate." },
  { q: "Can we lay off ten people at once?", a: "Yes, in an office, by following the steps for each person. Government approval applies to factories, mines and plantations with 300 or more workers." },
  { q: "Can a dismissed employee go to court?", a: "Workers can raise a dispute with the labour authority, usually within two years. Managers can sue under the contract. Written reasons and full payment are your best protection." },
]

const relatedCards = [
  { title: "Labour codes", desc: "The four codes and the 50% wage rule.", href: "/new-labour-codes-india-50-percent-wage-rule-gratuity" },
  { title: "Payroll service", desc: "Final pay, provident fund and tax forms.", href: "/payroll-expat-services" },
  { title: "Cost of hiring", desc: "Plan exits into the budget.", href: "/cost-of-hiring-employees-in-india" },
  { title: "Closing the company", desc: "When the whole team goes.", href: "/how-to-close-an-indian-subsidiary" },
]

export default function TerminatingEmployeesInIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Terminating Employees in India: Notice, Pay and Paperwork for Foreign Employers"}
        description={"How a foreign employer ends employment in India: no at-will rule, notice, 15 days pay per year, two-day final settlement and what counts as a worker."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Ending Employment" }]} />

      <GuideHero
        eyebrow={"Ending employment"}
        title={"Terminating Employees in India: Notice, Pay and Paperwork for Foreign Employers"}
        updated="22 December 2026"
        answer={<>India has no at-will employment. You need a reason, the notice in the contract and full payment of dues. For staff who count as workers with a year of service, the Industrial Relations Code requires one month&apos;s notice, or pay instead, and 15 days&apos; average pay for each year. Final wages are due within two working days of leaving. Approval is needed only in large factories, mines and plantations.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="two" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Two groups, two sets of rules</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">&quot;Worker&quot; under the Code</th><th scope="col" className="border border-gray-300 p-3 text-left">Managers and higher-paid supervisors</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who</th><td className="border border-gray-300 p-3">Manual, technical, clerical, operational and skilled staff, whatever the pay</td><td className="border border-gray-300 p-3">Mainly managerial or administrative roles; supervisors earning more than ₹18,000 a month</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">What decides the exit</th><td className="border border-gray-300 p-3">The Code and the contract</td><td className="border border-gray-300 p-3">The contract, company policy and state shops law</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Pay for each year of service</th><td className="border border-gray-300 p-3">15 days&apos; average pay on retrenchment</td><td className="border border-gray-300 p-3">Only if the contract says so</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Gratuity</th><td className="border border-gray-300 p-3">Yes, if eligible</td><td className="border border-gray-300 p-3">Yes, if eligible</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Final wages in two working days</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Yes</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The job title does not decide it. A &quot;Manager&quot; who has no team and makes no decisions may be a worker. Software engineers are an open question, so many employers follow the worker rules to be safe.</p>

        <h2 id="reasons" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Four kinds of exit</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Reason</th><th scope="col" className="border border-gray-300 p-3 text-left">Process</th><th scope="col" className="border border-gray-300 p-3 text-left">Pay</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Resignation</th><td className="border border-gray-300 p-3">Written resignation, notice served or paid</td><td className="border border-gray-300 p-3">Dues only</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Poor performance</th><td className="border border-gray-300 p-3">Written goals, feedback, time to improve, then notice</td><td className="border border-gray-300 p-3">Notice and dues; 15 days a year may be claimed</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Misconduct</th><td className="border border-gray-300 p-3">Charge letter, chance to reply, fair inquiry, written decision</td><td className="border border-gray-300 p-3">Dues; gratuity can be reduced only in limited cases</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Role no longer needed (retrenchment)</th><td className="border border-gray-300 p-3">Notice with reasons, last in first out, notice to the government</td><td className="border border-gray-300 p-3">One month&apos;s notice, 15 days a year, dues</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The end of a fixed-term contract on its agreed date is not retrenchment.</p>

        <h2 id="retrench" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Retrenchment step by step</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Write down the business reason.</strong> Lost contract, closed product, merged team.</li>
          <li><strong>Choose people by a rule.</strong> Within each category, the last person hired normally goes first. If you choose differently, record why.</li>
          <li><strong>Give one month&apos;s written notice with the reason</strong>, or pay a month&apos;s wages instead.</li>
          <li><strong>Pay compensation at the same time:</strong> 15 days&apos; average pay for each completed year, and for a part of more than six months.</li>
          <li><strong>Send notice to the labour authority</strong> in the set form.</li>
          <li><strong>Pay into the re-skilling fund</strong> where it applies to your establishment: 15 days&apos; last wages for each person.</li>
          <li><strong>Pay everything else</strong> within two working days.</li>
          <li><strong>Offer the job again first.</strong> If you hire for the same work within a year, former staff have preference.</li>
        </ol>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Example</h3>

        <p className="text-gray-600 leading-relaxed mb-4">A support engineer who counts as a worker earns ₹60,000 a month and has worked for 3 years and 8 months. The part-year is above six months, so 4 years count. Taking 15 days&apos; pay as half a month, compensation is ₹30,000 × 4 = ₹1,20,000. Notice pay is ₹60,000 if the month is not worked. Unused leave, bonus and gratuity, if eligible, come on top.</p>

        <h2 id="large" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When you need government approval</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Prior approval applies to <strong>factories, mines and plantations with 300 or more workers</strong>. There, notice is three months. An office or software centre does not fall under this chapter, whatever its size.</p>

        <p className="text-gray-600 leading-relaxed mb-4">If you close a whole undertaking with 50 or more workers, give the government 60 days&apos; notice.</p>

        <h2 id="final" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Final settlement checklist</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Item</th><th scope="col" className="border border-gray-300 p-3 text-left">Note</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Salary to the last day</th><td className="border border-gray-300 p-3">Within two working days of leaving</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Notice pay</th><td className="border border-gray-300 p-3">If notice is not worked</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Unused earned leave</th><td className="border border-gray-300 p-3">By policy and law</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Gratuity</th><td className="border border-gray-300 p-3">After five years; for fixed-term staff after one year</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Bonus and variable pay</th><td className="border border-gray-300 p-3">By law and contract</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Expense claims</th><td className="border border-gray-300 p-3">Collect them before the last day</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Provident fund</th><td className="border border-gray-300 p-3">Mark the exit date so the person can move the balance</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax form</th><td className="border border-gray-300 p-3">Salary certificate after the year or quarter closes</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Papers</th><td className="border border-gray-300 p-3">Relieving letter and experience letter</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Company property</th><td className="border border-gray-300 p-3">Laptop, access, keys, signed return list</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Indian employers ask new staff for a relieving letter. Holding it back causes more disputes than the money.</p>

        <h2 id="safe" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to lower the risk</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Put notice, probation, transfer and reasons for ending in every contract. Three to six months&apos; probation is common.</li>
          <li>Keep reviews in writing. A sudden poor rating before an exit looks bad.</li>
          <li>Offer a mutual separation with a small extra payment. The person resigns and signs a settlement.</li>
          <li>Never use an email from head office as the termination letter. The Indian company is the employer and must sign it.</li>
          <li>Do not dismiss during maternity leave. It is unlawful and carries penalties.</li>
          <li>Check state rules. Shops and establishment laws differ, for example on notice.</li>
        </ul>

        <h2 id="home" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What surprises foreign employers</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Used to</th><th scope="col" className="border border-gray-300 p-3 text-left">In India</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">US at-will exits the same day</th><td className="border border-gray-300 p-3">Reason, notice or pay, and papers</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">UK redundancy pay by age and years</th><td className="border border-gray-300 p-3">15 days&apos; pay for each year, no age factor</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">German works council process</th><td className="border border-gray-300 p-3">No works council in most offices, but notice to the authority</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Singapore: notice is enough</th><td className="border border-gray-300 p-3">Notice alone is enough only for non-workers under the contract</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Need to End a Role in India?"} description={"Tell us the role, the start date and the pay. We will list the steps, the amount and the dates."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["industrial-relations", "wages", "social-security"]} />
        <GuideSources sources={[
          { label: "Ministry of Labour and Employment", href: "https://labour.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Need to End a Role in India?"} description={"Tell us the role, the start date and the pay. We will list the steps, the amount and the dates."} />
    </main>
  )
}
