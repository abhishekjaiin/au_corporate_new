import { RuleSources } from "@/components/guide/RuleSources"
import Link from "@/components/SiteLink"
import { Breadcrumb } from "@/components/Breadcrumb"
import { GuideHero } from "@/components/guide/GuideHero"
import { GuideTOC } from "@/components/guide/GuideTOC"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideRelatedCards } from "@/components/guide/GuideRelatedCards"
import { GuideCTA } from "@/components/guide/GuideCTA"
import { GuideServiceBox } from "@/components/guide/GuideServiceBox"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import { GuideSources } from "@/components/guide/GuideSources"
import { GuideArticleSchema } from "@/components/guide/GuideArticleSchema"
import { GuideCountryContext } from "@/components/guide/GuideCountryContext"

const PAGE_URL = "https://www.theaucorp.com/singapore-to-india/incorporation-steps"
const PARENT_URL = "https://www.theaucorp.com/singapore-to-india"

const toc = [
  { id: "country-specific", label: "What's different for Singapore companies" },
  { id: "split", label: "The split: Singapore side and Indian side" },
  { id: "what-must-be-filed-after-the-certificate-of-incorporation", label: "What must be filed after the certificate of incorporation?" },
  { id: "steps", label: "The steps in order" },
  { id: "first180", label: "The first 180 days, beyond the incorporation" },
  { id: "cost", label: "Costs" },
  { id: "slips", label: "Where the plan slips" },
  { id: "faqs", label: "Frequently asked questions" },
]

const faqs = [
  { q: "How long does it take to set up an Indian subsidiary from Singapore?", a: "Usually four to six weeks from complete documents to incorporation and bank account opening, and about twelve weeks to payroll and the first filings." },
  { q: "Do Singapore directors need to visit India to incorporate the subsidiary?", a: "No. The filing is online. Directors need digital signatures and notarised identity documents, and the time difference is only two and a half hours." },
  { q: "What are the two RBI deadlines after the capital arrives?", a: "Allot the shares within 60 days of receiving the funds, then file Form FC-GPR within 30 days of allotment." },
  { q: "When must the Indian subsidiary file INC-20A?", a: "Within 180 days of incorporation, confirming that the subscribers have paid for their shares." },
  { q: "Can the Singapore parent be the only shareholder of the Indian company?", a: "A private limited company needs at least two shareholders, so a wholly owned subsidiary uses a nominee or a group company as the second, holding one share." },
  { q: "What is the fee for setting up an Indian subsidiary?", a: "AU Corporate's fee is USD 750 to USD 1,000, all-inclusive, for share capital up to ₹10 lakh (about S$13,500 at an indicative ₹74.0 per Singapore dollar). The costing depends on your plan." },
  { q: "Does the capital have to come from the parent's own bank account?", a: "Yes. Remit from the account of the foreign investor through the banking channel. A payment from a third party can cause the bank to reject the receipt for FEMA purposes." },
  { q: "Can a Singapore resident be a director of an Indian company?", a: "Yes, once they hold a Director Identification Number and a Digital Signature Certificate. The company still needs at least one Resident Director." },
  { q: "What accounting standards does an Indian subsidiary follow?", a: "The Companies Act, 2013 and, above the thresholds, Indian Accounting Standards (Ind AS), which are converged with IFRS. The Singapore parent bridges to SFRS(I) for consolidation." },
  { q: "Does the India-Singapore CECA change how I set up?", a: "No. The CECA of 2005 covers trade, investment and movement of people, and it exempts Singapore citizens from India's EPF, but company law, FEMA and tax rules for the subsidiary are unchanged." },
  { q: "Can the Indian subsidiary employ Singapore nationals?", a: "Yes, with an employment visa (or an OCI card for people of Indian origin) and registration, and with attention to tax and provident fund. See the guides on relocating staff and the employees guide." },
  { q: "What happens if the Indian subsidiary is sued?", a: "The claim is against the subsidiary, not the Singapore parent, subject to the usual exceptions. The contract terms, insurance and arbitration clause shape how the dispute is handled." },
  { q: "What is SPICe+?", a: "The integrated online incorporation form of the Ministry of Corporate Affairs, which can also apply for PAN, TAN and other registrations together." },
]

const relatedCards = [
  { title: "Documents a Singapore Company Must Prepare to Set Up an Indian Subsidiary: ACRA, Notary and Apostille", desc: "The document checklist for a Singapore parent forming an Indian subsidiary: ACRA business profile, constitution, board resolution, director identity papers, notarisation and the Singapore Academy of Law apostille.", href: "/singapore-to-india/documents-acra-apostille" },
  { title: "Funding an Indian Subsidiary from Singapore: Equity, Convertible Instruments, ECB Loans and RBI Reporting", desc: "How a Singapore parent funds an Indian subsidiary: equity pricing, compulsorily convertible instruments, external commercial borrowings, remittance mechanics, FC-GPR and annual FLA return.", href: "/singapore-to-india/funding-and-fema" },
  { title: "Compliance Calendar: Indian Dates for the Subsidiary, Beside the Singapore Parent's Dates", desc: "A calendar of Indian monthly, quarterly and annual filings for a subsidiary of a Singapore company, with the Singapore parent's ACRA and IRAS dates alongside and a note on year-end alignment.", href: "/singapore-to-india/compliance-calendar" },
  { title: "Which Structure Should a Singapore Company Use in India? Subsidiary, Branch, Liaison Office, LLP, GIFT City or Employer of Record", desc: "A decision guide for Singapore companies: wholly owned subsidiary, branch, liaison office, LLP, GIFT City IFSC unit and EOR, with eligibility tests, tax results and a choice by business model.", href: "/singapore-to-india/structure-options" },
]

export default function IncorporationStepsPage() {
  return (
    <main className="min-h-screen bg-white">
      <GuideArticleSchema
        url={PAGE_URL}
        headline="Incorporating a Subsidiary in India from Singapore: Who Does What, in What Order"
        description="A split plan for a Singapore parent forming an Indian private limited company: what the Singapore team does, what the Indian team does, SPICe+, bank account, FC-GPR and the first 180 days."
        datePublished="2026-10-21"
        dateModified="2026-12-22"
        isPartOfUrl={PARENT_URL}
        inLanguage="en-SG"
      />

      <Breadcrumb
        items={[
          { label: "Blog", href: "/blog" },
          { label: "India Entry Services for Singapore Companies", href: "/singapore-to-india" },
          { label: "Incorporating an Indian Subsidiary from Singapore: Who Does What, and When" },
        ]}
      />

      <GuideHero
        eyebrow="Setup: the step-by-step plan"
        title="Incorporating a Subsidiary in India from Singapore: Who Does What, in What Order"
        updated="22 December 2026"
        answer={
          <>
          A Singapore parent forms an Indian private limited company in about four to six weeks from complete
          documents, with the bank account open within that time; the first payroll follows within about twelve weeks. The work splits cleanly:
          the Singapore team supplies the board decision, certified documents and the funds, while the Indian
          team handles the name, SPICe+, registrations, bank account and RBI reporting. Two clocks run after the
          money arrives: share allotment within 60 days and Form FC-GPR within 30 days of allotment.
          </>
        }
      />

      <article className="max-w-4xl mx-auto px-4 py-14">
        <GuideTOC items={toc} />

        <p className="mb-8">
          <Link href="/singapore-to-india" className="text-blue-800 font-semibold hover:underline">
            &larr; Back to India Entry Services for Singapore Companies
          </Link>
        </p>

        <GuideCountryContext country="singapore" topic="incorporation-process" />

        <h2 id="key-facts" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Key facts</h2>
        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <tbody>
              {[
                ["Typical time", "4 to 6 weeks to incorporation and bank account opening; about 12 weeks to payroll and first filings"],
                ["Directors", "At least two, with at least one who has stayed in India 182 days or more in the year"],
                ["Shareholders", "At least two; a wholly owned subsidiary uses a nominee shareholder or a group company as the second"],
                ["Registered office", "A physical address in India with proof of use"],
                ["Main filing", "SPICe+ with the memorandum and articles of association"],
                ["After incorporation", "INC-20A within 180 days; auditor appointment within 30 days; GST, provident fund and ESI registrations as needed"],
                ["RBI", "Shares allotted within 60 days of receiving funds; Form FC-GPR within 30 days of allotment"],
              ].map(([k, v]) => (
                <tr key={k} className="odd:bg-secondary/30">
                  <th scope="row" className="border border-gray-300 p-3 text-left font-semibold text-[#081a42] w-1/3 align-top">{k}</th>
                  <td className="border border-gray-300 p-3 align-top">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="split" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The split: Singapore side and Indian side</h2>
        <div className="overflow-x-auto mb-8">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-[#081a42] text-white">
              <tr>
                <th scope="col" className="border border-gray-300 p-3 text-left">Stage</th>
                <th scope="col" className="border border-gray-300 p-3 text-left">Singapore team</th>
                <th scope="col" className="border border-gray-300 p-3 text-left">Indian team</th>
                <th scope="col" className="border border-gray-300 p-3 text-left">Lead time</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["1. Decide", "Board approves the investment, structure, funding amount and nominee", "Sector check against the FDI Policy; name search", "1 week"],
                ["2. Papers", "Sign, notarise and apostille the document set", "Prepare MoA, AoA and SPICe+ drafts; arrange DSCs and DINs", "1 to 2 weeks"],
                ["3. File", "Send originals or scans; confirm directors", "File SPICe+; receive the certificate of incorporation, CIN, PAN and TAN", "1 to 2 weeks"],
                ["4. Bank", "Provide parent KYC and owner details", "Open the current account; arrange the funds-receipt process", "2 to 4 weeks"],
                ["5. Fund", "Remit capital from the parent's own account in Singapore", "Obtain the inward remittance advice; allot shares within 60 days", "1 to 3 weeks"],
                ["6. Report", "Provide the parent's KYC to the dealer bank", "File Form FC-GPR within 30 days of allotment; valuation certificate", "2 to 4 weeks"],
                ["7. Commence", "Approve the first budget; set the reporting calendar", "File INC-20A within 180 days; register for GST, PF and ESI; appoint the auditor", "4 to 8 weeks"],
              ].map((row, i) => (
                <tr key={row[0]} className={i % 2 === 1 ? "bg-gray-50" : undefined}>
                  <th scope="row" className="border border-gray-300 p-3 text-left font-semibold">{row[0]}</th>
                  <td className="border border-gray-300 p-3">{row[1]}</td>
                  <td className="border border-gray-300 p-3">{row[2]}</td>
                  <td className="border border-gray-300 p-3">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="what-must-be-filed-after-the-certificate-of-incorporation" className="text-2xl font-bold text-gray-900 mt-12 mb-4">What must be filed after the certificate of incorporation?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Three deadlines start at incorporation: appoint the first auditor within 30 days (section 139(6)), issue share certificates within two months (section 56(4)) and file Form INC-20A within 180 days, after the subscribers have paid for their shares (section 10A). Until INC-20A is filed the company cannot start business or borrow.
        </p>
        <p className="text-gray-600 leading-relaxed mb-10">
          For a Singapore parent the money is the usual cause of delay. The Pte. Ltd. that subscribes must pay for the shares from its own bank account, and only then can Form INC-20A be filed.
        </p>

        <h2 id="steps" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The steps in order</h2>
        <ol className="list-decimal pl-6 space-y-3 text-gray-700 mb-10">
          <li><strong>Check the sector.</strong> Match the activity to the FDI Policy to confirm the Automatic Route and check Press Note 3 if any owner is in a land-border country.</li>
          <li><strong>Choose the directors.</strong> One must satisfy the 182-day residence test. Singapore-based directors can be appointed but must sign digitally.</li>
          <li><strong>Prepare and legalise the Singapore documents.</strong> See <Link href="/singapore-to-india/documents-acra-apostille" className="text-blue-800 font-semibold hover:underline">the documents guide</Link>.</li>
          <li><strong>Reserve the name and file SPICe+.</strong> The Registrar issues the Certificate of Incorporation with the CIN. PAN and TAN follow with it.</li>
          <li><strong>Open the bank account.</strong> The bank verifies the Singapore parent&apos;s ownership chain. Expect questions on ultimate owners.</li>
          <li><strong>Send the capital.</strong> Remit from the parent&apos;s own account. A third party remittance is a red flag for the Indian bank.</li>
          <li><strong>Allot shares and report to the RBI.</strong> Allot within 60 days of the funds arriving. File Form FC-GPR within 30 days of allotment.</li>
          <li><strong>Commence business.</strong> File INC-20A within 180 days, appoint the first auditor within 30 days and register for GST, provident fund and ESI where applicable.</li>
        </ol>

        <h2 id="first180" className="text-2xl font-bold text-gray-900 mt-12 mb-4">The first 180 days, beyond the incorporation</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-10">
          <li><strong>Month 1:</strong> bank mandate, accounting set-up, GST registration decision, payroll provider.</li>
          <li><strong>Month 2:</strong> signing of intercompany agreements (services, licences, loans) with transfer pricing support, and the TRC and Form 41 set for the parent.</li>
          <li><strong>Month 3 and 4:</strong> hiring, ESI and provident fund registration, shops and establishment licence, professional tax in the state.</li>
          <li><strong>Before day 180:</strong> INC-20A declaration of commencement, which allows the company to start business and operate fully.</li>
        </ul>

        <h2 id="cost" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Costs</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
          <li><strong>Government fees and stamp duty</strong> depend on the state and the authorised capital.</li>
          <li><strong>Professional fees</strong> for incorporation, registrations and the first reports.</li>
          <li><strong>Valuation certificate</strong> needed for share issue pricing under FEMA.</li>
          <li><strong>Bank and remittance charges</strong> on the capital transfer, which can include foreign exchange margins.</li>
        </ul>

        <p className="text-gray-600 leading-relaxed mb-10">
          AU Corporate&apos;s fee for setting up the subsidiary is USD 750 to USD 1,000, all-inclusive, for share capital up to
          ₹10 lakh (₹10 lakh is about S$13,500 at an indicative ₹74.0 per Singapore dollar on 21 October 2026).
          The costing depends on your plan.
        </p>

        <h2 id="slips" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Where the plan slips</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-10">
          <li>Address proof or passport details that differ from ACRA records.</li>
          <li>A bank that asks for owner documents the Singapore team has not prepared.</li>
          <li>Funds sent before the valuation is ready, which then misses the 60-day allotment clock.</li>
          <li>Allotment done but FC-GPR left to the end of the month.</li>
          <li>No Resident Director in place when the Registrar asks.</li>
        </ul>

        <h2 id="sg-documents" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Preparing the Singapore documents</h2>
        <p className="text-gray-700 mb-4">Singapore parents usually move quickly because ACRA records are easy to obtain. Download the business profile from BizFile, have the company&apos;s constitution and the board resolution certified, and have each document notarised by a Singapore notary public before the Singapore Academy of Law adds the apostille. Check that directors&apos; names and addresses match their passports and proof of address exactly.</p>
        <p className="text-gray-700 mb-4">If the Singapore company is a holding company owned by individuals or funds in other countries, prepare an ownership chart up to the beneficial owners before the incorporation starts. The Indian bank and, where any owner is in a country sharing a land border with India, the approval process will both need it. Sending scanned copies to India for checking before the originals are couriered avoids a second round of notarisation if anything needs correcting.</p>
        <p className="text-gray-700 mb-4">Allow for Singapore Academy of Law processing times and keep a second certified set of the core documents, because Indian banks sometimes ask for originals after incorporation when the account is opened.</p>
        <p className="text-gray-700 mb-4">Track the originals by courier and record when each document was certified, because banks prefer documents issued within the last few months.</p>

        <h2 id="official-sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Official sources</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Check the rules at the primary sources:{" "}
          <a href="https://www.incometax.gov.in/" rel="noopener" target="_blank" className="text-blue-800 font-semibold hover:underline">Income Tax Department (India)</a>,{" "}
          <a href="https://www.rbi.org.in/" rel="noopener" target="_blank" className="text-blue-800 font-semibold hover:underline">Reserve Bank of India</a>,{" "}
          <a href="https://www.mca.gov.in/" rel="noopener" target="_blank" className="text-blue-800 font-semibold hover:underline">Ministry of Corporate Affairs</a>,{" "}
          <a href="https://www.iras.gov.sg/" rel="noopener" target="_blank" className="text-blue-800 font-semibold hover:underline">IRAS</a>,{" "}
          <a href="https://www.acra.gov.sg/" rel="noopener" target="_blank" className="text-blue-800 font-semibold hover:underline">ACRA</a>{" "}
          and the{" "}
          <a href="https://www.sal.org.sg/" rel="noopener" target="_blank" className="text-blue-800 font-semibold hover:underline">Singapore Academy of Law (apostilles)</a>.
        </p>
        <RuleSources ids={["foreign-investment", "fema-reporting", "companies", "social-security", "apostille"]} />

        <GuideServiceBox path="/singapore-to-india/incorporation-steps" />
        <GuideCTA
          title="You focus on your business. We handle India."
          description="Tell us your plan and we will map the next steps on a call."
        />

        <h2 id="faqs" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently asked questions</h2>
        <GuideFaqList faqs={faqs} />

        <h2 id="related" className="text-2xl font-bold text-gray-900 mt-12 mb-6">Related Services and Resources</h2>
        <div className="mb-10">
          <GuideRelatedCards cards={relatedCards} />
        </div>

        <h2 id="sources" className="text-2xl font-bold text-gray-900 mt-12 mb-4">Sources</h2>
        <GuideSources
          sources={[
            { label: "Ministry of Corporate Affairs: incorporation", href: "https://www.mca.gov.in/" },
            { label: "Reserve Bank of India: FEMA and foreign investment reporting", href: "https://www.rbi.org.in/" },
            { label: "DPIIT: Consolidated FDI Policy", href: "https://dpiit.gov.in" },
          ]}
        />

        <p className="mt-6">
          <Link href="/singapore-to-india" className="text-blue-800 font-semibold hover:underline">
            &larr; Back to India Entry Services for Singapore Companies
          </Link>
        </p>


        <p className="text-sm text-gray-500 mt-6">
          Last updated 22 December 2026. General information only, not legal or tax advice. Indian and Singapore
          rules change often; confirm current requirements before acting.
        </p>
      </article>

      <GuideLeadForm
        title="Ready to Incorporate from Singapore?"
        description="Tell us your sector, share capital and target date, and we'll send the SPICe+ checklist for a Singapore parent and a fixed quote."
      />
    </main>
  )
}
