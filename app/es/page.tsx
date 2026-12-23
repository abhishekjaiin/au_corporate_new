import { LocaleHome, localeHomeMetadata } from "@/components/i18n/LocaleHome"
import { esHome } from "@/lib/i18n/pages/home"

export const metadata = localeHomeMetadata(esHome)

export default function Page() {
  return <LocaleHome home={esHome} />
}
