import type { Locale } from "@/lib/i18n/locale"

/** Menu, footer, form and popup wording for each language section. */
export type FormText = {
  name: string
  email: string
  need: string
  choose: string
  country: string
  countryHint: string
  phone: string
  phoneHint: string
  company: string
  timeline: string
  message: string
  messageHint: string
  optional: string
  error: string
  send: string
  sending: string
  noteBefore: string
  privacy: string
  noteAfter: string
  /** Same order as LEAD_NEEDS in lib/lead-context.ts. */
  needs: string[]
  /** Same order as LEAD_TIMELINES in lib/lead-context.ts. */
  timelines: string[]
  dialCode: string
  shortName: string
  shortCompany: string
  shortEmail: string
  shortPhone: string
  shortMessage: string
  shortMessageHint: string
  shortSend: string
  thanks: string
  thanksText: string
  bookCall: string
  whatsapp: string
  steps: [string, string, string]
}

export type UiText = {
  home: string
  menu: { label: string; href: string }[]
  menuLabel: string
  openMenu: string
  closeMenu: string
  contact: string
  english: string
  footerAbout: string
  footerPages: string
  footerMore: string
  footerMoreLinks: { label: string; href: string }[]
  footerContact: string
  footerLegal: string
  rights: string
  privacy: string
  terms: string
  callBar: string
  dismiss: string
  close: string
  popupTitle: string
  expertTitle: string
  expertText: string
  tab: string
  tabText: string
  leadEyebrow: string
  leadPoints: string[]
  form: FormText
}

export const UI: Record<Locale, UiText> = {
  de: {
    home: "/de",
    menu: [
      { label: "Überblick", href: "/de/germany-to-india" },
      { label: "Gründung", href: "/de/germany-to-india/incorporation-steps" },
      { label: "Kosten", href: "/de/cost-of-setting-up-a-subsidiary-in-india" },
      { label: "Unterlagen", href: "/de/germany-to-india/documents-handelsregister-apostille" },
      { label: "Fristen", href: "/de/germany-to-india/compliance-calendar" },
      { label: "Feeds", href: "/feeds/de" },
    ],
    menuLabel: "Hauptmenü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    contact: "Anfrage senden",
    english: "English",
    footerAbout:
      "Kanzlei aus Neu-Delhi unter Leitung von Chartered Accountants. Wir gründen indische Tochtergesellschaften und übernehmen Buchhaltung, Steuern und Meldungen.",
    footerPages: "Auf Deutsch",
    footerMore: "Weitere Seiten (Englisch)",
    footerMoreLinks: [
      { label: "Germany to India", href: "/germany-to-india" },
      { label: "Austria to India", href: "/austria-to-india" },
      { label: "Switzerland to India", href: "/switzerland-to-india" },
      { label: "Services", href: "/india-subsidiary-registration" },
      { label: "About us", href: "/about" },
    ],
    footerContact: "Kontakt",
    footerLegal: "Allgemeine Informationen, keine Rechts- oder Steuerberatung.",
    rights: "Alle Rechte vorbehalten.",
    privacy: "Datenschutz (Englisch)",
    terms: "Bedingungen (Englisch)",
    callBar: "Gespräch buchen",
    dismiss: "Ausblenden",
    close: "Schließen",
    popupTitle: "Kontaktieren Sie uns",
    expertTitle: "Mit einem Experten sprechen",
    expertText: "Schreiben Sie uns, was Sie in Indien planen. Sie erhalten innerhalb von 24 Stunden eine Antwort auf Englisch.",
    tab: "Kurzanfrage",
    tabText: "Wir antworten innerhalb von 24 Stunden.",
    leadEyebrow: "AU Corporate kontaktieren",
    leadPoints: ["Gründung und Wahl der Rechtsform", "FDI, FEMA und Meldungen an die RBI", "Steuern, Bankkonto und laufende Pflichten"],
    form: {
      name: "Ihr Name*",
      email: "Geschäftliche E-Mail*",
      need: "Wobei brauchen Sie Hilfe?*",
      choose: "Bitte auswählen",
      country: "Ihr Land",
      countryHint: "z. B. Deutschland, Österreich",
      phone: "Telefon oder WhatsApp",
      phoneHint: "Mit Landesvorwahl",
      company: "Unternehmen",
      timeline: "Wann möchten Sie starten?",
      message: "Was sollten wir noch wissen?",
      messageHint: "Branche, Pläne oder Fragen",
      optional: "(optional)",
      error: "Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an",
      send: "Kostenlose Erstberatung anfragen",
      sending: "Wird gesendet…",
      noteBefore: "Antwort innerhalb von 24 Stunden, auf Englisch. Unverbindlich. Es gilt unsere",
      privacy: "Datenschutzerklärung (Englisch)",
      noteAfter: ".",
      needs: [
        "Indische Tochtergesellschaft gründen",
        "Branch Office, Liaison Office oder Project Office",
        "Buchhaltung, Steuern und Pflichten einer bestehenden Gesellschaft",
        "Meldungen nach FEMA / an die RBI oder versäumte Meldungen",
        "Lohnabrechnung, EOR oder entsandte Mitarbeiter",
        "GCC / eigenes Servicezentrum aufbauen",
        "GST-Registrierung für digitale Leistungen (OIDAR)",
        "Umsatzsteuer-Registrierung in anderen Ländern",
        "Etwas anderes",
      ],
      timelines: ["So bald wie möglich", "In 1 bis 3 Monaten", "In 3 bis 6 Monaten", "Ich informiere mich erst"],
      dialCode: "Landesvorwahl",
      shortName: "Name *",
      shortCompany: "Unternehmen",
      shortEmail: "E-Mail-Adresse *",
      shortPhone: "Telefonnummer",
      shortMessage: "Nachricht",
      shortMessageHint: "Ihre Nachricht",
      shortSend: "Anfrage senden",
      thanks: "Vielen Dank. Ihre Anfrage ist angekommen.",
      thanksText: "Sie erhalten innerhalb von 24 Stunden eine Antwort auf Englisch. Wenn es schneller gehen soll, wählen Sie gleich einen Termin.",
      bookCall: "Kostenloses 30-Minuten-Gespräch buchen",
      whatsapp: "Weiter auf WhatsApp",
      steps: [
        "Wir prüfen Ihre Anfrage und antworten innerhalb von 24 Stunden per E-Mail.",
        "In einem kurzen Gespräch klären wir Rechtsform, Schritte und Zeitplan.",
        "Sie erhalten ein schriftliches Festpreisangebot, bevor die Arbeit beginnt.",
      ],
    },
  },
  es: {
    home: "/es",
    menu: [
      { label: "Guía", href: "/es/spain-to-india" },
      { label: "Constitución", href: "/es/spain-to-india/incorporation-steps" },
      { label: "Costes", href: "/es/spain-to-india/cost-of-setting-up-a-subsidiary-in-india-from-spain" },
      { label: "Documentos", href: "/es/spain-to-india/documents-apostille-and-sworn-translation" },
      { label: "Convenio fiscal", href: "/es/spain-to-india/india-spain-dtaa" },
      { label: "Plazos", href: "/es/spain-to-india/compliance-calendar" },
    ],
    menuLabel: "Menú principal",
    openMenu: "Abrir el menú",
    closeMenu: "Cerrar el menú",
    contact: "Enviar consulta",
    english: "English",
    footerAbout:
      "Despacho de Nueva Delhi dirigido por Chartered Accountants. Constituimos filiales en la India y llevamos su contabilidad, impuestos y declaraciones.",
    footerPages: "En español",
    footerMore: "Más páginas (en inglés)",
    footerMoreLinks: [
      { label: "Spain to India", href: "/spain-to-india" },
      { label: "Europe to India", href: "/europe-to-india" },
      { label: "Services", href: "/india-subsidiary-registration" },
      { label: "About us", href: "/about" },
    ],
    footerContact: "Contacto",
    footerLegal: "Información general. No es asesoramiento legal ni fiscal.",
    rights: "Todos los derechos reservados.",
    privacy: "Privacidad (en inglés)",
    terms: "Condiciones (en inglés)",
    callBar: "Reservar llamada",
    dismiss: "Ocultar",
    close: "Cerrar",
    popupTitle: "Contacte con nosotros",
    expertTitle: "Hable con un experto",
    expertText: "Cuéntenos qué quiere hacer en la India. Recibirá una respuesta en inglés en un plazo de 24 horas.",
    tab: "Consulta rápida",
    tabText: "Respondemos en 24 horas.",
    leadEyebrow: "Contactar con AU Corporate",
    leadPoints: ["Constitución y forma jurídica", "Inversión extranjera, FEMA y avisos al RBI", "Impuestos, cuenta bancaria y obligaciones anuales"],
    form: {
      name: "Su nombre*",
      email: "Correo electrónico de empresa*",
      need: "¿En qué podemos ayudarle?*",
      choose: "Seleccione una opción",
      country: "Su país",
      countryHint: "p. ej., España, México",
      phone: "Teléfono o WhatsApp",
      phoneHint: "Con prefijo del país",
      company: "Empresa",
      timeline: "¿Cuándo quiere empezar?",
      message: "¿Algo más que debamos saber?",
      messageHint: "Sector, planes o preguntas",
      optional: "(opcional)",
      error: "No se ha podido enviar. Inténtelo de nuevo o escriba a",
      send: "Pedir consulta gratuita",
      sending: "Enviando…",
      noteBefore: "Respuesta en 24 horas, en inglés. Sin compromiso. Consulte nuestra",
      privacy: "política de privacidad (en inglés)",
      noteAfter: ".",
      needs: [
        "Constituir una filial en la India",
        "Sucursal, oficina de enlace u oficina de proyecto",
        "Contabilidad, impuestos y obligaciones de una sociedad ya creada",
        "Declaraciones FEMA / RBI o regularizar una pendiente",
        "Nóminas, EOR o personal desplazado",
        "Crear un centro de servicios propio (GCC)",
        "Registro de GST para servicios digitales (OIDAR)",
        "Registro de IVA o impuestos similares en otros países",
        "Otra consulta",
      ],
      timelines: ["Lo antes posible", "En 1 a 3 meses", "En 3 a 6 meses", "Solo me estoy informando"],
      dialCode: "Prefijo del país",
      shortName: "Nombre *",
      shortCompany: "Empresa",
      shortEmail: "Correo electrónico *",
      shortPhone: "Número de teléfono",
      shortMessage: "Mensaje",
      shortMessageHint: "Escriba su mensaje",
      shortSend: "Enviar consulta",
      thanks: "Gracias. Hemos recibido su consulta.",
      thanksText: "Recibirá una respuesta en inglés en un plazo de 24 horas. Si prefiere ir más rápido, reserve ya una llamada.",
      bookCall: "Reservar una llamada gratuita de 30 minutos",
      whatsapp: "Continuar en WhatsApp",
      steps: [
        "Revisamos su consulta y respondemos por correo en un plazo de 24 horas.",
        "En una llamada breve aclaramos la forma jurídica, los pasos y el calendario.",
        "Recibe un presupuesto cerrado por escrito antes de empezar.",
      ],
    },
  },
  ja: {
    home: "/ja",
    menu: [
      { label: "進出ガイド", href: "/ja/japan-to-india" },
      { label: "設立手続き", href: "/ja/japan-to-india/incorporation-process" },
      { label: "費用", href: "/ja/cost-of-setting-up-a-subsidiary-in-india" },
      { label: "必要書類", href: "/ja/japan-to-india/documents-and-apostille" },
      { label: "日印租税条約", href: "/ja/japan-to-india/tax-and-social-security-treaties/india-japan-dtaa-guide" },
      { label: "届出期限", href: "/ja/japan-to-india/compliance-calendar" },
      { label: "日本との提携", href: "/ja/japan-alliance" },
    ],
    menuLabel: "メインメニュー",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    contact: "お問い合わせ",
    english: "English",
    footerAbout: "ニューデリーの勅許会計士が率いる会計事務所です。インド現地法人の設立から、会計・税務・各種届出までを支援します。",
    footerPages: "日本語ページ",
    footerMore: "関連ページ（英語）",
    footerMoreLinks: [
      { label: "Japan to India", href: "/japan-to-india" },
      { label: "Japan–India alliance", href: "/partners/nihon-bashi" },
      { label: "Services", href: "/india-subsidiary-registration" },
      { label: "About us", href: "/about" },
    ],
    footerContact: "連絡先",
    footerLegal: "本サイトの内容は一般的な情報であり、法務・税務上の助言ではありません。",
    rights: "All rights reserved.",
    privacy: "プライバシーポリシー（英語）",
    terms: "利用規約（英語）",
    callBar: "無料相談を予約",
    dismiss: "閉じる",
    close: "閉じる",
    popupTitle: "お問い合わせ",
    expertTitle: "専門家に相談する",
    expertText: "インドでのご計画をお聞かせください。24時間以内に英語でご返信します。日本語での対応をご希望の場合は、その旨をお書きください。",
    tab: "簡単お問い合わせ",
    tabText: "24時間以内にご返信します。",
    leadEyebrow: "AU Corporate に相談する",
    leadPoints: ["会社設立と進出形態の選択", "外資規制（FDI・FEMA）とRBIへの報告", "税務、銀行口座、設立後の届出"],
    form: {
      name: "お名前*",
      email: "メールアドレス（会社）*",
      need: "ご相談内容*",
      choose: "選択してください",
      country: "国",
      countryHint: "例：日本",
      phone: "電話番号または WhatsApp",
      phoneHint: "国番号からご記入ください",
      company: "会社名",
      timeline: "開始希望時期",
      message: "その他お知らせいただきたいこと",
      messageHint: "業種、ご計画、ご質問など",
      optional: "（任意）",
      error: "送信できませんでした。もう一度お試しいただくか、次のアドレスまでメールでご連絡ください：",
      send: "無料で相談する",
      sending: "送信中…",
      noteBefore: "24時間以内に英語でご返信します。日本語での対応をご希望の場合は、その旨をお書きください。",
      privacy: "プライバシーポリシー（英語）",
      noteAfter: "",
      needs: [
        "インド現地法人の設立",
        "支店・駐在員事務所・プロジェクトオフィス",
        "既存のインド法人の会計・税務・コンプライアンス",
        "FEMA・RBIへの報告、または報告漏れの対応",
        "給与計算、EOR、駐在員",
        "GCC（グローバル拠点）の設立",
        "OIDAR（デジタルサービス）のGST登録",
        "他国でのVAT・GST・消費税の登録",
        "その他",
      ],
      timelines: ["できるだけ早く", "1〜3か月以内", "3〜6か月以内", "情報収集中"],
      dialCode: "国番号",
      shortName: "お名前 *",
      shortCompany: "会社名",
      shortEmail: "メールアドレス *",
      shortPhone: "電話番号",
      shortMessage: "お問い合わせ内容",
      shortMessageHint: "ご相談内容をお書きください",
      shortSend: "送信する",
      thanks: "お問い合わせありがとうございます。送信が完了しました。",
      thanksText: "24時間以内に英語でご返信します。お急ぎの場合は、このまま面談の日時をお選びください。",
      bookCall: "30分の無料相談を予約する",
      whatsapp: "WhatsApp で続ける",
      steps: [
        "内容を確認し、24時間以内にメールでご返信します。",
        "短い面談で、進出形態、手順、スケジュールを整理します。",
        "作業を始める前に、書面で固定料金のお見積もりをお渡しします。",
      ],
    },
  },
}
