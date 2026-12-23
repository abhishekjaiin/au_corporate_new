import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { jaCalendar } from "@/lib/i18n/pages/ja"

export const metadata = localeMetadata(jaCalendar, translatedAlternates("ja", "compliance-calendar"))

export default function Page() {
  return <LocalePage page={jaCalendar} />
}
