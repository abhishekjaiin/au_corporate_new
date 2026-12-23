import type { Locale } from "@/lib/i18n/locale"

/** A page link. `en: true` marks a page that exists only in English. */
type PageLink = { label: string; href: string; en?: boolean }

/** Text of a translated home page. Same order of sections as the English home page (app/page.tsx). */
export type LocaleHomeData = {
  locale: Locale
  title: string
  description: string
  ogLocale: string
  /** Shown after links that open an English page. */
  inEnglish: string
  hero: { h1: string; text: string; call: string; guide: PageLink; cardTitle: string; services: string[] }
  trust: [string, string][]
  stages: { h: string; text: string; steps: { title: string; timing: string; text: string }[] }
  /** Six services, in the order of the icons in LocaleHome. */
  services: { h: string; text: string; more: string; items: (PageLink & { text: string })[] }
  clients: { h: string; text: string; countriesTitle: string; countries: PageLink[]; industriesTitle: string; industries: [string, string][] }
  about: { h: string; paragraphs: string[]; links: PageLink[]; approachTitle: string; approach: string }
  why: { h: string; items: [string, string][] }
  structures: { h: string; text: string; head: string[]; rows: (PageLink & { cells: string[] })[] }
  faq: { h: string; items: { q: string; a: string }[] }
  guides: { h: string; text: string; items: (PageLink & { text: string })[] }
  lead: { title: string; text: string }
}

const S = {
  subsidiary: "/india-subsidiary-registration",
  accounting: "/accounting-reporting-audit-support",
  fema: "/fema-rbi-compliance",
  tax: "/corporate-tax-gst-transfer-pricing",
  roc: "/secretarial-roc-compliance",
  payroll: "/payroll-expat-services",
}

export const deHome: LocaleHomeData = {
  locale: "de",
  title: "AU Corporate: Kanzlei für Tochtergesellschaften in Indien",
  description: "Kanzlei in Neu-Delhi für ausländische Unternehmen: Gründung, Buchhaltung, Steuern, RBI-Meldungen und Löhne in Indien. Festpreis, kostenloses Erstgespräch.",
  ogLocale: "de_DE",
  inEnglish: "auf Englisch",
  hero: {
    h1: "Ihre indische Tochtergesellschaft: von der Gründung bis zum laufenden Betrieb",
    text: "AU Corporate ist eine Kanzlei in Neu-Delhi unter Leitung von Chartered Accountants. Wir begleiten ausländische Unternehmen beim Markteintritt, bei der Gründung und im Tagesgeschäft in Indien.",
    call: "Kostenloses Gespräch buchen",
    guide: { label: "Leitfaden für deutsche Firmen", href: "/de/germany-to-india" },
    cardTitle: "Ein Ansprechpartner für",
    services: [
      "Gründung der Gesellschaft",
      "Monatliche Buchhaltung und Berichte",
      "Meldungen an die Zentralbank (RBI)",
      "Gesellschaftsrecht und Register",
      "Steuern und GST",
      "Betreuung entsandter Mitarbeiter",
      "Jahresabschluss und Begleitung der Prüfung",
    ],
  },
  trust: [
    ["Seit 2016", "Für Mandanten in ganz Indien tätig"],
    ["Unter CA-Leitung", "Chartered Accountants und weitere Fachleute"],
    ["Alles aus einer Hand", "Von der Gründung bis zu den Jahrespflichten"],
    ["FEMA · RBI · GST · ROC", "Behördenmeldungen, die wir übernehmen"],
  ],
  stages: {
    h: "Wir begleiten Sie in jeder Phase",
    text: "Vom Beschluss in Ihrem Land bis zu jeder jährlichen Meldung in Indien.",
    steps: [
      { title: "Planen", timing: "Vor der Gründung", text: "Rechtsform, Investitionsregeln und Unterlagen der Muttergesellschaft" },
      { title: "Gründen", timing: "4 bis 6 Wochen", text: "Name, Eintragung, Steuernummern PAN und TAN, Bankkonto" },
      { title: "Einrichten", timing: "Erste 180 Tage", text: "RBI-Meldung FC-GPR, Anteilsscheine, erster Abschlussprüfer, Aufnahme der Geschäfte" },
      { title: "Betreiben", timing: "Jeden Monat", text: "Buchhaltung, GST, Steuerabzug, Löhne und Berichte an die Mutter" },
      { title: "Jahrespflichten", timing: "Jedes Jahr", text: "RBI-Jahresmeldung, Prüfung, Hauptversammlung, Registermeldungen, Steuererklärung" },
    ],
  },
  services: {
    h: "Unsere Leistungen für Ihre indische Gesellschaft",
    text: "Ein Team für alles, was ein ausländisches Unternehmen in Indien braucht: Aufbau, Betrieb und Meldungen.",
    more: "Mehr erfahren",
    items: [
      { label: "Gründung der Tochtergesellschaft", href: "/de/germany-to-india/incorporation-steps", text: "Eigene Tochter oder Joint Venture: Name, Eintragung, Steuernummern, Bankkonto und Ausgabe der Anteile." },
      { label: "Buchhaltung, Berichte und Prüfung", href: S.accounting, en: true, text: "Monatliche Buchhaltung, Berichte nach US GAAP oder IFRS und Abstimmung mit dem Abschlussprüfer." },
      { label: "Devisenrecht und RBI-Meldungen", href: S.fema, en: true, text: "FC-GPR, FC-TRS, die Jahresmeldung FLA, Darlehen der Mutter und Rückführung von Geldern." },
      { label: "Steuern, GST und Verrechnungspreise", href: S.tax, en: true, text: "Steuererklärung, Vorauszahlungen, Steuerabzug, GST und Dokumentation konzerninterner Geschäfte." },
      { label: "Gesellschaftsrecht und Register", href: S.roc, en: true, text: "Sitzungen, Hauptversammlung, Jahresmeldungen, ansässiger Direktor und eingetragener Firmensitz." },
      { label: "Löhne und entsandte Mitarbeiter", href: S.payroll, en: true, text: "Lohnabrechnung, Sozialabgaben, Arbeitsverträge und Steuern für Expats." },
    ],
  },
  clients: {
    h: "Für wen wir arbeiten",
    text: "Ausländische Unternehmen mit eigener Gesellschaft in Indien, aus vielen Branchen.",
    countriesTitle: "Länderseiten",
    countries: [
      { label: "Deutschland", href: "/de/germany-to-india" },
      { label: "Österreich", href: "/austria-to-india", en: true },
      { label: "Schweiz", href: "/switzerland-to-india", en: true },
      { label: "Niederlande", href: "/netherlands-to-india", en: true },
      { label: "Europa", href: "/europe-to-india", en: true },
    ],
    industriesTitle: "Branchen",
    industries: [
      ["Industrie und Maschinenbau", "Werk, Zoll und Einkauf im Konzern"],
      ["Software und IT", "Entwicklungsteams, die an die Mutter abrechnen"],
      ["Elektronik", "Fertigung, Einfuhr und Förderprogramme"],
      ["Handel und Vertrieb", "Einfuhr eigener Produkte, GST und Preise"],
      ["Infrastruktur", "Projektgesellschaften und Joint Ventures"],
    ],
  },
  about: {
    h: "Wer wir sind",
    paragraphs: [
      "AU Corporate wurde 2016 gegründet. Zum Team gehören Chartered Accountants, CPAs, Company Secretaries, Kostenrechner, Juristen, Branchenfachleute und ehemalige Bankmitarbeiter.",
      "Wir betreuen Muttergesellschaften aus mehr als zehn Ländern und arbeiten mit ihnen auf Englisch.",
    ],
    links: [
      { label: "Über uns", href: "/about", en: true },
      { label: "Fallbeispiele", href: "/case-studies", en: true },
    ],
    approachTitle: "Unser Ansatz",
    approach: "Ein Partner statt fünf Dienstleister: Markteintritt, Buchhaltung, Steuern, Meldungen und Beratung kommen aus einem Team.",
  },
  why: {
    h: "Warum ausländische Unternehmen uns wählen",
    items: [
      ["Steuern, Recht und Bank in einem Team", "Fachleute aus allen Bereichen arbeiten bei uns zusammen. Sie müssen nichts an eine andere Kanzlei weitergeben."],
      ["Berichte, die Ihre Zentrale versteht", "Monatsberichte nach US GAAP oder IFRS, mit abgestimmten Konzernkonten."],
      ["Ein fester Ansprechpartner", "Eine Person kennt Ihre Meldungen, Fristen und Vorgeschichte."],
      ["Festpreis vor dem Start", "Die Gründung kostet 750 bis 1.000 USD. Sie erhalten das Angebot schriftlich."],
    ],
  },
  structures: {
    h: "Welche Rechtsform passt?",
    text: "Wer in Indien Personal einstellt oder Umsatz macht, wählt meist eine Tochtergesellschaft. Die drei Büroformen passen zu engeren Zwecken.",
    head: ["Form", "Umsatz in Indien?", "Genehmigung", "Geeignet für"],
    rows: [
      { label: "Tochtergesellschaft", href: "/de/germany-to-india/incorporation-steps", cells: ["Ja", "In den meisten Branchen keine, nur Meldung an die RBI", "Personal, Verkauf, Produktion, Entwicklungszentrum"] },
      { label: "Zweigniederlassung (Branch Office)", href: "/branch-office-registration", en: true, cells: ["Ja, für erlaubte Tätigkeiten", "Bank oder RBI", "Arbeit der Muttergesellschaft in Indien"] },
      { label: "Verbindungsbüro (Liaison Office)", href: "/liaison-office-registration", en: true, cells: ["Nein", "Bank oder RBI", "Marktbeobachtung und Kontaktpflege"] },
      { label: "Projektbüro (Project Office)", href: "/project-office-registration", en: true, cells: ["Ja, aus dem Projekt", "Mit indischem Auftrag meist automatisch", "Ein einzelner Auftrag"] },
    ],
  },
  faq: {
    h: "Häufige Fragen",
    items: [
      { q: "Welche Aufgaben übernimmt AU Corporate?", a: "Gründung, Buchhaltung, Steuern, GST, RBI-Meldungen, Registermeldungen und Löhne. Sie können alles oder nur einzelne Leistungen beauftragen." },
      { q: "Was kosten Ihre Leistungen?", a: "Die Gründung kostet 750 bis 1.000 USD, einschließlich indischer Gebühren und Stempelsteuer bis 1 Million Rupien Kapital. Die monatliche Buchhaltung beginnt bei 240 USD. Kosten in Ihrem Land kommen hinzu." },
      { q: "Können Sie eine bestehende indische Gesellschaft übernehmen?", a: "Ja. Wir prüfen zuerst die früheren Meldungen und schließen Lücken. Danach übernehmen wir die laufenden Termine." },
      { q: "In welcher Sprache arbeiten Sie?", a: "Sie können uns auf Deutsch schreiben. Antworten, Gespräche und Berichte sind auf Englisch." },
      { q: "Haben Sie ein Büro in Deutschland?", a: "Nein. Unser Team sitzt in Indien, mit Sitz in Neu-Delhi. Termine finden per Video statt und richten sich nach Ihrer Zeitzone." },
      { q: "Können Sie den ansässigen Direktor stellen?", a: "Wir helfen, wenn Sie noch keine geeignete Person in Indien haben. Umfang und Preis stehen in einem eigenen Angebot." },
    ],
  },
  guides: {
    h: "Ratgeber auf Deutsch",
    text: "Kurz erklärt, mit Tabellen, Fristen und Preisen.",
    items: [
      { label: "Leitfaden Markteintritt", href: "/de/germany-to-india", text: "Rechtsform, Steuern, Personal und typische Fehler." },
      { label: "Kosten einer Gründung", href: "/de/cost-of-setting-up-a-subsidiary-in-india", text: "Einmalige und laufende Kosten im Überblick." },
      { label: "Unterlagen und Legalisation", href: "/de/germany-to-india/documents-handelsregister-apostille", text: "Warum eine Apostille für Indien nicht reicht." },
      { label: "Fristen und Pflichten", href: "/de/germany-to-india/compliance-calendar", text: "Alle Termine eines indischen Geschäftsjahres." },
    ],
  },
  lead: { title: "Was planen Sie in Indien?", text: "Schreiben Sie uns auf Deutsch oder Englisch. Wir antworten innerhalb von 24 Stunden auf Englisch. Das erste Gespräch ist kostenlos." },
}

export const esHome: LocaleHomeData = {
  locale: "es",
  title: "AU Corporate: su despacho para filiales en la India",
  description: "Despacho de Nueva Delhi para empresas extranjeras: filiales, contabilidad, impuestos, avisos al RBI y nóminas en la India. Primera consulta gratis.",
  ogLocale: "es_ES",
  inEnglish: "en inglés",
  hero: {
    h1: "Su filial en la India: de la constitución a la gestión diaria",
    text: "AU Corporate es un despacho de Nueva Delhi dirigido por Chartered Accountants. Ayudamos a empresas extranjeras a entrar en la India, crear su filial y mantenerla al día.",
    call: "Reservar llamada gratuita",
    guide: { label: "Guía para empresas españolas", href: "/es/spain-to-india" },
    cardTitle: "Un solo equipo para",
    services: [
      "Constitución de la sociedad",
      "Contabilidad e informes mensuales",
      "Avisos al banco central (RBI)",
      "Obligaciones societarias",
      "Impuestos y GST",
      "Servicios para personal desplazado",
      "Cierre anual y apoyo en la auditoría",
    ],
  },
  trust: [
    ["Desde 2016", "Atendemos a clientes en toda la India"],
    ["Dirección CA", "Chartered Accountants y otros especialistas"],
    ["De principio a fin", "De la constitución a las obligaciones anuales"],
    ["FEMA · RBI · GST · ROC", "Trámites oficiales que gestionamos"],
  ],
  stages: {
    h: "Le acompañamos en cada etapa",
    text: "Desde el acuerdo en su país hasta cada declaración anual en la India.",
    steps: [
      { title: "Planificar", timing: "Antes de constituir", text: "Forma jurídica, reglas de inversión y documentos de la matriz" },
      { title: "Constituir", timing: "De 4 a 6 semanas", text: "Nombre, registro, números fiscales PAN y TAN, cuenta bancaria" },
      { title: "Poner en marcha", timing: "Primeros 180 días", text: "Aviso FC-GPR al RBI, títulos de acciones, primer auditor, inicio de actividad" },
      { title: "Gestionar", timing: "Cada mes", text: "Contabilidad, GST, retenciones, nóminas e informes para la matriz" },
      { title: "Cumplir", timing: "Cada año", text: "Declaración al RBI, auditoría, junta general, registro e impuesto sobre beneficios" },
    ],
  },
  services: {
    h: "Servicios para su sociedad en la India",
    text: "Todo lo que una empresa extranjera necesita para crear, gestionar y mantener al día su filial.",
    more: "Más información",
    items: [
      { label: "Constitución de la filial", href: "/es/spain-to-india/incorporation-steps", text: "Filial propia o joint venture: nombre, registro, números fiscales, cuenta bancaria y emisión de acciones." },
      { label: "Contabilidad, informes y auditoría", href: S.accounting, en: true, text: "Contabilidad mensual, informes en US GAAP o IFRS y coordinación con el auditor." },
      { label: "Control de cambios y RBI", href: S.fema, en: true, text: "FC-GPR, FC-TRS, declaración anual FLA, préstamos de la matriz y envío de fondos al exterior." },
      { label: "Impuestos, GST y precios de transferencia", href: S.tax, en: true, text: "Impuesto sobre beneficios, pagos a cuenta, retenciones, GST y operaciones con el grupo." },
      { label: "Obligaciones societarias", href: S.roc, en: true, text: "Consejos, junta general, registro anual, administrador residente y domicilio social." },
      { label: "Nóminas y personal desplazado", href: S.payroll, en: true, text: "Nóminas, cotizaciones, contratos de trabajo e impuestos de los expatriados." },
    ],
  },
  clients: {
    h: "Con quién trabajamos",
    text: "Empresas extranjeras de muchos sectores con sociedad propia en la India.",
    countriesTitle: "Páginas por país",
    countries: [
      { label: "España", href: "/es/spain-to-india" },
      { label: "Estados Unidos", href: "/usa-to-india", en: true },
      { label: "Francia", href: "/france-to-india", en: true },
      { label: "Italia", href: "/italy-to-india", en: true },
      { label: "Europa", href: "/europe-to-india", en: true },
    ],
    industriesTitle: "Sectores",
    industries: [
      ["Energía e infraestructura", "Sociedades de proyecto y contratos largos"],
      ["Automoción e industria", "Fábricas, aduanas y compras al grupo"],
      ["Tecnología y software", "Equipos en la India que facturan a la matriz"],
      ["Comercio y distribución", "Importación de productos propios y GST"],
      ["Logística", "Almacenes y registros en varios estados"],
    ],
  },
  about: {
    h: "Quiénes somos",
    paragraphs: [
      "AU Corporate nació en 2016. En el equipo hay Chartered Accountants, CPA, Company Secretaries, especialistas en costes, abogados, expertos sectoriales y antiguos empleados de banca.",
      "Trabajamos con matrices de más de diez países. Las reuniones y los informes son en inglés.",
    ],
    links: [
      { label: "Conózcanos", href: "/about", en: true },
      { label: "Casos de clientes", href: "/case-studies", en: true },
    ],
    approachTitle: "Nuestra forma de trabajar",
    approach: "Un equipo en lugar de cinco proveedores: entrada en el mercado, contabilidad, impuestos, trámites y asesoramiento en un mismo despacho.",
  },
  why: {
    h: "Por qué nos eligen las empresas extranjeras",
    items: [
      ["Impuestos, derecho y banca juntos", "Los especialistas trabajan en el mismo equipo. No tiene que coordinar varios despachos."],
      ["Informes que su central entiende", "Informes mensuales en US GAAP o IFRS, con las cuentas del grupo conciliadas."],
      ["Una persona de contacto", "Alguien que conoce sus trámites, sus plazos y su historial."],
      ["Precio cerrado por escrito", "La constitución cuesta de 750 a 1.000 USD. Lo confirmamos antes de empezar."],
    ],
  },
  structures: {
    h: "¿Qué forma jurídica necesita?",
    text: "Si va a contratar o facturar en la India, lo habitual es una filial. Los tres tipos de oficina sirven para fines más limitados.",
    head: ["Forma", "¿Puede facturar en la India?", "Autorización", "Indicada para"],
    rows: [
      { label: "Filial", href: "/es/spain-to-india/incorporation-steps", cells: ["Sí", "Ninguna en la mayoría de los sectores, solo aviso al RBI", "Contratar, vender, fabricar o crear un centro propio"] },
      { label: "Sucursal (Branch Office)", href: "/branch-office-registration", en: true, cells: ["Sí, en actividades permitidas", "Banco o RBI", "Trabajo propio de la matriz en la India"] },
      { label: "Oficina de enlace (Liaison Office)", href: "/liaison-office-registration", en: true, cells: ["No", "Banco o RBI", "Estudiar el mercado y mantener contactos"] },
      { label: "Oficina de proyecto (Project Office)", href: "/project-office-registration", en: true, cells: ["Sí, del proyecto", "Normalmente automática con un contrato indio", "Un único contrato"] },
    ],
  },
  faq: {
    h: "Preguntas frecuentes",
    items: [
      { q: "¿De qué se encarga AU Corporate?", a: "De la constitución, la contabilidad, los impuestos, el GST, los avisos al RBI, el registro y las nóminas. Puede contratar todo o solo una parte." },
      { q: "¿Cuánto cuestan sus servicios?", a: "La constitución cuesta de 750 a 1.000 USD, con tasas indias e impuesto de timbre para un capital de hasta 1 millón de rupias. La contabilidad mensual empieza en 240 USD. Los trámites en su país se pagan aparte." },
      { q: "¿Pueden hacerse cargo de una sociedad ya creada?", a: "Sí. Primero revisamos las declaraciones anteriores y corregimos lo que falte. Después llevamos los plazos de cada mes y cada año." },
      { q: "¿En qué idioma trabajan?", a: "Puede escribirnos en español. Las respuestas, las reuniones y los informes son en inglés." },
      { q: "¿Tienen oficina en España?", a: "No. Nuestro equipo está en la India, con sede en Nueva Delhi. Las reuniones son por vídeo y se adaptan a su horario." },
      { q: "¿Pueden ayudarnos a encontrar un administrador residente?", a: "Sí, si todavía no tiene a una persona adecuada en la India. El alcance y el precio van en un presupuesto aparte." },
    ],
  },
  guides: {
    h: "Guías en español",
    text: "Explicaciones breves, con tablas, plazos y precios.",
    items: [
      { label: "Guía para invertir en la India", href: "/es/spain-to-india", text: "Forma jurídica, impuestos, personal y errores frecuentes." },
      { label: "Cuánto cuesta", href: "/es/spain-to-india/cost-of-setting-up-a-subsidiary-in-india-from-spain", text: "Gastos iniciales, costes anuales y capital." },
      { label: "Documentos y apostilla", href: "/es/spain-to-india/documents-apostille-and-sworn-translation", text: "Qué papeles hacen falta y en qué orden." },
      { label: "Convenio fiscal", href: "/es/spain-to-india/india-spain-dtaa", text: "Retenciones en dividendos, intereses y servicios." },
    ],
  },
  lead: { title: "¿Qué quiere hacer en la India?", text: "Puede escribirnos en español o en inglés. Respondemos en inglés en un plazo de 24 horas. La primera consulta es gratuita." },
}

export const jaHome: LocaleHomeData = {
  locale: "ja",
  title: "AU Corporate｜インド現地法人の設立・会計・税務を支援",
  description: "ニューデリーの会計事務所AU Corporateが、外国企業のインド現地法人の設立、会計、税務、RBIへの届出、給与計算をまとめて支援します。初回相談は無料です。",
  ogLocale: "ja_JP",
  inEnglish: "英語",
  hero: {
    h1: "インド現地法人の設立から運営まで、一つのチームで支援します",
    text: "AU Corporateは、勅許会計士が率いるニューデリーの会計事務所です。外国企業のインド進出、現地法人の設立、設立後の会計・税務・届出を支援しています。",
    call: "無料相談を予約する",
    guide: { label: "日本企業向け進出ガイド", href: "/ja/japan-to-india" },
    cardTitle: "まとめてお任せいただけること",
    services: ["会社設立", "月次の会計と報告", "インド準備銀行（RBI）への届出", "会社法に基づく手続き", "法人税とGST", "駐在員向けサービス", "年次決算と監査の対応"],
  },
  trust: [
    ["2016年設立", "インド全土のお客様に対応"],
    ["勅許会計士が統括", "会計・法務・税務の専門家が在籍"],
    ["設立から運営まで", "毎年の届出まで継続して支援"],
    ["FEMA・RBI・GST・ROC", "当事務所が対応する届出"],
  ],
  stages: {
    h: "進出の各段階を支援します",
    text: "日本での取締役会決議から、インドでの毎年の届出まで対応します。",
    steps: [
      { title: "計画", timing: "設立前", text: "進出形態、外資規制、親会社の書類の確認" },
      { title: "設立", timing: "4〜6週間", text: "社名の承認、登記、納税者番号（PAN・TAN）、銀行口座" },
      { title: "設立直後", timing: "最初の180日", text: "FC-GPRの提出、株券の発行、初代監査人の選任、事業開始の届出" },
      { title: "運営", timing: "毎月", text: "会計、GST、源泉税、給与計算、親会社への報告" },
      { title: "年次手続き", timing: "毎年", text: "RBIへの年次報告、監査、株主総会、登記局への届出、法人税申告" },
    ],
  },
  services: {
    h: "インド現地法人向けサービス",
    text: "設立、日々の運営、届出まで、外国企業に必要な業務を一つのチームで行います。",
    more: "詳しく見る",
    items: [
      { label: "現地法人の設立", href: "/ja/japan-to-india/incorporation-process", text: "100%子会社や合弁会社の社名承認、登記、納税者番号、口座開設、親会社への株式発行。" },
      { label: "会計・報告・監査対応", href: S.accounting, en: true, text: "月次の記帳、米国基準またはIFRSの報告資料、法定監査人との調整。" },
      { label: "外国為替管理法とRBIへの届出", href: S.fema, en: true, text: "FC-GPR、FC-TRS、年次のFLA報告、親子ローン、海外への送金。" },
      { label: "法人税・GST・移転価格", href: S.tax, en: true, text: "法人税申告、予定納税、源泉税、GST、グループ間取引の文書化。" },
      { label: "会社法の手続き", href: S.roc, en: true, text: "取締役会、株主総会、年次届出、居住取締役、登記上の住所。" },
      { label: "給与計算・駐在員", href: S.payroll, en: true, text: "給与計算、社会保険、雇用契約、駐在員の税務。" },
    ],
  },
  clients: {
    h: "ご支援しているお客様",
    text: "さまざまな業種で、インドに現地法人を持つ外国企業を支援しています。",
    countriesTitle: "国・地域別のページ",
    countries: [
      { label: "日本", href: "/ja/japan-to-india" },
      { label: "シンガポール", href: "/singapore-to-india", en: true },
      { label: "アメリカ", href: "/usa-to-india", en: true },
      { label: "韓国", href: "/south-korea-to-india", en: true },
      { label: "台湾", href: "/taiwan-to-india", en: true },
    ],
    industriesTitle: "業種",
    industries: [
      ["製造業", "工場の立ち上げ、輸入通関、グループ内仕入れ"],
      ["電子部品・機器", "生産拠点の設立、輸入登録、優遇制度"],
      ["IT・開発拠点", "日本向けの開発チーム、移転価格"],
      ["商社・販売会社", "自社製品の輸入、GST、販売価格の設定"],
      ["インフラ", "長期案件の現地法人、複数州でのGST登録"],
    ],
  },
  about: {
    h: "AU Corporateについて",
    paragraphs: [
      "2016年に設立しました。勅許会計士、CPA、会社秘書役、原価会計士、弁護士、業界の専門家、銀行出身者が在籍しています。",
      "10か国以上の親会社を支援してきました。日本については、日本橋国際会計事務所と連携しています。",
    ],
    links: [
      { label: "日本との提携", href: "/ja/japan-alliance" },
      { label: "事務所紹介", href: "/about", en: true },
      { label: "支援事例", href: "/case-studies", en: true },
    ],
    approachTitle: "私たちの考え方",
    approach: "窓口は一つです。進出支援、会計、税務、届出、助言を同じチームで行うため、複数の業者を取りまとめる必要はありません。",
  },
  why: {
    h: "外国企業に選ばれる理由",
    items: [
      ["税務・法務・銀行の専門家が在籍", "社内で連携して対応するため、別の事務所への依頼は不要です。"],
      ["本社にそのまま使える報告書", "米国基準またはIFRSの月次資料を作成し、グループ間取引の残高も照合します。"],
      ["専任の担当者", "届出、期限、これまでの経緯を把握した担当者が窓口になります。"],
      ["着手前に料金を確定", "設立費用は750〜1,000米ドルです。書面でお見積もりします。"],
    ],
  },
  structures: {
    h: "どの進出形態が合いますか",
    text: "インドで人を雇う場合や売上を上げる場合は、現地法人が一般的です。3種類の事務所は、目的が限られる場合に向いています。",
    head: ["形態", "インドでの売上", "承認", "向いている目的"],
    rows: [
      { label: "現地法人", href: "/ja/japan-to-india/incorporation-process", cells: ["可能", "多くの業種で不要。RBIへの報告のみ", "採用、販売、製造、開発拠点"] },
      { label: "支店（Branch Office）", href: "/branch-office-registration", en: true, cells: ["認められた業務のみ可能", "銀行またはRBI", "親会社の業務をインドで行う場合"] },
      { label: "駐在員事務所（Liaison Office）", href: "/liaison-office-registration", en: true, cells: ["不可", "銀行またはRBI", "市場調査と連絡業務"] },
      { label: "プロジェクトオフィス（Project Office）", href: "/project-office-registration", en: true, cells: ["対象案件のみ可能", "インドの契約があれば原則不要", "単独の受注案件"] },
    ],
  },
  faq: {
    h: "よくあるご質問",
    items: [
      { q: "どのような業務を依頼できますか？", a: "会社設立、会計、法人税、GST、RBIへの届出、登記局への届出、給与計算をお任せいただけます。一部の業務だけのご依頼も可能です。" },
      { q: "費用はいくらですか？", a: "設立費用は750〜1,000米ドルです。資本金100万ルピーまでの政府手数料と印紙税を含みます。月次会計は240米ドルからです。日本でかかる費用は別途必要です。" },
      { q: "設立済みの現地法人も引き受けてもらえますか？", a: "はい。まず過去の届出を確認し、漏れがあれば対応します。その後、毎月と毎年の手続きを引き継ぎます。" },
      { q: "日本語で相談できますか？", a: "日本語でお問い合わせいただけます。ご返信は英語です。日本語での対応をご希望の場合は、日本橋国際会計事務所と連携します。" },
      { q: "日本に事務所はありますか？", a: "日本に自社の事務所はありません。拠点はニューデリーです。打ち合わせはオンラインで、日本の時間に合わせて行います。" },
      { q: "居住取締役の手配を手伝ってもらえますか？", a: "はい。インドに適任者がいない場合にご相談ください。業務の範囲と料金は別途お見積もりします。" },
    ],
  },
  guides: {
    h: "日本語のガイド",
    text: "手続き、費用、期限を表でわかりやすくまとめています。",
    items: [
      { label: "インド進出ガイド", href: "/ja/japan-to-india", text: "進出形態、税務、駐在員、よくある失敗。" },
      { label: "設立費用と維持費", href: "/ja/cost-of-setting-up-a-subsidiary-in-india", text: "初期費用、毎年の費用、資本金の考え方。" },
      { label: "必要書類とアポスティーユ", href: "/ja/japan-to-india/documents-and-apostille", text: "書類の一覧と取得の順番。" },
      { label: "日印租税条約", href: "/ja/japan-to-india/tax-and-social-security-treaties/india-japan-dtaa-guide", text: "配当、利子、役務の料金にかかる源泉税。" },
    ],
  },
  lead: { title: "インドでの計画をお聞かせください", text: "24時間以内に英語でご返信します。日本語での対応をご希望の場合は、その旨をお書きください。初回のご相談は無料です。" },
}
