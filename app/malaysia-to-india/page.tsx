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

const PAGE_URL = "https://www.theaucorp.com/malaysia-to-india"

const toc = [
  { id: "noapostille", label: "No apostille: the three-stamp route" },
  { id: "ssm", label: "Which SSM papers to order" },
  { id: "tax", label: "5% on dividends, but not for Labuan" },
  { id: "origin", label: "Owners of Indian or Chinese origin" },
  { id: "sector", label: "What Malaysian groups do in India" },
  { id: "timing", label: "A realistic calendar" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "Does Malaysia issue apostilles for India?", a: "No. Malaysia is not in the Apostille Convention. Papers go through a notary, Wisma Putra and the High Commission of India." },
  { q: "What is the Indian tax on dividends to Malaysia?", a: "5% at most, one of the lowest rates in India's treaties." },
  { q: "Can a Labuan company use the India-Malaysia treaty?", a: "Normally not, unless it has chosen to be taxed under the ordinary Malaysian income tax law." },
  { q: "Can a Sdn Bhd own 100% of an Indian company?", a: "Yes, in most sectors, with a second shareholder holding one share." },
  { q: "How long does it take from Malaysia?", a: "About ten weeks, because attestation takes longer than an apostille." },
]

const relatedCards = [
  { title: "India subsidiary registration", desc: "The service, step by step.", href: "/india-subsidiary-registration" },
  { title: "Singapore to India", desc: "Compare the other common holding location.", href: "/singapore-to-india" },
  { title: "Press Note 3 approval", desc: "If an owner is in China or Hong Kong.", href: "/press-note-3-approval-india" },
  { title: "Withholding tax and treaty rates", desc: "All countries in one table.", href: "/india-withholding-tax-dtaa-rates" },
  { title: "Documents checklist", desc: "Every paper for registration.", href: "/documents-required-to-register-subsidiary-in-india" },
  { title: "Joint venture company", desc: "Control, exits and deadlock.", href: "/joint-venture-company-in-india" },
]

export default function MalaysiaToIndiaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"Malaysia to India: Set Up an Indian Company as a Malaysian Sdn Bhd"}
        description={"For a Malaysian Sdn Bhd: why an apostille is not possible, the Wisma Putra and High Commission route, 5% dividend tax, the Labuan exclusion and timing."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "Malaysia to India" }]} />

      <GuideHero
        eyebrow={"Malaysia to India"}
        title={"Malaysia to India: Set Up an Indian Company as a Malaysian Sdn Bhd"}
        updated="22 December 2026"
        answer={<>A Malaysian Sdn Bhd or Bhd can own 100% of an Indian company in most sectors, without prior approval. Malaysia is not in the Apostille Convention, so your papers need a longer route: a notary, then Wisma Putra, then the High Commission of India in Kuala Lumpur. In return, Malaysia has one of India&apos;s best treaties: 5% on dividends and 10% on interest, royalties and technical fees.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="noapostille" className="text-2xl font-bold text-gray-900 mt-12 mb-4">No apostille: the three-stamp route</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Online guides that say &quot;get an apostille&quot; do not work for Malaysia. Do this instead:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Notary public</strong> in Malaysia certifies the copies and signatures.</li>
          <li><strong>Wisma Putra</strong> (Ministry of Foreign Affairs) confirms the notary&apos;s signature.</li>
          <li><strong>High Commission of India, Kuala Lumpur</strong>, attests the paper.</li>
        </ol>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Step</th><th scope="col" className="border border-gray-300 p-3 text-left">Allow</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Notary</th><td className="border border-gray-300 p-3">1 to 2 days</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Wisma Putra</th><td className="border border-gray-300 p-3">1 to 3 days, by appointment</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">High Commission of India</th><td className="border border-gray-300 p-3">About a week</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Plan two to three weeks in all, and check the fee per document, because it adds up. Send one full set and keep a second set at home, already stamped, for the bank.</p>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>A short cut:</strong> if a director will be in India anyway on the right visa, some papers can be signed there before an Indian notary. We tell you which ones.</p>

        <h2 id="ssm" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Which SSM papers to order</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Certificate of incorporation (Section 17)</li>
          <li>Company profile from SSM, less than three months old</li>
          <li>Constitution. Many newer Sdn Bhd have none, so add a director&apos;s statement that says so</li>
          <li>Beneficial ownership details, which must match the Indian declaration</li>
          <li>Directors&apos; resolution to invest, with the signatory&apos;s name as in the passport</li>
        </ul>

        <h2 id="tax" className="text-2xl font-bold text-gray-900 mt-12 mb-4">5% on dividends, but not for Labuan</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Payment to Malaysia</th><th scope="col" className="border border-gray-300 p-3 text-left">Highest Indian tax</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Dividend</th><td className="border border-gray-300 p-3"><strong>5%</strong></td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Interest</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Royalty</th><td className="border border-gray-300 p-3">10%</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Technical service fee</th><td className="border border-gray-300 p-3">10%</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4"><strong>A Labuan company normally cannot use these rates.</strong> The treaty leaves out entities taxed under the Labuan law, unless they have chosen ordinary Malaysian tax. If your holding company is in Labuan, look at this before you invest.</p>

        <p className="text-gray-600 leading-relaxed mb-4">The Malaysian parent also needs a tax residence certificate from LHDN and real activity in Malaysia. A paper company can be refused under India&apos;s anti-abuse rules.</p>

        <p className="text-gray-600 leading-relaxed mb-4">At home, foreign dividends received by a company are exempt only while the exemption order runs and its conditions are met. Check the current end date with your tax agent.</p>

        <h2 id="origin" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Owners of Indian or Chinese origin</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Indian origin.</strong> An owner with an OCI card can invest personally on easier terms. Compare that with investing through the Sdn Bhd. <Link href="/company-registration-in-india-for-nri" className="text-blue-800 font-semibold hover:underline">Read the NRI and OCI guide</Link>.</li>
          <li><strong>Links to China or Hong Kong.</strong> If a real owner or controller is in China or Hong Kong, India may ask for approval first, even though the investor is Malaysian. Check the chain against <Link href="/press-note-3-approval-india" className="text-blue-800 font-semibold hover:underline">Press Note 3</Link>.</li>
        </ul>

        <h2 id="sector" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What Malaysian groups do in India</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Field</th><th scope="col" className="border border-gray-300 p-3 text-left">Check first</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Roads, airports and construction</th><td className="border border-gray-300 p-3">Tender rules, project office or special company</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Palm oil and food</th><td className="border border-gray-300 p-3">Food safety registration, import duty changes often</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Gloves and medical goods</th><td className="border border-gray-300 p-3">Device registration</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Electronics and parts</th><td className="border border-gray-300 p-3">Product standards and plant location, often Tamil Nadu</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shared services</th><td className="border border-gray-300 p-3">Data rules and salary costs by city</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Malaysia and India also have a trade agreement (MICECA), beside the ASEAN one. Compare the duty under both before you ship.</p>

        <h2 id="timing" className="text-2xl font-bold text-gray-900 mt-12 mb-4">A realistic calendar</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Weeks</th><th scope="col" className="border border-gray-300 p-3 text-left">Work</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">1</th><td className="border border-gray-300 p-3">Ownership check, names, list of papers</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">2 to 4</th><td className="border border-gray-300 p-3">Notary, Wisma Putra, High Commission</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">5 to 7</th><td className="border border-gray-300 p-3">Company, PAN and TAN</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">8 to 9</th><td className="border border-gray-300 p-3">Bank account, capital in ringgit or dollars</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">10</th><td className="border border-gray-300 p-3">Shares issued, RBI filing</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">Setup fee with us: USD 750 to 1,000, including Indian government fees for share capital up to ₹10 lakh. Malaysian attestation costs are extra. There is no social security agreement, so posted staff pay Indian provident fund.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Entering India from Malaysia?"} description={"Send us your SSM profile and ownership chart. We will list the papers to attest, so you make one trip and not three."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["foreign-investment", "companies"]} />
        <GuideSources sources={[
          { label: "HCCH: Apostille Convention status table", href: "https://www.hcch.net/en/instruments/conventions/status-table/?cid=41" },
          { label: "Income Tax Department: tax treaties", href: "https://www.incometaxindia.gov.in/Pages/international-taxation/dtaa.aspx" },
          { label: "High Commission of India, Kuala Lumpur", href: "https://hcikl.gov.in/" },
          { label: "Companies Commission of Malaysia (SSM)", href: "https://www.ssm.com.my/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Entering India from Malaysia?"} description={"Send us your SSM profile and ownership chart. We will list the papers to attest, so you make one trip and not three."} />
    </main>
  )
}
