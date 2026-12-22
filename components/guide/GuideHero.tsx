import type { ReactNode } from "react"
import Link from "@/components/SiteLink"
import { AuthorLink } from "@/components/AuthorLink"
import { GuideAnswerBox } from "@/components/guide/GuideAnswerBox"
import { InquiryTrigger } from "@/components/InquiryTrigger"
import { GuideHeroFacts } from "@/components/guide/GuideHeroFacts"
import { GuideServiceBand } from "@/components/guide/GuideServiceBand"

/**
 * Hero for country pages and the other in-depth pages. It uses the same
 * layout as the service pages (two columns, consultation and quote buttons,
 * trust line, service summary card) so country pages read as AU Corporate's
 * services for that country. The reviewer line keeps the author and date
 * signals. `answer` is the page's short answer: it sits directly under the H1,
 * above the fee card and the service band, so readers and answer engines get
 * it first. Breadcrumb renders separately, above this.
 */
export function GuideHero({
  eyebrow,
  title,
  dek,
  answer,
  updated,
}: {
  eyebrow: string
  title: string
  dek?: string
  /** Short answer (inline JSX, no block elements). */
  answer?: ReactNode
  updated: string
}) {
  return (
    <>
    <section className="bg-gradient-to-r from-[#081a42] to-[#0d2a5c] text-white py-14 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-10 lg:items-start">
          <div className="flex-[1.4] min-w-0">
            <span className="text-sm font-semibold uppercase tracking-wider text-gold">{eyebrow}</span>
            <h1 className="mb-5 mt-3 text-4xl font-bold md:text-5xl leading-tight">{title}</h1>
            {answer && <GuideAnswerBox title="Short answer">{answer}</GuideAnswerBox>}
            {dek && <p className="mb-6 text-lg leading-relaxed text-white/85 max-w-2xl">{dek}</p>}
            <div className="flex flex-wrap gap-3 mb-6">
              <a
                href="https://cal.com/abhishek-jaiin-ybbklq/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-3 rounded-lg font-bold text-sm bg-gold text-[#081a42] hover:bg-gold-dark transition"
              >
                Book a Free Call
              </a>
              <InquiryTrigger className="inline-block px-5 py-3 rounded-lg font-bold text-sm border-2 border-white text-white hover:bg-white/10 transition">
                Get a Fixed Quote
              </InquiryTrigger>
            </div>
            <p className="text-sm text-white/70"><Link href="/case-studies" className="underline underline-offset-2 hover:text-white">150+ Subsidiaries Incorporated</Link> &middot; Parent Companies from 10+ Countries &middot; Since 2016</p>
            <p className="mt-3 text-xs text-white/60">
              Reviewed by <AuthorLink className="font-semibold text-white/80 hover:underline" />, Chartered Accountant (ICAI membership no. 544646) &middot; Updated {updated}
            </p>
          </div>
          <GuideHeroFacts />
        </div>
      </div>
    </section>
    <GuideServiceBand />
    </>
  )
}
