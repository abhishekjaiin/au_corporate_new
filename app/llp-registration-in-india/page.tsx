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

const PAGE_URL = "https://www.theaucorp.com/llp-registration-in-india"

const toc = [
  { id: "fit", label: "Is an LLP right for you?" },
  { id: "needs", label: "What you need" },
  { id: "steps", label: "LLP registration step by step" },
  { id: "foreign", label: "Foreign partners and the RBI" },
  { id: "tax", label: "How an LLP is taxed" },
  { id: "yearly", label: "Yearly filings" },
  { id: "convert", label: "Moving from an LLP to a company" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How many partners are needed for an LLP in India?", a: "At least two partners, and at least two designated partners who are individuals. One designated partner must be resident in India." },
  { q: "Can a foreigner be a partner in an Indian LLP?", a: "Yes, in sectors open to 100% foreign investment without approval or conditions. One designated partner must still live in India." },
  { q: "What is the tax rate for an LLP in India?", a: "30% of profit, plus surcharge where it applies and cess. A partner's share of the profit is then exempt in India." },
  { q: "Is an audit compulsory for an LLP?", a: "Only when turnover is above ₹40 lakh or the contribution is above ₹25 lakh." },
  { q: "What is the LLP agreement?", a: "It is the contract between the partners on profit, decisions and exit. It is filed in Form 3 within 30 days of incorporation." },
  { q: "Can an LLP give share options to employees?", a: "No. An LLP has no shares." },
  { q: "Is an LLP cheaper than a private limited company?", a: "It usually costs less to run, because there are fewer filings and a small LLP needs no audit. The tax rate on profit is higher." },
]

const relatedCards = [
  { title: "Private limited company", desc: "The structure most foreign owners use.", href: "/private-limited-company-registration" },
  { title: "Compare all structures", desc: "Company, branch, liaison office and LLP.", href: "/subsidiary-vs-branch-vs-liaison-office-vs-llp" },
  { title: "Company registration in India", desc: "All types, cost and time.", href: "/company-registration-in-india" },
  { title: "FEMA and RBI compliance", desc: "Foreign investment filings.", href: "/fema-rbi-compliance" },
  { title: "Registration for NRIs", desc: "Rules for overseas Indians.", href: "/company-registration-in-india-for-nri" },
]

export default function LlpRegistrationInIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"LLP Registration in India: Process, Tax and Rules for Foreign Partners"}
        description={"LLP registration in India: steps, documents, designated partners, 30% tax, yearly filings, and when a foreign partner may invest. With a company comparison."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "LLP Registration" }]} />

      <GuideHero
        eyebrow={"LLP registration"}
        title={"LLP Registration in India: Process, Tax and Rules for Foreign Partners"}
        updated="22 December 2026"
        answer={<>A limited liability partnership, or LLP, is a partnership whose partners are not personally liable for its debts. It needs two partners and two designated partners, one of them resident in India. A foreign partner can invest only where the sector is open to 100% foreign investment without conditions. An LLP has lighter yearly filings than a company but pays 30% tax plus surcharge and cess, and it cannot issue shares.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="fit" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Is an LLP right for you?</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Your situation</th><th scope="col" className="border border-gray-300 p-3 text-left">LLP?</th><th scope="col" className="border border-gray-300 p-3 text-left">Why</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Two or more professionals sharing profit</th><td className="border border-gray-300 p-3">Yes</td><td className="border border-gray-300 p-3">Simple to run, and profit shares are not taxed again</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A holding of property or investments by a family</th><td className="border border-gray-300 p-3">Often</td><td className="border border-gray-300 p-3">Few filings; take tax advice first</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A foreign company building an Indian team</th><td className="border border-gray-300 p-3">Rarely</td><td className="border border-gray-300 p-3">Higher tax rate, sector limits, no share options</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A start-up that will raise money</th><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">Investors want shares</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">A business in a sector with foreign investment conditions</th><td className="border border-gray-300 p-3">No</td><td className="border border-gray-300 p-3">A foreign partner is not allowed</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="needs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What you need</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Two partners</strong>, who can be people or companies.</li>
          <li><strong>Two designated partners</strong>, who must be people. One must have stayed in India for at least 120 days in the financial year.</li>
          <li><strong>An address in India</strong> with a recent utility bill and the owner&apos;s consent.</li>
          <li><strong>An agreed contribution.</strong> There is no minimum.</li>
          <li><strong>Digital signatures</strong> for the designated partners.</li>
        </ul>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">LLP registration step by step</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Get digital signatures for the designated partners.</li>
          <li>Reserve the name, either separately or inside the main form.</li>
          <li>File <strong>FiLLiP</strong>, the incorporation form. It also allots partner identification numbers.</li>
          <li>Receive the certificate of incorporation, with PAN and TAN.</li>
          <li>Sign the <strong>LLP agreement</strong> and file it in <strong>Form 3 within 30 days</strong>.</li>
          <li>Open the bank account and pay in the contributions.</li>
        </ol>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Do not copy the LLP agreement</h3>

        <p className="text-gray-600 leading-relaxed mb-4">If you file no agreement, the default rules in the Act apply, and they share profit equally, whatever each partner paid in. Write down the profit share, who decides what, how a partner leaves and what happens in a dispute.</p>

        <h2 id="foreign" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Foreign partners and the RBI</h2>
        <p className="text-gray-600 leading-relaxed mb-4">A foreign company or person may join an LLP when the sector allows 100% foreign investment without approval and has no extra conditions. Many service and software businesses pass this test.</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>The contribution must come from abroad through a bank, at or above fair value.</li>
          <li>The LLP reports it in <strong>Form LLP(I) within 30 days</strong> of receiving the money.</li>
          <li>An LLP with foreign investment files the yearly <strong>FLA return by 15 July</strong>.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Our <Link href="/fema-rbi-compliance" className="text-blue-800 font-semibold hover:underline">FEMA and RBI team</Link> handles these filings.</p>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How an LLP is taxed</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Point</th><th scope="col" className="border border-gray-300 p-3 text-left">LLP</th><th scope="col" className="border border-gray-300 p-3 text-left">Private limited company</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Tax on profit</th><td className="border border-gray-300 p-3">30% plus surcharge and cess</td><td className="border border-gray-300 p-3">About 25.17% under the concessional regime</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Taking profit out</th><td className="border border-gray-300 p-3">A partner&apos;s share of profit is exempt in India</td><td className="border border-gray-300 p-3">Dividend taxed; 20% plus surcharge and cess for a foreign owner, or the treaty rate</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest and pay to partners</th><td className="border border-gray-300 p-3">Deductible within limits</td><td className="border border-gray-300 p-3">Salary to directors deductible</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">For a foreign owner the total can come out close, because the LLP saves the tax on dividends. The result depends on your home country. Some countries treat an LLP as a company and some as a partnership, so ask your tax adviser at home before you choose.</p>

        <h2 id="yearly" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Yearly filings</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Filing</th><th scope="col" className="border border-gray-300 p-3 text-left">Due</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Form 11, annual return</th><td className="border border-gray-300 p-3">30 May</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Form 8, accounts and solvency</th><td className="border border-gray-300 p-3">30 October</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Income tax return</th><td className="border border-gray-300 p-3">After the year end; the date depends on whether an audit applies</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Audit</th><td className="border border-gray-300 p-3">Only if turnover is above ₹40 lakh or contribution is above ₹25 lakh</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Late fees on Forms 8 and 11 grow with each day, even when the LLP had no business. A dormant LLP is not free.</p>

        <h2 id="convert" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Moving from an LLP to a company</h2>
        <p className="text-gray-600 leading-relaxed mb-4">An LLP can convert into a private limited company if the partners agree and the filings are up to date. Contracts, bank accounts and tax registrations are then changed one by one. If you expect outside investors within two years, <Link href="/private-limited-company-registration" className="text-blue-800 font-semibold hover:underline">register a private limited company</Link> at the start.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Company or LLP?"} description={"Tell us who the partners are and how you will take profit out. We will compare the tax and the filings for your case."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["llp", "foreign-investment", "fema-reporting"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Company or LLP?"} description={"Tell us who the partners are and how you will take profit out. We will compare the tax and the filings for your case."} />
    </main>
  )
}
