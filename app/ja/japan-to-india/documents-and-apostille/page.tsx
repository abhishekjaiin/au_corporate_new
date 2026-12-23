import { LocalePage, localeMetadata } from "@/components/i18n/LocalePage"
import { translatedAlternates } from "@/lib/guides/countries"
import { jaDocs } from "@/lib/i18n/pages/ja"

export const metadata = localeMetadata(jaDocs, translatedAlternates("ja", "documents-and-apostille"))

export default function Page() {
  return <LocalePage page={jaDocs} />
}
