import type { Metadata } from "next"
import { Fragment, type ReactNode } from "react"
import Link from "@/components/SiteLink"
import { Breadcrumb } from "@/components/Breadcrumb"
import { InquiryTrigger } from "@/components/InquiryTrigger"
import { GuideFaqList } from "@/components/guide/GuideFaqList"
import { GuideLeadForm } from "@/components/guide/GuideLeadForm"
import type { Block, LocalePageData } from "@/lib/i18n/page-types"
import { UI } from "@/lib/i18n/ui"

const SITE = "https://www.theaucorp.com"

const TEXT = {
  de: {
    short: "Kurz gesagt",
    call: "Kostenloses Gespräch buchen",
    quote: "Festpreis anfragen",
    trust: "Über 150 gegründete Tochtergesellschaften · Mandanten aus mehr als 10 Ländern · Seit 2016",
    updated: "Stand:",
    toc: "Auf dieser Seite",
    faq: "Häufige Fragen",
    more: "Weitere Seiten auf Deutsch",
    sources: "Quellen",
    note: "Allgemeine Informationen, keine Rechts- oder Steuerberatung. Regeln ändern sich. Bitte lassen Sie Ihren Fall prüfen, bevor Sie handeln.",
    dateLocale: "de-DE",
    ogLocale: "de_DE",
  },
  es: {
    short: "En pocas palabras",
    call: "Reservar llamada gratuita",
    quote: "Pedir presupuesto",
    trust: "Más de 150 filiales constituidas · Clientes de más de 10 países · Desde 2016",
    updated: "Actualizado:",
    toc: "En esta página",
    faq: "Preguntas frecuentes",
    more: "Más páginas en español",
    sources: "Fuentes",
    note: "Información general. No es asesoramiento legal ni fiscal. Las normas cambian: confirme su caso antes de actuar.",
    dateLocale: "es-ES",
    ogLocale: "es_ES",
  },
  ja: {
    short: "要点",
    call: "無料相談を予約する",
    quote: "見積もりを依頼する",
    trust: "インド現地法人の設立実績150社以上 ・ 10か国以上の親会社を支援 ・ 2016年設立",
    updated: "更新日：",
    toc: "このページの内容",
    faq: "よくあるご質問",
    more: "関連ページ（日本語）",
    sources: "出典",
    note: "本ページは一般的な情報であり、法務・税務上の助言ではありません。制度は変更されることがあります。実行前に個別にご確認ください。",
    dateLocale: "ja-JP",
    ogLocale: "ja_JP",
  },
}

const A = "text-blue-800 font-semibold hover:underline"

/** Turns **bold** and [text](href) into elements. */
function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) return <strong key={i}>{bold[1]}</strong>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!link) return <Fragment key={i}>{part}</Fragment>
    const [, label, href] = link
    // Feeds and other sites need a full page load; our own pages use the router.
    if (href.startsWith("/feeds") || href.startsWith("http")) return <a key={i} href={href} rel={href.startsWith("http") ? "noopener" : undefined} className={A}>{label}</a>
    return <Link key={i} href={href} className={A}>{label}</Link>
  })
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") return <p className="mb-4 leading-relaxed text-gray-700">{inline(block)}</p>
  if ("note" in block) return <p className="mb-5 rounded-r-xl border-l-4 border-gold bg-[#fffbe6] p-4 leading-relaxed text-gray-800">{inline(block.note)}</p>
  if ("ul" in block)
    return (
      <ul className="mb-5 list-disc space-y-2 pl-6 leading-relaxed text-gray-700">
        {block.ul.map((x) => <li key={x}>{inline(x)}</li>)}
      </ul>
    )
  if ("ol" in block)
    return (
      <ol className="mb-5 list-decimal space-y-3 pl-6 leading-relaxed text-gray-700">
        {block.ol.map((x) => <li key={x}>{inline(x)}</li>)}
      </ol>
    )
  return (
    <div className="mb-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-gray-50">
            {block.table.head.map((h) => <th key={h} scope="col" className="border border-gray-300 p-3 text-left font-bold text-gray-900">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="border border-gray-300 p-3 text-left font-semibold text-gray-900">{inline(cell)}</th>
                ) : (
                  <td key={i} className="border border-gray-300 p-3 text-gray-700">{inline(cell)}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function localeMetadata(page: LocalePageData, alternates: Metadata["alternates"]): Metadata {
  const { title, description } = page
  return {
    title: { absolute: title },
    description,
    alternates,
    openGraph: {
      type: "article",
      siteName: "AU Corporate",
      title,
      description,
      url: `${SITE}${page.path}`,
      locale: TEXT[page.locale].ogLocale,
      images: [{ url: `${SITE}/og?title=${encodeURIComponent(page.h1)}`, width: 1200, height: 630, alt: page.h1 }],
    },
    twitter: { card: "summary_large_image", title, description },
  }
}

/** Page layout shared by every translated page. The text lives in lib/i18n/pages. */
export function LocalePage({ page }: { page: LocalePageData }) {
  const t = TEXT[page.locale]
  const ui = UI[page.locale]
  const url = `${SITE}${page.path}`
  const ja = page.locale === "ja"
  const others = ui.menu.filter((m) => m.href !== page.path)
  const current = ui.menu.find((m) => m.href === page.path)
  const crumbs = page.path === ui.menu[0].href ? [{ label: current?.label ?? page.h1 }] : [{ label: ui.menu[0].label, href: ui.menu[0].href }, { label: current?.label ?? page.h1 }]
  const org = { "@id": `${SITE}/#organization` }
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: page.h1, description: page.description, inLanguage: page.locale, dateModified: page.published },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: page.h1,
        description: page.description,
        inLanguage: page.locale,
        author: org,
        publisher: org,
        datePublished: page.published,
        dateModified: page.published,
        mainEntityOfPage: { "@id": `${url}#webpage` },
      },
    ],
  }

  return (
    <div lang={page.locale} className={`min-h-screen bg-white ${ja ? "[line-break:strict]" : ""}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb items={crumbs} />

      <section className="bg-gradient-to-r from-[#081a42] to-[#0d2a5c] py-12 text-white md:py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 lg:flex-row lg:items-start">
          <div className="min-w-0 flex-[1.4]">
            <span className="text-sm font-semibold tracking-wider text-gold">{page.eyebrow}</span>
            <h1 className={`mb-5 mt-3 font-bold ${ja ? "text-2xl leading-snug [word-break:auto-phrase] md:text-4xl" : `text-3xl leading-tight md:text-5xl ${page.locale === "de" ? "hyphens-auto" : ""}`}`}>{page.h1}</h1>
            <div className="mb-6 rounded-r-xl border-l-4 border-gold bg-[#fffbe6] p-6 text-gray-800">
              <span className="mb-2 block text-sm font-bold text-[#081a42]">{t.short}</span>
              <p className="leading-relaxed">{inline(page.answer)}</p>
            </div>
            <div className="mb-6 flex flex-wrap gap-3">
              <a href="https://cal.com/abhishek-jaiin-ybbklq/30min" target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg bg-gold px-5 py-3 text-sm font-bold text-[#081a42] transition hover:bg-[#F2B705]">
                {t.call}
              </a>
              <InquiryTrigger className="inline-block rounded-lg border-2 border-white px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">{t.quote}</InquiryTrigger>
            </div>
            <p className="text-sm text-white/80">{t.trust}</p>
            <p className="mt-2 text-xs text-white/70">
              {t.updated} <time dateTime={page.published}>{new Date(`${page.published}T12:00:00Z`).toLocaleDateString(t.dateLocale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>
            </p>
          </div>
          <div className="flex-1 rounded-2xl bg-white p-6 text-gray-900 shadow-lg">
            <h2 className="mb-4 text-lg font-bold text-[#081a42]">{page.facts.title}</h2>
            <dl className="divide-y divide-gray-200 text-sm">
              {page.facts.rows.map(([k, v]) => (
                <div key={k} className="py-3">
                  <dt className="font-semibold text-gray-900">{k}</dt>
                  <dd className="mt-1 text-gray-700">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12">
        <nav aria-label={t.toc} className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="mb-2 font-bold text-gray-900">{t.toc}</p>
          <ul className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {[...page.sections.map((s) => ({ id: s.id, h: s.h })), { id: "faq", h: t.faq }].map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="text-blue-800 hover:underline">{s.h}</a></li>
            ))}
          </ul>
        </nav>

        {page.sections.map((s) => (
          <section key={s.id}>
            <h2 id={s.id} className={`mb-4 mt-10 scroll-mt-28 font-bold text-gray-900 ${ja ? "text-xl [word-break:auto-phrase] md:text-2xl" : "text-2xl"}`}>{s.h}</h2>
            {s.blocks.map((b, i) => <BlockView key={i} block={b} />)}
          </section>
        ))}

        <h2 id="faq" className="mb-4 mt-12 scroll-mt-28 text-2xl font-bold text-gray-900">{t.faq}</h2>
        <GuideFaqList faqs={page.faqs} />

        <h2 className="mb-4 mt-12 text-2xl font-bold text-gray-900">{t.more}</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {others.map((m) => (
            <li key={m.href} className="rounded-lg border border-gray-200 p-4">{inline(`[${m.label}](${m.href})`)}</li>
          ))}
        </ul>

        <h2 className="mb-3 mt-12 text-lg font-bold text-gray-900">{t.sources}</h2>
        <ul className="list-disc space-y-1 pl-6 text-sm">
          {page.sources.map((s) => <li key={s.href}>{inline(`[${s.label}](${s.href})`)}</li>)}
        </ul>
        <p className="mt-6 text-sm text-gray-600">{t.note}</p>
      </article>

      <GuideLeadForm title={page.leadTitle} description={page.leadText} eyebrow={ui.leadEyebrow} points={ui.leadPoints} />
    </div>
  )
}
