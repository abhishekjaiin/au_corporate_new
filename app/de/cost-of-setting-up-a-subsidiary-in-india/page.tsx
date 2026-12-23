import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { costAlternates } from "@/lib/guides/countries"
import { deCost } from "@/lib/i18n/pages/de"

export const metadata = localeMetadata(deCost, costAlternates("de"))

export default function Page() {
  return <LocalePage page={deCost} />
}
