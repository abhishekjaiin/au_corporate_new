import type { LocalePageData } from "@/lib/i18n/page-types"

const PUBLISHED = "2026-12-23"
const LEAD_TEXT = "Schreiben Sie uns auf Deutsch oder Englisch. Wir antworten innerhalb von 24 Stunden auf Englisch. Das erste Gespräch ist kostenlos."

const MCA = { label: "Ministry of Corporate Affairs (Indien)", href: "https://www.mca.gov.in/" }
const RBI = { label: "Reserve Bank of India", href: "https://www.rbi.org.in/" }
const TAX = { label: "Income Tax Department (Indien)", href: "https://www.incometax.gov.in/" }
const HCCH = { label: "Haager Konferenz: Beitritt Indiens zum Apostille-Übereinkommen, mit deutschem Einspruch", href: "https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=929&disp=type" }
const EMBASSY = { label: "Indische Botschaft Berlin: Beglaubigung von Handelsdokumenten (PDF)", href: "https://indianembassyberlin.gov.in/pdf/menu/Attestation_of_Documents_11Aug_22.pdf" }

export const deHub: LocalePageData = {
  locale: "de",
  path: "/de/germany-to-india",
  title: "Markteintritt Indien: Leitfaden für deutsche Firmen 2026",
  description: "Indien für deutsche Unternehmen: Rechtsform, Gründung, Kosten, Unterlagen, Steuern und Mitarbeiter. Mit Tabellen, Fristen und kostenlosem Erstgespräch.",
  eyebrow: "Von Deutschland nach Indien",
  h1: "Markteintritt in Indien: Leitfaden für deutsche Unternehmen",
  answer: "Eine deutsche GmbH oder AG kann in den meisten Branchen **100 Prozent** einer indischen Private Limited Company halten, ohne vorherige Genehmigung. Die Gründung dauert etwa **4 bis 6 Wochen**, sobald die Unterlagen fertig sind. Unser Festpreis beträgt **750 bis 1.000 USD**.",
  facts: {
    title: "Das Wichtigste auf einen Blick",
    rows: [
      ["Übliche Rechtsform", "Private Limited Company, ähnlich einer GmbH"],
      ["Gesellschafter und Direktoren", "Je mindestens zwei. Ein Direktor muss in Indien ansässig sein"],
      ["Mindestkapital", "Gesetzlich keines"],
      ["Dividenden", "10 % indische Steuer nach dem DBA"],
      ["Geschäftsjahr", "1. April bis 31. März"],
    ],
  },
  sections: [
    {
      id: "rechtsform",
      h: "Welche Form passt zu Ihrem Vorhaben?",
      blocks: [
        "Entscheidend ist, was Ihr Team in Indien tun soll. Wer verkauft, produziert oder Personal einstellt, braucht fast immer eine eigene Gesellschaft.",
        {
          table: {
            head: ["Ihr Plan", "Übliche Form", "Worauf Sie achten sollten"],
            rows: [
              ["Verkauf oder Service in Indien", "Eigene Tochtergesellschaft", "GST-Registrierung und Verrechnungspreise"],
              ["Produktion mit Partner", "Joint Venture", "Stimmrechte, Ausstieg und Technologie vertraglich regeln"],
              ["Entwicklungs- oder Servicezentrum", "Eigene Tochtergesellschaft (GCC)", "Kostenaufschlag und deutsche Regeln zur Funktionsverlagerung"],
              ["Ein einzelnes Projekt", "Project Office", "Nur mit Vertrag eines indischen Kunden"],
              ["Markt erst beobachten", "Liaison Office", "Darf keine Umsätze erzielen"],
            ],
          },
        },
        "Die Unterschiede zwischen Tochter, Zweigniederlassung und Verbindungsbüro erklärt unsere Seite [Niederlassung in Indien](/feeds/de/service/niederlassung-indien).",
      ],
    },
    {
      id: "ablauf",
      h: "So läuft der Markteintritt ab",
      blocks: [
        {
          ol: [
            "**Plan festlegen:** Tätigkeit, Standort, Kapital und Direktoren.",
            "**Beschluss in Deutschland:** Die Gesellschafter oder die Geschäftsführung stimmen der Gründung zu.",
            "**Unterlagen vorbereiten:** Handelsregisterauszug, Satzung und Beschluss werden übersetzt und für Indien beglaubigt.",
            "**Gesellschaft eintragen:** Der Antrag läuft online über das indische Unternehmensministerium.",
            "**Konto und Kapital:** Nach der Einzahlung werden Anteile ausgegeben und der indischen Zentralbank (RBI) gemeldet.",
          ],
        },
        "Jeder Schritt mit Zuständigkeit und Dauer steht unter [Tochtergesellschaft in Indien gründen](/de/germany-to-india/incorporation-steps).",
        { note: "**Wichtig bei den Unterlagen:** Zwischen Deutschland und Indien gilt das Apostille-Übereinkommen nicht. Planen Sie die Beglaubigung durch die indische Auslandsvertretung ein. Mehr dazu unter [Unterlagen und Legalisation](/de/germany-to-india/documents-handelsregister-apostille)." },
      ],
    },
    {
      id: "steuern",
      h: "Steuern zwischen Deutschland und Indien",
      blocks: [
        {
          table: {
            head: ["Zahlung aus Indien", "Höchstsatz in Indien", "Behandlung in Deutschland"],
            rows: [
              ["Dividenden", "10 %", "Zu 95 % steuerfrei nach § 8b KStG, wenn eine Kapitalgesellschaft mindestens 10 % hält"],
              ["Zinsen", "10 %", "Steuerpflichtig, indische Steuer grundsätzlich anrechenbar"],
              ["Lizenzen und technische Leistungen", "10 %", "Steuerpflichtig, indische Steuer grundsätzlich anrechenbar"],
            ],
          },
        },
        "Den Satz von 10 Prozent gibt es nur mit einer deutschen Ansässigkeitsbescheinigung und dem indischen Formular 41 (früher Form 10F). Beides muss vor der Zahlung vorliegen. Eine indische Gesellschaft zahlt im vereinfachten Regime rund 25,17 Prozent Körperschaftsteuer.",
        "Alle Artikel des Abkommens erklärt der Beitrag [DBA Deutschland-Indien](/feeds/de/blog/dba-deutschland-indien).",
      ],
    },
    {
      id: "mitarbeiter",
      h: "Mitarbeiter einstellen oder entsenden",
      blocks: [
        {
          ul: [
            "**Örtliches Personal** erhält indische Verträge. Dazu gehören die Rentenkasse (Provident Fund) und eine Abfindung (Gratuity), in der Regel nach fünf Jahren.",
            "**Entsandte Mitarbeiter** brauchen ein Arbeitsvisum und eine Anmeldung bei der Ausländerbehörde FRRO.",
            "**Sozialversicherung:** Mit einer Entsendebescheinigung bleiben sie bis zu 48 Monate in der deutschen Versicherung. Eine Verlängerung um 12 Monate ist möglich.",
            "**Betriebsstätte:** Wer in Indien für die deutsche Mutter Verträge schließt, kann dort eine Steuerpflicht auslösen.",
          ],
        },
        "Den genauen Fahrplan finden Sie unter [Mitarbeiter nach Indien entsenden](/feeds/de/service/entsendung-indien).",
      ],
    },
    {
      id: "deutsches-recht",
      h: "Diese deutschen und EU-Regeln gelten weiter",
      blocks: [
        {
          ul: [
            "**Datenschutz:** Für Indien gibt es keinen Angemessenheitsbeschluss der EU. Üblich sind Standardvertragsklauseln und eine Prüfung der Übermittlung.",
            "**Funktionsverlagerung:** Wenn eine Aufgabe samt Gewinnchance nach Indien wechselt, kann in Deutschland Steuer anfallen.",
            "**Lieferketten:** Das Lieferkettengesetz und der CO₂-Grenzausgleich betreffen auch Daten aus Indien.",
            "**Verträge:** Deutsche Urteile lassen sich in Indien nicht direkt vollstrecken. Ein Schiedsverfahren, zum Beispiel nach DIS-Regeln, ist meist sicherer.",
          ],
        },
      ],
    },
    {
      id: "freihandel",
      h: "Freihandelsabkommen EU–Indien: Was ändert sich?",
      blocks: [
        "Das Abkommen wurde am 16. Dezember 2026 unterzeichnet, ist aber noch nicht in Kraft. Zuerst müssen das Europäische Parlament und Indien zustimmen. Erwartet wird das Inkrafttreten im Jahr 2027.",
        "Es soll Zölle senken, zum Beispiel auf Maschinen und Bauteile. Gründung, Finanzierung und Besteuerung einer indischen Gesellschaft bleiben gleich. Warten müssen Sie mit der Gründung deshalb nicht.",
      ],
    },
    {
      id: "fehler",
      h: "Sechs typische Fehler",
      blocks: [
        {
          ul: [
            "Eine Apostille bestellen, obwohl für Indien eine Legalisation nötig ist.",
            "Namen in Pass, Handelsregister und Beschluss unterschiedlich schreiben.",
            "Anteile später als 60 Tage nach dem Geldeingang ausgeben.",
            "Keinen in Indien ansässigen Direktor einplanen.",
            "Dividenden ohne Ansässigkeitsbescheinigung auszahlen.",
            "Mitarbeiter ohne Entsendevertrag nach Indien schicken.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "Kann eine GmbH eine indische Gesellschaft allein besitzen?", a: "Wirtschaftlich ja. Das indische Recht verlangt zwei Gesellschafter. Deshalb hält meist eine Konzerngesellschaft oder ein Treuhänder einen einzelnen Anteil." },
    { q: "Brauche ich eine Genehmigung, um in Indien zu investieren?", a: "In den meisten Branchen nicht. Einige Bereiche, etwa Verteidigung oder Medien, haben Obergrenzen oder brauchen eine Zustimmung. Wir prüfen Ihre Tätigkeit vor der Gründung." },
    { q: "Muss ich für die Gründung nach Indien reisen?", a: "Nein. Der Antrag läuft online. Die indische Bank kann jedoch eine Videoprüfung oder ein Treffen mit einem Zeichnungsberechtigten verlangen." },
    { q: "Wer kann der in Indien ansässige Direktor sein?", a: "Jede geeignete Person, die sich im Geschäftsjahr mindestens 182 Tage in Indien aufhält. Das kann ein indischer Mitarbeiter, ein entsandter Manager oder ein professioneller Direktor sein." },
    { q: "Betreut AU Corporate uns auf Deutsch?", a: "Sie können uns auf Deutsch schreiben. Gespräche und Antworten sind auf Englisch." },
  ],
  sources: [MCA, RBI, TAX, HCCH],
  published: PUBLISHED,
  leadTitle: "Planen Sie den Schritt nach Indien?",
  leadText: LEAD_TEXT,
}

export const deSetup: LocalePageData = {
  locale: "de",
  path: "/de/germany-to-india/incorporation-steps",
  title: "Tochtergesellschaft in Indien gründen: Ablauf in 8 Schritten",
  description: "So gründet eine GmbH oder AG ihre Tochtergesellschaft in Indien: 8 Schritte vom Beschluss bis zur RBI-Meldung, mit Dauer, Zuständigkeit und Fristen.",
  eyebrow: "Gründung Schritt für Schritt",
  h1: "Tochtergesellschaft in Indien gründen: der Ablauf",
  answer: "Die Gründung hat **acht Schritte** und dauert etwa **4 bis 6 Wochen**, sobald die beglaubigten Unterlagen vorliegen. Die Eintragung selbst braucht meist 7 bis 15 Arbeitstage. Danach folgen Bankkonto, Kapital und die Meldung an die RBI.",
  facts: {
    title: "Voraussetzungen",
    rows: [
      ["Gesellschafter", "Mindestens zwei, zum Beispiel GmbH und Schwestergesellschaft"],
      ["Direktoren", "Mindestens zwei, davon einer mit 182 Tagen Aufenthalt in Indien"],
      ["Adresse", "Ein eingetragener Sitz in Indien"],
      ["Kapital", "Kein Mindestbetrag. Üblich sind 12 bis 18 Monate Kosten"],
      ["Reise nötig?", "Für den Antrag nicht"],
    ],
  },
  sections: [
    {
      id: "schritte",
      h: "Die acht Schritte im Überblick",
      blocks: [
        {
          table: {
            head: ["Schritt", "Was passiert", "Wer"],
            rows: [
              ["1. Struktur prüfen", "Branche, Beteiligung, Kapital und Standort klären", "Beide Seiten"],
              ["2. Beschluss fassen", "Gründung, Name, Direktoren und Bevollmächtigten festlegen", "Ihr Unternehmen"],
              ["3. Unterlagen beglaubigen", "Übersetzung, Notar, Landgericht, indische Vertretung", "Ihr Unternehmen"],
              ["4. Digitale Signaturen", "Signatur für jeden Unterzeichner beantragen", "AU Corporate"],
              ["5. Name und Eintragung", "Online-Antrag SPICe+ einreichen", "AU Corporate"],
              ["6. Bankkonto eröffnen", "Unterlagen und Eigentümer durch die Bank prüfen lassen", "Bank, mit unserer Hilfe"],
              ["7. Kapital einzahlen", "Überweisung vom Konto des Gesellschafters", "Ihr Unternehmen"],
              ["8. Anteile und Meldung", "Anteile ausgeben und Form FC-GPR einreichen", "AU Corporate"],
            ],
          },
        },
      ],
    },
    {
      id: "deutschland",
      h: "Was in Deutschland zu tun ist (Schritte 1 bis 3)",
      blocks: [
        "Schicken Sie uns alle Entwürfe, bevor jemand zum Notar geht. Kleine Unterschiede bei Namen oder Adressen sind der häufigste Grund für Rückfragen.",
        {
          ul: [
            "**Beschluss:** Er nennt die neue Gesellschaft, das Kapital, die Direktoren und die Person, die unterschreiben darf.",
            "**Vertretungsregel:** Bei Gesamtvertretung müssen zwei Personen unterschreiben. Eine Unterschrift allein reicht dann nicht.",
            "**Beglaubigung:** Deutsche Unterlagen brauchen eine Legalisation. Die Reihenfolge erklärt die Seite [Unterlagen und Legalisation](/de/germany-to-india/documents-handelsregister-apostille).",
          ],
        },
      ],
    },
    {
      id: "indien",
      h: "Was in Indien passiert (Schritte 4 bis 6)",
      blocks: [
        "SPICe+ ist der gemeinsame Online-Antrag des Unternehmensministeriums. Er umfasst die Namensprüfung, Satzung, Direktorennummern (DIN) sowie die Steuernummern PAN und TAN. Für bis zu drei Direktoren wird die DIN direkt mit vergeben.",
        "Danach stellt das Register die Gründungsurkunde aus. Erst dann kann die Bank das Konto eröffnen. Sie fragt nach den Eigentümern hinter der GmbH, bis zu den natürlichen Personen. Eine Übersicht der Beteiligungen spart hier Zeit.",
      ],
    },
    {
      id: "kapital",
      h: "Kapital und Meldung an die RBI (Schritte 7 und 8)",
      blocks: [
        {
          ul: [
            "Das Geld muss vom **eingetragenen Gesellschafter** kommen, nicht von einer anderen Konzernfirma.",
            "Die Anteile werden innerhalb von **60 Tagen** nach Geldeingang ausgegeben. Sonst muss das Geld zurück.",
            "Form **FC-GPR** folgt innerhalb von **30 Tagen** nach der Ausgabe.",
            "Der Ausgabepreis darf nicht unter dem ermittelten Marktwert liegen.",
          ],
        },
      ],
    },
    {
      id: "danach",
      h: "Direkt nach der Gründung",
      blocks: [
        {
          table: {
            head: ["Aufgabe", "Frist"],
            rows: [
              ["Erste Sitzung des Boards", "30 Tage nach der Eintragung"],
              ["Ersten Abschlussprüfer bestellen", "30 Tage nach der Eintragung"],
              ["Geschäftsbeginn melden (INC-20A)", "180 Tage nach der Eintragung"],
              ["GST und Lohnabrechnung anmelden", "Vor Umsätzen oder Einstellungen, soweit nötig"],
            ],
          },
        },
        "Die laufenden Termine finden Sie unter [Fristen und Pflichten](/de/germany-to-india/compliance-calendar).",
      ],
    },
    {
      id: "zeitplan",
      h: "Realistischer Zeitplan",
      blocks: [
        {
          table: {
            head: ["Abschnitt", "Richtwert"],
            rows: [
              ["Beschluss, Notar, Landgericht, indische Vertretung, Übersetzung", "Etwa 2 bis 4 Wochen, je nach Gericht und Postweg"],
              ["Signaturen, Name, Eintragung", "Etwa 7 bis 15 Arbeitstage"],
              ["Bankkonto und Kapital", "Etwa 1 bis 3 Wochen"],
            ],
          },
        },
        "Beginnen Sie vor August und Weihnachten früher. In dieser Zeit arbeiten Notare und Gerichte langsamer. Die Schritte in Indien bereiten wir parallel vor.",
      ],
    },
  ],
  faqs: [
    { q: "Wie lange dauert die Gründung in Indien?", a: "Etwa 4 bis 6 Wochen ab dem Tag, an dem alle beglaubigten Unterlagen vorliegen. Die Vorbereitung in Deutschland kommt hinzu." },
    { q: "Was ist eine Private Limited Company?", a: "Eine indische Kapitalgesellschaft mit beschränkter Haftung. Sie ähnelt der GmbH, braucht aber mindestens zwei Gesellschafter, zwei Direktoren und jedes Jahr eine Abschlussprüfung." },
    { q: "Kann eine GmbH & Co. KG Gesellschafterin sein?", a: "Klären Sie das vorher mit Ihrem Steuerberater. Bei Personengesellschaften können die Vorteile aus dem Abkommen und § 8b KStG anders ausfallen." },
    { q: "Kann ich das Kapital von einer Schwesterfirma überweisen?", a: "Besser nicht. Die Bank kann die Zahlung zurückweisen, wenn sie nicht vom eingetragenen Gesellschafter kommt." },
    { q: "Was passiert, wenn der gewünschte Name abgelehnt wird?", a: "Dann reichen wir einen anderen Namen ein. Nennen Sie uns deshalb am Anfang zwei bis drei Vorschläge. Ähnliche Namen und Marken prüfen wir vorab." },
  ],
  sources: [MCA, RBI, HCCH],
  published: PUBLISHED,
  leadTitle: "Möchten Sie Ihre Gründung starten?",
  leadText: LEAD_TEXT,
}

export const deCost: LocalePageData = {
  locale: "de",
  path: "/de/cost-of-setting-up-a-subsidiary-in-india",
  title: "Was kostet eine Firmengründung in Indien? Preise 2026",
  description: "Gründung einer Tochtergesellschaft in Indien: 750 bis 1.000 USD inklusive Behördengebühren. Dazu laufende Kosten, Extras in Deutschland und Budgetvorlage.",
  eyebrow: "Kosten und Budget",
  h1: "Was kostet eine Firmengründung in Indien?",
  answer: "Mit AU Corporate kostet die Gründung **750 bis 1.000 USD**. Darin sind indische Behördengebühren und Stempelsteuer für ein Stammkapital bis 1 Million Rupien enthalten. Notar, Beglaubigung und Übersetzung in Deutschland kommen hinzu.",
  facts: {
    title: "Kosten im ersten Jahr",
    rows: [
      ["Gründung", "750 bis 1.000 USD, einmalig"],
      ["Buchhaltung", "Ab 240 USD im Monat"],
      ["Prüfung und Steuern", "Angebot nach Umfang"],
      ["Direktor oder Firmensitz", "Nur bei Bedarf, nach Angebot"],
      ["Stammkapital", "Bleibt Geld der Gesellschaft"],
    ],
  },
  sections: [
    {
      id: "enthalten",
      h: "Was ist im Festpreis enthalten?",
      blocks: [
        {
          table: {
            head: ["Leistung", "Enthalten?"],
            rows: [
              ["Beratung zu Rechtsform und Investitionsregeln", "Ja"],
              ["Digitale Signaturen und Direktorennummern", "Ja"],
              ["Namensprüfung und Eintragung mit PAN und TAN", "Ja"],
              ["Behördengebühren und Stempelsteuer", "Ja, bis 1 Million Rupien Stammkapital"],
              ["Hilfe beim Bankkonto", "Ja"],
              ["Ausgabe der Anteile und Meldung FC-GPR", "Ja"],
              ["Notar, Beglaubigung, Übersetzung und Kurier in Deutschland", "Nein"],
              ["Höheres Kapital oder teurere Bundesstaaten", "Nach Angebot"],
            ],
          },
        },
        "Den endgültigen Preis bestätigen wir schriftlich, bevor die Arbeit beginnt.",
      ],
    },
    {
      id: "deutschland",
      h: "Kosten in Deutschland",
      blocks: [
        "Für Indien fallen in Deutschland vier Posten an. Die Höhe hängt von der Zahl der Dokumente ab.",
        {
          ul: [
            "Notar für Unterschriften, Kopien und Vertretungsbescheinigung",
            "Beglaubigung durch das Landgericht",
            "Gebühr der indischen Auslandsvertretung je Dokument",
            "Beeidigte Übersetzung ins Englische und Kurier",
          ],
        },
        "Bündeln Sie alle Dokumente in einem Durchgang. Jede Nachreichung kostet dieselben Gebühren noch einmal. Welche Papiere nötig sind, steht unter [Unterlagen und Legalisation](/de/germany-to-india/documents-handelsregister-apostille).",
      ],
    },
    {
      id: "laufend",
      h: "Laufende Kosten nach der Gründung",
      blocks: [
        {
          table: {
            head: ["Bereich", "Was dazugehört", "Abrechnung"],
            rows: [
              ["Buchhaltung", "Monatliche Bücher und Berichte an die Mutter", "Ab 240 USD im Monat"],
              ["Steuern und GST", "Monatliche und jährliche Erklärungen", "Fester Betrag"],
              ["Lohnabrechnung", "Gehälter, Rentenkasse, Lohnsteuer", "Je Mitarbeiter"],
              ["Gesellschaftsrecht", "Sitzungen, Hauptversammlung, Register", "Fester Jahresbetrag"],
              ["Abschlussprüfung", "Pflicht für jede Gesellschaft", "Jährlich, durch eine unabhängige Kanzlei"],
              ["Verrechnungspreise", "Bericht zu Geschäften mit der Mutter", "Jährlich"],
            ],
          },
        },
      ],
    },
    {
      id: "stammkapital",
      h: "Wie viel Stammkapital ist sinnvoll?",
      blocks: [
        "Ein gesetzliches Minimum gibt es nicht. Planen Sie so viel, dass Gehälter, Miete und Beratung für 12 bis 18 Monate gedeckt sind. Jede weitere Kapitalrunde braucht wieder eine Bewertung, neue Anteile und eine Meldung an die RBI.",
        "Das Stammkapital ist keine Gebühr. Die Gesellschaft darf es für ihren Betrieb ausgeben.",
      ],
    },
    {
      id: "vergessen",
      h: "Kosten, die oft vergessen werden",
      blocks: [
        {
          ul: [
            "Mietkaution, oft mehrere Monatsmieten",
            "Bankgebühren und Wechselkurs zwischen Euro und Rupie",
            "Stempelsteuer auf Mietverträge und Verträge im Konzern",
            "Rückstellungen für Abfindung und Urlaub",
            "Säumnisgebühren: 100 Rupien pro Tag und Formular bei verspäteten Jahresmeldungen",
          ],
        },
      ],
    },
    {
      id: "vergleichen",
      h: "So vergleichen Sie Angebote",
      blocks: [
        {
          ol: [
            "Sind Behördengebühren und Stempelsteuer enthalten, und bis zu welchem Kapital?",
            "Gehören die Ausgabe der Anteile und die Meldung FC-GPR dazu?",
            "Wer stellt den in Indien ansässigen Direktor, und was kostet das?",
            "Was kosten Buchhaltung, Steuern und Prüfung im ersten Jahr?",
            "Was kostet es, wenn ein Name abgelehnt wird?",
          ],
        },
        "Ein niedriger Einstiegspreis hilft wenig, wenn die Meldungen nach der Gründung fehlen.",
      ],
    },
  ],
  faqs: [
    { q: "Was kostet eine indische Tochtergesellschaft?", a: "Mit AU Corporate 750 bis 1.000 USD, einschließlich indischer Behördengebühren und Stempelsteuer bis 1 Million Rupien Stammkapital. Kosten in Deutschland kommen hinzu." },
    { q: "Wie hoch ist das Mindestkapital?", a: "Es gibt kein gesetzliches Mindestkapital für eine Private Limited Company. Üblich ist genug Geld für 12 bis 18 Monate." },
    { q: "Was kostet die Buchhaltung in Indien?", a: "Bei uns ab 240 USD im Monat, also 2.880 USD im Jahr. Der genaue Preis hängt von der Zahl der Buchungen ab." },
    { q: "Ist eine Abschlussprüfung Pflicht?", a: "Ja. Jede indische Gesellschaft muss ihren Abschluss jedes Jahr prüfen lassen, auch wenn sie sehr klein ist." },
    { q: "Kann ich in Euro bezahlen?", a: "Unsere Preise sind in US-Dollar angegeben. Die Zahlungsart klären wir mit dem schriftlichen Angebot." },
  ],
  sources: [MCA, RBI],
  published: PUBLISHED,
  leadTitle: "Fordern Sie Ihr schriftliches Festpreisangebot an",
  leadText: LEAD_TEXT,
}

export const deDocs: LocalePageData = {
  locale: "de",
  path: "/de/germany-to-india/documents-handelsregister-apostille",
  title: "Apostille oder Legalisation? Deutsche Unterlagen für Indien",
  description: "Für Indien reicht eine deutsche Apostille nicht: Deutschland hat dem Beitritt Indiens widersprochen. So läuft die Legalisation, mit Checkliste für die GmbH.",
  eyebrow: "Unterlagen für die Gründung",
  h1: "Apostille oder Legalisation: deutsche Unterlagen für Indien",
  answer: "Für deutsche Dokumente gilt gegenüber Indien **nicht die Apostille, sondern die Legalisation**. Deutschland hat 2005 Einspruch gegen den Beitritt Indiens zum Apostille-Übereinkommen eingelegt. Der übliche Weg ist: Notar, Landgericht, dann die **indische Botschaft oder das Konsulat**.",
  facts: {
    title: "Kurzübersicht",
    rows: [
      ["Verfahren", "Legalisation statt Apostille"],
      ["Reihenfolge", "Notar, Landgericht, indische Auslandsvertretung"],
      ["Sprache", "Englische Übersetzung durch einen beeidigten Übersetzer"],
      ["Aktualität", "Registerauszug neu bestellen, Adressnachweise höchstens zwei Monate alt"],
      ["Häufigster Fehler", "Unterschiedliche Schreibweise von Namen"],
    ],
  },
  sections: [
    {
      id: "warum",
      h: "Warum reicht eine Apostille nicht?",
      blocks: [
        "Deutschland und Indien sind beide Mitglied des Haager Übereinkommens. Trotzdem gilt es zwischen den beiden Ländern nicht. Deutschland hat am 21. April 2005 Einspruch gegen den Beitritt Indiens eingelegt. Laut Statustabelle der Haager Konferenz ist das Übereinkommen deshalb zwischen beiden Staaten nicht in Kraft. Eine Rücknahme ist dort nicht verzeichnet (Stand der Tabelle: 30. Juni 2026).",
        { note: "**Vor dem Notartermin fragen:** Wir stimmen die Form jedes Dokuments mit der indischen Seite ab, bevor Sie Gebühren bezahlen. So vermeiden Sie, dass ein Papier doppelt beglaubigt werden muss." },
      ],
    },
    {
      id: "checkliste",
      h: "Checkliste für GmbH und AG",
      blocks: [
        {
          table: {
            head: ["Dokument", "Woher", "Hinweis"],
            rows: [
              ["Aktueller Handelsregisterauszug", "Registergericht oder Notar", "Kurz vor der Einreichung bestellen"],
              ["Gesellschaftsvertrag oder Satzung", "Ihr Unternehmen", "Beglaubigte Kopie"],
              ["Beschluss zur Gründung in Indien", "Gesellschafter oder Geschäftsführung", "Nennt Name, Kapital, Direktoren und Bevollmächtigte"],
              ["Vertretungsbescheinigung", "Notar, nach § 21 BNotO", "Zeigt, wer unterschreiben darf"],
              ["Vollmacht, falls nötig", "Ihr Unternehmen", "Unterschrift beim Notar"],
              ["Pass und Adressnachweis der Direktoren", "Jede Person", "Schreibweise genau wie im Pass"],
              ["Übersicht der Eigentümer", "Ihr Unternehmen", "Für die Bank und die Meldung wirtschaftlich Berechtigter"],
            ],
          },
        },
      ],
    },
    {
      id: "ablauf",
      h: "Die Legalisation Schritt für Schritt",
      blocks: [
        {
          ol: [
            "**Entwürfe prüfen lassen.** Schicken Sie uns alle Texte und Passkopien vorab.",
            "**Zum Notar.** Er beglaubigt Unterschriften und Kopien. Bitten Sie um eine englische Fassung, wenn er sie anbietet.",
            "**Zum Landgericht.** Das zuständige Landgericht bestätigt die Unterschrift des Notars. Für Registerauszüge fragen Sie das Registergericht nach dem richtigen Weg.",
            "**Zur indischen Auslandsvertretung.** Die Botschaft in Berlin oder das zuständige Generalkonsulat bestätigt das Dokument. Die Zuständigkeit richtet sich nach dem Bundesland.",
            "**Übersetzen.** Klären Sie vorher, ob die Übersetzung mit beglaubigt werden soll.",
            "**Nach Indien senden.** Scannen Sie alles, bevor Sie die Originale verschicken.",
          ],
        },
        "Gebühren, Formulare und Bearbeitungszeiten legen die Vertretungen selbst fest. Prüfen Sie die aktuelle Seite Ihrer Vertretung, bevor Sie Unterlagen schicken.",
      ],
    },
    {
      id: "direktoren",
      h: "Unterlagen der Direktoren",
      blocks: [
        {
          ul: [
            "Reisepass, beglaubigte Kopie",
            "Adressnachweis, etwa Kontoauszug oder Stromrechnung, nicht älter als zwei Monate",
            "Passfoto, E-Mail-Adresse und Telefonnummer",
            "Kurze Videoprüfung für die digitale Signatur",
          ],
        },
        "Eine Meldebescheinigung passt nicht immer zu den indischen Vorgaben. Halten Sie daher auch einen Kontoauszug bereit.",
      ],
    },
    {
      id: "eigentuemer",
      h: "Wer steht hinter der GmbH?",
      blocks: [
        "Indien fragt nach Personen, die direkt oder indirekt mindestens 10 Prozent halten oder die Gesellschaft kontrollieren. Bei Familienholdings, Stiftungen oder einer GmbH & Co. KG hilft ein Schaubild der Beteiligungen. Ein Auszug aus dem Transparenzregister stützt die Angaben.",
        "Kommt ein Eigentümer aus einem Land mit Landgrenze zu Indien, zum Beispiel China, kann eine staatliche Genehmigung nötig sein. Klären Sie das vor dem Beschluss.",
      ],
    },
    {
      id: "verzoegerung",
      h: "So vermeiden Sie Verzögerungen",
      blocks: [
        {
          ul: [
            "Namen und Adressen in allen Papieren gleich schreiben, auch Umlaute (zum Beispiel immer „ue“ statt „ü“).",
            "Den Registerauszug nicht zu früh bestellen.",
            "Bei Gesamtvertretung beide Personen unterschreiben lassen.",
            "Alle Dokumente zusammen beglaubigen lassen.",
          ],
        },
        "Den weiteren Weg beschreibt die Seite [Tochtergesellschaft in Indien gründen](/de/germany-to-india/incorporation-steps).",
      ],
    },
  ],
  faqs: [
    { q: "Gilt die deutsche Apostille in Indien?", a: "Das Apostille-Übereinkommen ist zwischen Deutschland und Indien nicht in Kraft, weil Deutschland dem Beitritt Indiens widersprochen hat. Der sichere Weg ist die Legalisation durch die indische Botschaft oder ein Generalkonsulat." },
    { q: "Welche indische Vertretung ist zuständig?", a: "Das hängt vom Bundesland ab. Es gibt die Botschaft in Berlin sowie Generalkonsulate in Frankfurt, Hamburg und München. Die Zuständigkeit steht auf deren Webseiten." },
    { q: "Muss alles ins Englische übersetzt werden?", a: "In der Regel ja. Indische Behörden arbeiten auf Englisch. Nutzen Sie einen beeidigten Übersetzer und legen Sie das Original bei." },
    { q: "Wie alt darf der Handelsregisterauszug sein?", a: "Er sollte so aktuell wie möglich sein. Bestellen Sie ihn erst, wenn der Beschluss und die Direktoren feststehen." },
    { q: "Gilt das auch für österreichische und Schweizer Firmen?", a: "Nein. Deutschland hat Einspruch eingelegt, Österreich und die Schweiz nicht. Für sie gilt gegenüber Indien die Apostille." },
  ],
  sources: [
    HCCH,
    EMBASSY,
    { label: "Bundesnotarordnung, § 21", href: "https://www.gesetze-im-internet.de/bnoto/__21.html" },
    MCA,
  ],
  published: PUBLISHED,
  leadTitle: "Lassen Sie Ihre Unterlagen vor dem Notartermin prüfen",
  leadText: LEAD_TEXT,
}

export const deCalendar: LocalePageData = {
  locale: "de",
  path: "/de/germany-to-india/compliance-calendar",
  title: "Indische Tochtergesellschaft: Fristen und Pflichten 2026",
  description: "Alle wichtigen Termine für die indische Tochter einer GmbH: Steuern, GST, Abschlussprüfung, RBI und Register, abgestimmt auf den 31. Dezember.",
  eyebrow: "Laufende Pflichten",
  h1: "Fristen und Pflichten einer indischen Tochtergesellschaft",
  answer: "Das indische Geschäftsjahr endet am **31. März**. Jeden Monat sind Steuerabzug und GST fällig. Dazu kommen die Meldung an die RBI bis **15. Juli**, die Hauptversammlung bis **30. September** und die Steuererklärung bis **31. Oktober oder 30. November**.",
  facts: {
    title: "Die wichtigsten Termine",
    rows: [
      ["7. jedes Monats", "Einbehaltene Steuer (TDS) abführen"],
      ["11. und 20. jedes Monats", "GST-Meldungen"],
      ["15. Juli", "Auslandsmeldung FLA an die RBI"],
      ["30. September", "Hauptversammlung"],
      ["31. Oktober / 30. November", "Steuererklärung"],
    ],
  },
  sections: [
    {
      id: "monatlich",
      h: "Monatliche Termine",
      blocks: [
        {
          table: {
            head: ["Tag", "Pflicht"],
            rows: [
              ["7.", "Steuerabzug (TDS) zahlen, auch auf Zahlungen an die deutsche Mutter"],
              ["11.", "GSTR-1: ausgehende Rechnungen melden"],
              ["15.", "Beiträge zu Rentenkasse und Krankenversicherung (PF und ESI)"],
              ["20.", "GSTR-3B: Umsatzsteuer melden und zahlen"],
            ],
          },
        },
        "Kleinere Firmen können GST unter Umständen vierteljährlich melden. Leistungen der deutschen Mutter unterliegen meist der umgekehrten Steuerschuld. Dieser Punkt wird oft vergessen.",
      ],
    },
    {
      id: "jaehrlich",
      h: "Jährliche Termine",
      blocks: [
        {
          table: {
            head: ["Frist", "Pflicht"],
            rows: [
              ["31. März", "Ende des Geschäftsjahres"],
              ["30. Juni", "Meldung DPT-3 zu Einlagen und Darlehen"],
              ["15. Juli", "FLA-Meldung an die RBI"],
              ["30. September", "Hauptversammlung (AGM)"],
              ["30 Tage nach der AGM", "Jahresabschluss einreichen (AOC-4)"],
              ["60 Tage nach der AGM", "Jahresmeldung einreichen (MGT-7)"],
              ["31. Oktober", "Steuererklärung ohne Verrechnungspreisbericht"],
              ["30. November", "Steuererklärung mit Verrechnungspreisbericht (Form 48)"],
              ["31. Dezember", "GST-Jahresmeldung"],
            ],
          },
        },
        "Vorauszahlungen auf die Körperschaftsteuer sind am 15. Juni, 15. September, 15. Dezember und 15. März fällig.",
      ],
    },
    {
      id: "konzern",
      h: "Abstimmung mit dem deutschen Jahresabschluss",
      blocks: [
        "Die meisten deutschen Gruppen schließen zum 31. Dezember ab. Zu diesem Zeitpunkt sind in Indien erst neun Monate des Geschäftsjahres vorbei. Für den Konzernabschluss braucht Deutschland deshalb eigene Zahlen aus der indischen Buchhaltung.",
        {
          table: {
            head: ["Quartal", "In Deutschland", "In Indien"],
            rows: [
              ["Januar bis März", "Jahresabschluss zum 31. Dezember", "Zahlen für den Konzern, letztes Quartal"],
              ["April bis Juni", "Prüfung und Feststellung", "Bücher schließen, Prüfung beginnt"],
              ["Juli bis September", "Halbjahreszahlen", "FLA-Meldung und Hauptversammlung"],
              ["Oktober bis Dezember", "Planung für das nächste Jahr", "Steuererklärung und Registermeldungen"],
            ],
          },
        },
      ],
    },
    {
      id: "ereignisse",
      h: "Meldungen bei besonderen Ereignissen",
      blocks: [
        {
          ul: [
            "**Neue Anteile:** FC-GPR innerhalb von 30 Tagen nach der Ausgabe",
            "**Neue Kontaktdaten eines Direktors:** Meldung innerhalb von 30 Tagen",
            "**Identitätsprüfung der Direktoren (DIR-3 KYC):** einmal in drei Geschäftsjahren, bis 30. Juni",
            "**Zahlungen ins Ausland:** Formulare 145 und 146 vor der Überweisung, soweit erforderlich",
          ],
        },
        "Zur Steuer auf Zahlungen an die Mutter lesen Sie [Quellensteuer in Indien](/feeds/de/blog/quellensteuer-indien).",
      ],
    },
    {
      id: "verspaetung",
      h: "Was kostet eine verspätete Meldung?",
      blocks: [
        "Für AOC-4 und MGT-7 fallen je 100 Rupien pro Tag an, ohne Obergrenze. Ein Formular mit 60 Tagen Verspätung kostet also 6.000 Rupien zusätzlich. Bei Steuern und GST kommen Zinsen dazu. Wiederholte Verstöße führen zu Rückfragen von Behörden, Bank und Prüfern.",
      ],
    },
    {
      id: "organisation",
      h: "So behalten Sie den Überblick",
      blocks: [
        {
          ol: [
            "Benennen Sie eine verantwortliche Person in Indien und eine in Deutschland.",
            "Lassen Sie sich jeden Monat schriftlich bestätigen, was gemeldet und bezahlt wurde.",
            "Tragen Sie die indischen Jahrestermine in den Konzernkalender ein.",
            "Unterschreiben Sie Verträge zwischen Mutter und Tochter vor der ersten Rechnung.",
          ],
        },
        "AU Corporate übernimmt Buchhaltung, Steuern, Lohnabrechnung und Meldungen. Die Zahlen liefern wir passend zu Ihrem Konzernkalender. Was das kostet, steht unter [Kosten](/de/cost-of-setting-up-a-subsidiary-in-india).",
      ],
    },
  ],
  faqs: [
    { q: "Kann die indische Tochter zum 31. Dezember abschließen?", a: "In der Regel nicht. Das Geschäftsjahr läuft vom 1. April bis 31. März. Für den Konzern erstellt man zusätzlich Zahlen zum 31. Dezember." },
    { q: "Muss auch eine Gesellschaft ohne Umsatz melden?", a: "Ja. Abschlussprüfung, Registermeldungen und Steuererklärung sind auch ohne Umsatz Pflicht." },
    { q: "Was ist die FLA-Meldung?", a: "Eine jährliche Meldung an die indische Zentralbank über ausländische Beteiligungen und Verbindlichkeiten. Sie ist bis 15. Juli fällig." },
    { q: "Wann ist eine GST-Registrierung nötig?", a: "Ab bestimmten Umsatzgrenzen und in Sonderfällen auch früher, zum Beispiel bei umgekehrter Steuerschuld." },
    { q: "Wer prüft den Abschluss?", a: "Eine unabhängige indische Kanzlei von Chartered Accountants. Der erste Prüfer wird innerhalb von 30 Tagen nach der Gründung bestellt." },
  ],
  sources: [MCA, RBI, TAX, { label: "GST-Portal (Indien)", href: "https://www.gst.gov.in/" }],
  published: PUBLISHED,
  leadTitle: "Sollen wir Ihre indischen Fristen übernehmen?",
  leadText: LEAD_TEXT,
}
