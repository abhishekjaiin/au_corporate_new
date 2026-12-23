import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { costAlternates } from "@/lib/guides/countries"
import { jaCost } from "@/lib/i18n/pages/ja"

export const metadata = localeMetadata(jaCost, costAlternates("ja"))

export default function Page() {
  return <LocalePage page={jaCost} />
}
