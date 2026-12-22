import { FaqAccordion } from "@/components/FaqAccordion"

export type GuideFaqItem = { q: string; a: string }

/**
 * Collapsible FAQ list in the same style as the service pages (native
 * <details>, so every answer is still in the HTML). Renders the visible list and the matching
 * FAQPage JSON-LD together so they can't drift out of sync.
 */
export function GuideFaqList({
  faqs,
}: {
  faqs: GuideFaqItem[]
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }

  return (
    <div>
      <FaqAccordion faqs={faqs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  )
}
