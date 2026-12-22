import { ruleSources, RULE_SOURCES_CHECKED, type RuleSourceId } from "@/lib/guides/rule-sources"

/** Dated list of links to the exact rules a page relies on. */
export function RuleSources({ ids, heading }: { ids: RuleSourceId[]; heading?: string }) {
  return (
    <div className="mb-10">
      {heading && <h2 className="text-2xl font-bold text-gray-900 mb-4">{heading}</h2>}
      <p className="mb-2 font-semibold text-gray-900">Rules quoted on this page (links checked {RULE_SOURCES_CHECKED})</p>
      <ul className="list-disc space-y-1.5 pl-5 text-gray-600">
        {ids.map((id) => (
          <li key={id}>
            <a href={ruleSources[id].href} rel="noopener" target="_blank" className="text-blue-800 font-semibold hover:underline">
              {ruleSources[id].label}
            </a>{" "}
            ({ruleSources[id].note})
          </li>
        ))}
      </ul>
    </div>
  )
}
