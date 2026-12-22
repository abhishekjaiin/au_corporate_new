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

const PAGE_URL = "https://www.theaucorp.com/foreign-company-registration-in-india"

const toc = [
  { id: "two", label: "Two meanings of \"foreign company registration\"" },
  { id: "test", label: "A one-minute test" },
  { id: "conditions", label: "Conditions for each route" },
  { id: "fc1", label: "Registering the parent: Form FC-1" },
  { id: "subsidiary", label: "Forming a subsidiary instead" },
  { id: "approval", label: "When government approval is needed first" },
  { id: "switch", label: "Can you change route later?" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How can a foreign company register in India?", a: "By forming a subsidiary, which is a new Indian company, or by opening a branch, liaison or project office and registering itself with Form FC-1." },
  { q: "What is Form FC-1?", a: "It is the form a foreign company files with the Registrar of Companies within 30 days of opening a place of business in India." },
  { q: "Is a subsidiary a foreign company under Indian law?", a: "No. It is an Indian company, even if a foreign parent owns all of it." },
  { q: "Does a foreign company need RBI approval to register in India?", a: "A subsidiary needs no approval in most sectors. A branch or liaison office applies through a bank, which refers some cases to the RBI." },
  { q: "Can a foreign company do business in India without registering?", a: "It can sell to Indian customers from abroad, but a fixed office, staff or agents in India can create tax and registration duties." },
  { q: "Which is cheaper to run, a branch or a subsidiary?", a: "They need similar accounting and audit work. The subsidiary pays a lower tax rate on profit, but tax is also withheld on its dividends." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "Our service for foreign parents.", href: "/india-subsidiary-registration" },
  { title: "Compare all structures", desc: "Tax, liability and closing costs.", href: "/subsidiary-vs-branch-vs-liaison-office-vs-llp" },
  { title: "Branch office", desc: "Conditions and process.", href: "/branch-office-registration" },
  { title: "Liaison office", desc: "What it may and may not do.", href: "/liaison-office-registration" },
  { title: "ROC compliance", desc: "FC-1, FC-3 and FC-4.", href: "/foreign-company-roc-compliance" },
  { title: "100% foreign ownership", desc: "Limits by sector.", href: "/can-a-foreign-company-own-100-percent-of-an-indian-company" },
]

export default function ForeignCompanyRegistrationInIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Foreign Company Registration in India: New Company or Registered Office?"}
        description={"Foreign company registration in India means forming an Indian company, or registering your own with Form FC-1. See which one you need, and how to do it."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Foreign Company Registration" }]} />

      <GuideHero
        eyebrow={"Foreign company registration"}
        title={"Foreign Company Registration in India: New Company or Registered Office?"}
        updated="22 December 2026"
        answer={<>A foreign company can register in India in two ways. It can form a new Indian company, a subsidiary, which it owns. Or it can register itself, by opening a branch, liaison or project office and filing Form FC-1 with the Registrar within 30 days. Most companies that will hire staff or earn money in India choose the subsidiary, because it needs no approval in most sectors, pays a lower tax rate and protects the parent.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="two" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Two meanings of &quot;foreign company registration&quot;</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The phrase causes confusion, so check which one you need.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">Form a new Indian company</th><th scope="col" className="border border-gray-300 p-3 text-left">Register your own company in India</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">What exists afterwards</th><td className="border border-gray-300 p-3">A separate Indian company owned by you</td><td className="border border-gray-300 p-3">The same foreign company, with an office in India</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Legal name</th><td className="border border-gray-300 p-3"><Link href="/india-subsidiary-registration" className="text-blue-800 font-semibold hover:underline">Subsidiary</Link> or joint venture</td><td className="border border-gray-300 p-3"><Link href="/branch-office-registration" className="text-blue-800 font-semibold hover:underline">Branch</Link>, <Link href="/liaison-office-registration" className="text-blue-800 font-semibold hover:underline">liaison</Link> or <Link href="/project-office-registration" className="text-blue-800 font-semibold hover:underline">project office</Link></td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Main form</th><td className="border border-gray-300 p-3">SPICe+</td><td className="border border-gray-300 p-3">Bank or RBI application, then Form FC-1</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Who is liable for debts in India</th><td className="border border-gray-300 p-3">The Indian company</td><td className="border border-gray-300 p-3">The parent itself</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax rate on profit</th><td className="border border-gray-300 p-3">About 25.17%</td><td className="border border-gray-300 p-3">35% plus surcharge and cess</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">In Indian law, a &quot;foreign company&quot; is a company formed outside India that has a place of business here. A subsidiary is an Indian company, even when a foreign parent owns every share.</p>

        <h2 id="test" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A one-minute test</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Will you sell to Indian customers or hire a team? <strong>Subsidiary.</strong></li>
          <li>Do you have one contract in India that will end? <strong>Project office.</strong></li>
          <li>Do you only want to meet people and study the market, with no income? <strong>Liaison office.</strong></li>
          <li>Must the parent itself be the contracting party, for example in banking or certain technical services? <strong>Branch office.</strong></li>
          <li>Do you only want to hire two or three people for now? You may not need an entity yet. See <Link href="/hire-employees-in-india-without-a-company" className="text-blue-800 font-semibold hover:underline">hiring without a company</Link>.</li>
        </ul>

        <h2 id="conditions" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Conditions for each route</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Route</th><th scope="col" className="border border-gray-300 p-3 text-left">Conditions on the parent</th><th scope="col" className="border border-gray-300 p-3 text-left">Approval</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Subsidiary</th><td className="border border-gray-300 p-3">None on profit record or size</td><td className="border border-gray-300 p-3">None in most sectors; shares are reported to the RBI</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Branch office</th><td className="border border-gray-300 p-3">Profits in the past five years and net worth of at least USD 100,000</td><td className="border border-gray-300 p-3">Bank, or the RBI in some cases</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Liaison office</th><td className="border border-gray-300 p-3">Profits in the past three years and net worth of at least USD 50,000</td><td className="border border-gray-300 p-3">Bank, or the RBI in some cases</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Project office</th><td className="border border-gray-300 p-3">A contract from an Indian company, with funding in place</td><td className="border border-gray-300 p-3">Usually the bank</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">A parent that misses the profit or net worth test can sometimes use a letter of comfort from its own parent. In October 2025 the RBI published draft rules that would drop these two tests, so ask us for the position on the day you apply.</p>

        <h2 id="fc1" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Registering the parent: Form FC-1</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Once a branch, liaison or project office is approved, the parent registers with the Registrar of Companies.</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>File <strong>Form FC-1 within 30 days</strong> of opening the place of business.</li>
          <li>Attach certified charter documents, with an English translation if needed.</li>
          <li>List the parent&apos;s directors and its registered address.</li>
          <li>Name at least one person living in India who can accept official notices.</li>
          <li>Attach the bank or RBI approval.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">After that, the parent files its accounts (Form FC-3) and an annual return (Form FC-4) each year. We cover this in <Link href="/foreign-company-roc-compliance" className="text-blue-800 font-semibold hover:underline">ROC compliance for foreign companies</Link>.</p>

        <h2 id="subsidiary" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Forming a subsidiary instead</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A subsidiary is registered like any other <Link href="/private-limited-company-registration" className="text-blue-800 font-semibold hover:underline">private limited company</Link>. Three things are added because the owner is foreign:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>the parent&apos;s papers are notarised and apostilled;</li>
          <li>the shares are issued at or above a value certified by a professional;</li>
          <li>the issue is reported to the RBI in Form FC-GPR within 30 days.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">The full service, with fee and timeline, is on <Link href="/india-subsidiary-registration" className="text-blue-800 font-semibold hover:underline">India subsidiary registration</Link>.</p>

        <h2 id="approval" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When government approval is needed first</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>The parent is in a country that shares a land border with India, or owners from such a country hold more than 10% of it or control it. See <Link href="/press-note-3-approval-india" className="text-blue-800 font-semibold hover:underline">Press Note 3</Link>.</li>
          <li>The sector has a limit or a condition, such as defence, insurance, multi-brand retail or media.</li>
          <li>The activity is closed to foreign investment, such as lotteries, gambling and tobacco manufacture.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Check this before you spend money on documents.</p>

        <h2 id="switch" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Can you change route later?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Not by a simple form. A liaison office does not turn into a subsidiary. You register a new company, move the staff and contracts and close the office with the bank and the Registrar. If you expect to earn income within a year or two, begin with the subsidiary.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Not Sure Which Route Fits?"} description={"Tell us what you plan to do in India in the next two years. We will tell you which registration you need."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "branch-liaison-project", "foreign-investment"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Not Sure Which Route Fits?"} description={"Tell us what you plan to do in India in the next two years. We will tell you which registration you need."} />
    </main>
  )
}
