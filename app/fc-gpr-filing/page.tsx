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

const PAGE_URL = "https://www.theaucorp.com/fc-gpr-filing"

const toc = [
  { id: "when", label: "When the 30 days start" },
  { id: "which", label: "Which events need it" },
  { id: "setup", label: "Set up the portal before you need it" },
  { id: "documents", label: "Documents to attach" },
  { id: "late-fee", label: "The late fee, with worked examples" },
  { id: "compounding", label: "More than three years late, or something else went wrong" },
  { id: "rejections", label: "Why banks reject the form" },
  { id: "we-do", label: "What we do" },
  { id: "how-we-help", label: "How AU Corporate helps" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "What is the due date?", a: "30 days from the date the shares are issued to the foreign investor. The shares themselves must be issued within 60 days of receiving the money." },
  { q: "How is the late fee worked out?", a: "₹7,500 plus 0.025% of the amount for each year of delay, rounded up to the next ₹100. For ₹1 crore filed six months late, the fee is ₹8,800." },
  { q: "Is a valuation needed for the first shares?", a: "No. Shares taken by signing the memorandum are issued at face value. Every later issue to a foreign shareholder needs a valuation certificate." },
  { q: "What if we never filed?", a: "File now. Up to three years after the due date you can pay the late fee. After that, you apply to the RBI for compounding." },
  { q: "Who signs FC-GPR?", a: "An authorised person of the Indian company files it with a digital signature or login. A practising company secretary gives the supporting certificate." },
  { q: "Is FC-GPR filed every year?", a: "No. It is filed for each issue of shares. The yearly filing is the FLA return, due by 15 July." },
]

const relatedCards = [
  { title: "Share capital and funding", desc: "The steps before the form.", href: "/share-capital-for-indian-subsidiary" },
  { title: "FEMA and RBI service", desc: "We file and fix past misses.", href: "/fema-rbi-compliance" },
  { title: "Compounding case study", desc: "14 contraventions settled.", href: "/case-studies/china-subsidiary-fema-compounding" },
  { title: "Compliance calendar", desc: "All yearly dates.", href: "/compliance-calendar" },
  { title: "FLA return", desc: "The yearly RBI report due on 15 July.", href: "/fla-return-filing" },
  { title: "Compounding and late filings", desc: "What a missed form costs.", href: "/fema-compounding-late-filing" },
]

export default function FcGprFilingPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline={"FC-GPR Filing: Deadline, Documents and Late Fee"}
        description={"FC-GPR is due within 30 days of issuing shares to a foreign investor. Documents, portal set-up, the late fee with worked examples, and how to fix a miss."}
        datePublished="2026-12-22"
        dateModified="2026-12-22"
        inLanguage="en"
      />

      <Breadcrumb items={[{ label: "FC-GPR Filing" }]} />

      <GuideHero
        eyebrow={"RBI reporting"}
        title={"FC-GPR Filing: Deadline, Documents and Late Fee"}
        updated="22 December 2026"
        answer={<>FC-GPR is the form that tells the RBI your Indian company has issued shares to a foreign investor. It is due within 30 days of issuing the shares and is filed online through the RBI&apos;s FIRMS portal. If you are late, you pay a fee: ₹7,500 plus 0.025% of the amount for each year of delay. That route is open for up to three years.</>}
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <h2 id="when" className="text-2xl font-bold text-gray-900 mt-12 mb-4">When the 30 days start</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The clock starts on the date the shares are issued, not the date the money arrives. There are two linked limits:</p>

        <ol className="list-decimal pl-6 space-y-2 text-gray-700 mb-4">
          <li>Money received → shares issued within <strong>60 days</strong>.</li>
          <li>Shares issued → FC-GPR filed within <strong>30 days</strong>.</li>
        </ol>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">Example</h3>

        <p className="text-gray-600 leading-relaxed mb-4">The parent&apos;s money arrives on 3 March. The board issues shares on 20 April, day 48. FC-GPR is due by 20 May.</p>

        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">The first shares after incorporation</h3>

        <p className="text-gray-600 leading-relaxed mb-4">Shares taken by signing the memorandum are special, because the company exists before the money comes in. Banks differ on the date they count from. Ask your bank in writing, and file as soon as you have the remittance certificate and KYC report. Do not wait for day 30.</p>

        <h2 id="which" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Which events need it</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Event</th><th scope="col" className="border border-gray-300 p-3 text-left">Form</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shares, compulsorily convertible preference shares or debentures issued to a foreign investor</th><td className="border border-gray-300 p-3">FC-GPR</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Rights or bonus shares issued to a foreign shareholder</th><td className="border border-gray-300 p-3">FC-GPR</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Shares sold between an Indian resident and a foreign investor</th><td className="border border-gray-300 p-3">FC-TRS, within 60 days</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign money put into an LLP</th><td className="border border-gray-300 p-3">LLP-I, within 30 days</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Loan from the parent</th><td className="border border-gray-300 p-3">Loan registration number, then Form ECB 2 for each month with a transaction</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign investment held at 31 March</th><td className="border border-gray-300 p-3">FLA return, by 15 July</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="setup" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Set up the portal before you need it</h2>
        <p className="text-gray-600 leading-relaxed mb-4">Two registrations come first on the FIRMS portal, and both can hold you up:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Entity Master.</strong> The company&apos;s record: PAN, company number, foreign holding and the person responsible.</li>
          <li><strong>Business User.</strong> The login of the person who files. It is approved by the bank.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Do both in the week the company is incorporated. If the bank rejects a user on day 28, you are late.</p>

        <h2 id="documents" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Documents to attach</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>Inward remittance certificate from the bank</li>
          <li>KYC report on the foreign sender, from the sender&apos;s bank</li>
          <li>Board resolution issuing the shares, with the list of who received them</li>
          <li>Company secretary&apos;s certificate that company law and foreign investment rules were followed</li>
          <li>Valuation certificate by a Chartered Accountant or SEBI-registered merchant banker, for every issue except the first shares at face value</li>
          <li>Memorandum, for the first shares</li>
          <li>PAS-3 receipt, for shares issued after incorporation</li>
          <li>Shareholding before and after the issue</li>
          <li>Government approval letter, if your sector or country needs one</li>
        </ul>

        <h2 id="late-fee" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The late fee, with worked examples</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The formula is <strong>₹7,500 + (0.025% × amount × years late)</strong>. Years are counted to the nearest higher month, to two decimals. The result is rounded up to the next ₹100 and can never be more than the amount itself.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Amount reported</th><th scope="col" className="border border-gray-300 p-3 text-left">How late</th><th scope="col" className="border border-gray-300 p-3 text-left">Calculation</th><th scope="col" className="border border-gray-300 p-3 text-left">Fee</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">₹10 lakh</th><td className="border border-gray-300 p-3">3 months (0.25 year)</td><td className="border border-gray-300 p-3">7,500 + 62.50</td><td className="border border-gray-300 p-3">₹7,600</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">₹1 crore</th><td className="border border-gray-300 p-3">6 months (0.5 year)</td><td className="border border-gray-300 p-3">7,500 + 1,250</td><td className="border border-gray-300 p-3">₹8,800</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">₹10 crore</th><td className="border border-gray-300 p-3">2 years</td><td className="border border-gray-300 p-3">7,500 + 50,000</td><td className="border border-gray-300 p-3">₹57,500</td></tr>
            </tbody>
          </table>
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">The fee is per return. Once the RBI&apos;s advice arrives, pay within 30 days, or it lapses and the fee is worked out again from a new date.</p>

        <h2 id="compounding" className="text-2xl font-bold text-gray-900 mt-12 mb-4">More than three years late, or something else went wrong</h2>
        <p className="text-gray-600 leading-relaxed mb-4">The late fee is for late reporting only. You need compounding, a formal settlement with the RBI, when:</p>

        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li>the filing is more than three years late,</li>
          <li>shares were issued after 60 days without a refund, or</li>
          <li>shares were priced below fair value.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-4">Compounding needs an application, a fee and a statement of facts. The RBI then sets an amount to pay. We have done this for a client with <Link href="/case-studies/china-subsidiary-fema-compounding" className="text-blue-800 font-semibold hover:underline">14 contraventions</Link>.</p>

        <h2 id="rejections" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why banks reject the form</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white"><tr><th scope="col" className="border border-gray-300 p-3 text-left">Reason</th><th scope="col" className="border border-gray-300 p-3 text-left">Fix</th></tr></thead>
            <tbody>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Sender&apos;s name differs from the shareholder&apos;s name</th><td className="border border-gray-300 p-3">Explain with a letter and group chart, or send again from the right account</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">KYC report missing</th><td className="border border-gray-300 p-3">Ask the sending bank through your Indian bank the day the money arrives</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Amount short because of bank charges</th><td className="border border-gray-300 p-3">Send the difference, or issue shares only for the amount received</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Wrong industry code</th><td className="border border-gray-300 p-3">Match the activity code to the memorandum and the investment policy</td></tr>
              <tr><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Valuation older than 90 days at the date of issue</th><td className="border border-gray-300 p-3">Get a fresh certificate</td></tr>
              <tr className="bg-gray-50"><th scope="row" className="border border-gray-300 p-3 text-left font-semibold">Foreign holding does not add up</th><td className="border border-gray-300 p-3">Check every earlier filing before this one</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="we-do" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What we do</h2>
        <p className="text-gray-600 leading-relaxed mb-4">We register the portal users, prepare the certificate and valuation, file the form and answer the bank&apos;s questions until it is approved. FC-GPR for the first shares is included in <Link href="/cost-of-setting-up-a-subsidiary-in-india" className="text-blue-800 font-semibold hover:underline">our setup fee</Link>. For past misses, we list every share issue since incorporation and tell you which need a late fee and which need compounding.</p>

        <h2 id="how-we-help" className="text-2xl font-bold text-gray-900 mt-12 mb-4">How AU Corporate helps</h2>
        <p className="text-gray-600 leading-relaxed mb-4">AU Corporate is a pan-India firm of Chartered Accountants and Company Secretaries, serving foreign companies since 2016. We handle the Indian side end to end, with a fixed written fee and a free first consultation.</p>

        <GuideCTA title={"Late or Unsure About an Old Filing?"} description={"Send us the share issue dates. We will tell you what was missed, the fee and how to fix it."} />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Related services and guides</h2>
        <div className="mb-10"><GuideRelatedCards cards={relatedCards} /></div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <RuleSources ids={["fema-reporting", "late-fee", "foreign-investment", "fema"]} />
        <GuideSources sources={[
          { label: "Reserve Bank of India", href: "https://www.rbi.org.in/" },
        ]} />
        <p className="text-sm text-gray-500 mt-6">Last updated 22 December 2026. General information only, not legal or tax advice. Indian rules change often; confirm current requirements before acting.</p>
      </article>

      <GuideLeadForm title={"Late or Unsure About an Old Filing?"} description={"Send us the share issue dates. We will tell you what was missed, the fee and how to fix it."} />
    </main>
  )
}
