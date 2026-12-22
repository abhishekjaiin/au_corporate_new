/**
 * Collapsible FAQ list built on native <details>/<summary>, so every answer
 * is in the server-rendered HTML on load (readable by crawlers that don't
 * run JavaScript, and by the browser's find-in-page) while still showing
 * collapsed to visitors. Needs no client JavaScript.
 */
export function FaqItem({ q, a, compact }: { q: string; a: string; compact?: boolean }) {
  // Styles live in globals.css (.faq-i): short markup keeps long FAQ lists light.
  return (
    <details className={compact ? "faq-i faq-c" : "faq-i"}>
      <summary>
        <b>{q}</b>
        <s aria-hidden="true" />
      </summary>
      <p>{a}</p>
    </details>
  )
}

export function FaqAccordion({ faqs, compact }: { faqs: { q: string; a: string }[]; compact?: boolean }) {
  return (
    <div>
      {faqs.map((f) => (
        <FaqItem key={f.q} q={f.q} a={f.a} compact={compact} />
      ))}
    </div>
  )
}
