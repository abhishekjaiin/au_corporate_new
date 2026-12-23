import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { deCalendar } from "@/lib/i18n/pages/de"

export const metadata = localeMetadata(deCalendar, translatedAlternates("de", "compliance-calendar"))

export default function Page() {
  return <LocalePage page={deCalendar} />
}
