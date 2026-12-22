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

const PAGE_URL = "https://www.theaucorp.com/company-incorporation-in-india"

const toc = [
  { id: "forms", label: "The forms at a glance" },
  { id: "dsc", label: "Step 1: digital signatures" },
  { id: "parta", label: "Step 2: SPICe+ Part A, the name" },
  { id: "partb", label: "Step 3: SPICe+ Part B, the company" },
  { id: "moa", label: "Step 4: the memorandum and articles" },
  { id: "certificate", label: "Step 5: the certificate of incorporation" },
  { id: "why-fail", label: "Eight reasons incorporation is sent back" },
  { id: "first-180", label: "The first 180 days after incorporation" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is SPICe+?", a: "SPICe+ is the web form used to incorporate a company in India. Part A reserves the name. Part B registers the company and applies for PAN, TAN and director numbers together." },
  { q: "What is the certificate of incorporation?", a: "It is the document that proves the company exists. It carries the corporate identity number and the date of incorporation." },
  { q: "What are the MOA and AOA?", a: "The memorandum of association states the company's name, state, purpose and capital. The articles of association are its internal rules." },
  { q: "Do directors need a DIN before incorporation?", a: "No. Up to three first directors can get a Director Identification Number through SPICe+ Part B." },
  { q: "Is GST registration part of incorporation?", a: "It is optional. You can apply through the linked AGILE-PRO-S form or later, when you need it." },
  { q: "Who can certify incorporation forms in India?", a: "A Chartered Accountant, Company Secretary, Cost Accountant or advocate in practice." },
  { q: "Can a company start business on the day it is incorporated?", a: "It can prepare, but it must first receive the share money and file Form INC-20A, which is due within 180 days." },
  { q: "Can the articles protect a foreign parent?", a: "Yes. They can require the parent's consent for share transfers and for major decisions." },
]

const relatedCards = [
  { title: "Company registration in India", desc: "Types, cost and time in one place.", href: "/company-registration-in-india" },
  { title: "Company name check", desc: "Rules and reasons for rejection.", href: "/company-name-registration-india" },
  { title: "Documents checklist", desc: "What to collect, by country.", href: "/documents-required-to-register-subsidiary-in-india" },
  { title: "Share capital", desc: "How much to put in and how to change it.", href: "/share-capital-for-indian-subsidiary" },
  { title: "FC-GPR filing", desc: "Report the shares to the RBI.", href: "/fc-gpr-filing" },
  { title: "Secretarial compliance", desc: "Meetings, registers and yearly filings.", href: "/secretarial-roc-compliance" },
]

export default function CompanyIncorporationInIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Company Incorporation in India: Every Form in the SPICe+ Process"}
        description={"Company incorporation in India explained form by form: digital signatures, SPICe+ Part A and B, MOA, AOA, AGILE-PRO-S, the certificate, and why filings fail."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Company Incorporation" }]} />

      <GuideHero
        eyebrow={"Incorporation process"}
        title={"Company Incorporation in India: Every Form in the SPICe+ Process"}
        updated="22 December 2026"
        answer={<>Company incorporation in India happens through one web form, SPICe+, on the Ministry of Corporate Affairs portal. Part A reserves the name. Part B registers the company, allots director numbers and brings PAN and TAN. The company&apos;s rules, called the memorandum and articles, are filed with it. The Registrar then issues a certificate of incorporation, and from that date the company exists in law.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="forms" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The forms at a glance</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Form</th><th scope="col" className="border border-gray-300 p-3 text-left">What it does</th><th scope="col" className="border border-gray-300 p-3 text-left">Who signs</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">SPICe+ Part A</th><td className="border border-gray-300 p-3">Reserves the name</td><td className="border border-gray-300 p-3">Submitted online</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">SPICe+ Part B</th><td className="border border-gray-300 p-3">Registers the company, first directors and address</td><td className="border border-gray-300 p-3">A director and a practising professional</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">e-MOA (INC-33)</th><td className="border border-gray-300 p-3">The memorandum: name, state, purpose, capital</td><td className="border border-gray-300 p-3">The first shareholders</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">e-AOA (INC-34)</th><td className="border border-gray-300 p-3">The articles: how the company is run</td><td className="border border-gray-300 p-3">The first shareholders</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">AGILE-PRO-S (INC-35)</th><td className="border border-gray-300 p-3">Provident fund, employee insurance, bank account and optional GST</td><td className="border border-gray-300 p-3">A director</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">INC-9</th><td className="border border-gray-300 p-3">Declaration by first shareholders and directors</td><td className="border border-gray-300 p-3">Each of them</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">They are linked. A name or address typed differently in two forms is enough to send the whole set back.</p>

        <h2 id="dsc" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Step 1: digital signatures</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Nobody signs these forms with a pen, so directors need a digital signature certificate. The provider checks identity by video and asks for a passport or PAN. For a director abroad, the identity papers are attested first. Do this before anything else, because no form can be filed without it.</p>

        <h2 id="parta" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Step 2: SPICe+ Part A, the name</h2>
        <p className="text-gray-600 leading-relaxed mb-4">You enter the type of company, the business activity and up to two names in order of preference. The Registrar checks them against companies, LLPs and trademarks. An approved name is held only for a short time, shown on the approval letter, so have the other papers ready first. <Link href="/company-name-registration-india" className="text-blue-800 font-semibold hover:underline">How to choose a name that passes</Link>.</p>

        <h2 id="partb" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Step 3: SPICe+ Part B, the company</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Part B asks for:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>the registered office, with a utility bill and the owner&apos;s no-objection letter;</li>
          <li>the authorised and paid-up capital;</li>
          <li>each shareholder, with the number of shares;</li>
          <li>each director. Up to three new directors get their identification number here, without a separate form;</li>
          <li>the PAN and TAN application, which is built in.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">A Chartered Accountant, Company Secretary, Cost Accountant or advocate in practice certifies the form and is responsible for having checked it.</p>

        <h2 id="moa" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Step 4: the memorandum and articles</h2>
        <p className="text-gray-600 leading-relaxed mb-4"><strong>The memorandum</strong> says what the company may do. Write the main purpose clearly and leave room for the next two or three years. For a foreign-owned company, the purpose must also fit a sector where foreign investment is allowed. A bank reads this clause before it opens the account.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>The articles</strong> say how the company is run: who can sign, how directors are appointed, how shares can be transferred. A standard model exists. A foreign parent should add three points:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>shares cannot be transferred without the parent&apos;s consent;</li>
          <li>certain decisions need the parent&apos;s written approval;</li>
          <li>board meetings may be held by video.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Changing these later needs a shareholders&apos; resolution and another filing, so it is cheaper to settle them now.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">When the shareholder is a foreign company</h3>

        <p className="text-gray-600 leading-relaxed mb-4">The parent passes a board resolution that names the person who signs for it. Where papers are signed on paper abroad, the signatures are witnessed, notarised and apostilled. In countries outside the Apostille Convention, such as the UAE, the Indian mission legalises them.</p>

        <h2 id="certificate" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Step 5: the certificate of incorporation</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The Registrar reviews the set and either approves it or asks for corrections. On approval you receive a certificate with the corporate identity number, known as the CIN. PAN and TAN are issued with it. The date on the certificate starts the clock for all first-year filings.</p>

        <h2 id="why-fail" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Eight reasons incorporation is sent back</h2>
        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>The name is close to an existing company or trademark.</li>
          <li>The business purpose does not match the activity code chosen.</li>
          <li>The utility bill is older than two months.</li>
          <li>The no-objection letter is signed by a person who is not on the ownership proof.</li>
          <li>The name on the passport differs from the address proof.</li>
          <li>The apostille does not cover the translation.</li>
          <li>No director meets the 182-day residence rule.</li>
          <li>The board resolution names one signatory and another person signed.</li>
        </ol>

        <p className="text-gray-600 leading-relaxed mb-4">We check these before filing. A second round costs a week or more.</p>

        <h2 id="first-180" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The first 180 days after incorporation</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">When</th><th scope="col" className="border border-gray-300 p-3 text-left">What</th><th scope="col" className="border border-gray-300 p-3 text-left">Form or record</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">30 days</th><td className="border border-gray-300 p-3">First board meeting; first auditor appointed</td><td className="border border-gray-300 p-3">Minutes</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">30 days</th><td className="border border-gray-300 p-3">Registered office confirmed, if only a postal address was given</td><td className="border border-gray-300 p-3">INC-22</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">2 months</th><td className="border border-gray-300 p-3">Share certificates to the first shareholders</td><td className="border border-gray-300 p-3">Share certificates</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">60 days from receiving money</th><td className="border border-gray-300 p-3">Shares issued to the foreign owner</td><td className="border border-gray-300 p-3">Board resolution and valuation</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">30 days from issue</th><td className="border border-gray-300 p-3">Foreign investment reported</td><td className="border border-gray-300 p-3"><Link href="/fc-gpr-filing" className="text-blue-800 font-semibold hover:underline">FC-GPR</Link></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">180 days</th><td className="border border-gray-300 p-3">Proof that shareholders paid for their shares</td><td className="border border-gray-300 p-3">INC-20A</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Missing INC-20A is a common and costly slip. Until it is filed, the company may not do business or borrow.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Want Us to File the Incorporation?"} description={"Send us the owners, directors and planned activity. We will check the name and the papers before anything is filed."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["companies", "fema-reporting", "apostille"]} />
        <GuideSources sources={[
          { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Want Us to File the Incorporation?"} description={"Send us the owners, directors and planned activity. We will check the name and the papers before anything is filed."} />
    </main>
  )
}
