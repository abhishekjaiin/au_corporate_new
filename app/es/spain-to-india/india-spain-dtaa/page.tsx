import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { esTreaty } from "@/lib/i18n/pages/es"

export const metadata = localeMetadata(esTreaty, translatedAlternates("es", "india-dtaa"))

export default function Page() {
  return <LocalePage page={esTreaty} />
}
