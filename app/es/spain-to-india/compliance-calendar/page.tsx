import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { esCalendar } from "@/lib/i18n/pages/es"

export const metadata = localeMetadata(esCalendar, translatedAlternates("es", "compliance-calendar"))

export default function Page() {
  return <LocalePage page={esCalendar} />
}
