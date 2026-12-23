import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { esCost } from "@/lib/i18n/pages/es"

export const metadata = localeMetadata(esCost, translatedAlternates("es", "setup-cost"))

export default function Page() {
  return <LocalePage page={esCost} />
}
