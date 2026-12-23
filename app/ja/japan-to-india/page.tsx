import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { jaHub } from "@/lib/i18n/pages/ja"

export const metadata = localeMetadata(jaHub, translatedAlternates("ja", "hub"))

export default function Page() {
  return <LocalePage page={jaHub} />
}
