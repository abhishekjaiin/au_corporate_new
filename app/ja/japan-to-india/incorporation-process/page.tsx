import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { jaSetup } from "@/lib/i18n/pages/ja"

export const metadata = localeMetadata(jaSetup, translatedAlternates("ja", "incorporation-process"))

export default function Page() {
  return <LocalePage page={jaSetup} />
}
