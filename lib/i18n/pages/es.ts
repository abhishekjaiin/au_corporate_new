import type { LocalePageData } from "@/lib/i18n/page-types"

const PUBLISHED = "2026-12-23"
const LEAD_TEXT = "Puede escribirnos en español o en inglés. Respondemos en inglés en un plazo de 24 horas. La primera consulta es gratuita."

const MCA = { label: "Ministry of Corporate Affairs (India)", href: "https://www.mca.gov.in/" }
const RBI = { label: "Reserve Bank of India", href: "https://www.rbi.org.in/" }
const TAX = { label: "Income Tax Department (India)", href: "https://www.incometax.gov.in/" }
const HCCH = { label: "Conferencia de La Haya: adhesión de la India al Convenio de la Apostilla y retirada de la objeción de España", href: "https://www.hcch.net/es/instruments/conventions/status-table/notifications/?csid=929&disp=type" }
const BOE_TREATY = { label: "BOE: Convenio entre España y la India para evitar la doble imposición", href: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-3165" }
const HACIENDA_MFN = { label: "Ministerio de Hacienda: cláusula de nación más favorecida con la India (PDF)", href: "https://www.hacienda.gob.es/SGT/NormativaDoctrina/Tributaria/CDI/India-CNMF.pdf" }
const BOE_INVESTMENT = { label: "BOE: Orden ECM/57/2024 sobre declaraciones de inversiones exteriores", href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2024-1774" }

export const esHub: LocalePageData = {
  locale: "es",
  path: "/es/spain-to-india",
  title: "Invertir en India: guía para empresas españolas 2026",
  description: "Cómo entrar en la India desde España: forma jurídica, constitución, costes, documentos, impuestos y personal. Con plazos claros y primera consulta gratuita.",
  eyebrow: "De España a la India",
  h1: "Invertir en la India: guía para empresas españolas",
  answer: "Una S.L. o S.A. española puede tener el **100 %** de una sociedad india en la mayoría de los sectores, sin autorización previa. Cuente con **dos o tres meses** desde la decisión del consejo hasta poder facturar. Nuestra tarifa de constitución es de **750 a 1.000 USD**.",
  facts: {
    title: "Lo esencial",
    rows: [
      ["Forma habitual", "Private Limited Company, parecida a una S.L."],
      ["Socios y administradores", "Dos de cada como mínimo. Un administrador debe residir en la India"],
      ["Capital mínimo", "La ley no fija ninguno"],
      ["Dividendos hacia España", "15 % de impuesto en la India, según el convenio"],
      ["Ejercicio fiscal", "Del 1 de abril al 31 de marzo"],
    ],
  },
  sections: [
    {
      id: "forma-juridica",
      h: "¿Qué forma jurídica le conviene?",
      blocks: [
        "Si va a vender, fabricar o contratar personal, casi siempre necesitará una sociedad propia. Las demás opciones sirven para casos concretos.",
        {
          table: {
            head: ["Su plan", "Opción habitual", "Qué debe tener en cuenta"],
            rows: [
              ["Vender o prestar servicios en la India", "Filial propia", "Registro de GST y precios de transferencia"],
              ["Fabricar para un cliente industrial", "Filial de producción", "Licencias del estado y estructura arancelaria"],
              ["Proyecto eólico, solar o de infraestructura", "Sociedad para cada proyecto", "Una obra de más de seis meses puede crear un establecimiento permanente"],
              ["Entrar con un socio local", "Joint venture", "Pactar votos, salida y uso de la marca"],
              ["Estudiar el mercado", "Oficina de enlace (Liaison Office)", "No puede tener ingresos. Exige 50.000 USD de patrimonio neto y tres años de beneficios"],
            ],
          },
        },
        "Las marcas de moda y consumo deben revisar antes las reglas del comercio minorista. Incluyen compras locales a partir de cierto nivel de inversión.",
      ],
    },
    {
      id: "pasos",
      h: "El proceso en cinco pasos",
      blocks: [
        {
          ol: [
            "**Defina el plan:** actividad, estado, capital y administradores.",
            "**Apruebe la inversión en España:** acuerdo del consejo o del administrador, según sus estatutos.",
            "**Prepare los documentos:** notario, apostilla y traducción jurada al inglés.",
            "**Constituya la sociedad:** la solicitud se presenta por internet ante el ministerio indio.",
            "**Envíe el capital:** la sociedad emite las acciones y lo comunica al banco central indio (RBI).",
          ],
        },
        "Vea quién hace cada cosa en [constituir una filial en la India](/es/spain-to-india/incorporation-steps). Los papeles se explican en [documentos y apostilla](/es/spain-to-india/documents-apostille-and-sworn-translation).",
      ],
    },
    {
      id: "impuestos",
      h: "Impuestos entre España y la India",
      blocks: [
        {
          table: {
            head: ["Pago desde la India", "Máximo en la India", "Tratamiento habitual en España"],
            rows: [
              ["Dividendos", "15 %", "Exentos en un 95 % si se cumplen los requisitos de participación"],
              ["Intereses", "15 %", "Tributan, con deducción del impuesto indio dentro del límite legal"],
              ["Cánones y servicios técnicos", "10 %", "Tributan, con deducción del impuesto indio dentro del límite legal"],
            ],
          },
        },
        "Una sociedad india paga cerca del 25,17 % de impuesto sobre beneficios en el régimen simplificado. Los requisitos y los ejemplos están en [convenio de doble imposición](/es/spain-to-india/india-spain-dtaa).",
      ],
    },
    {
      id: "espana",
      h: "Qué debe declarar en España",
      blocks: [
        "Invertir en la India no suele requerir permiso en España, pero sí declararlo al Registro de Inversiones Exteriores.",
        {
          table: {
            head: ["Declaración", "Cuándo", "Plazo"],
            rows: [
              ["D-5A", "Al adquirir el 10 % o más de la sociedad", "Un mes"],
              ["D-8", "Cada año, si se superan los límites legales", "Siete meses tras el cierre de la filial: 31 de octubre"],
              ["D-5B", "Al vender o reducir la participación", "Un mes"],
            ],
          },
        },
        "Los límites pueden cambiar. Confírmelos con su asesor en España antes de presentar cada modelo.",
      ],
    },
    {
      id: "personal",
      h: "Contratar en la India o desplazar personal",
      blocks: [
        {
          ul: [
            "**Personal local:** necesita un contrato indio. Hay que cotizar al fondo de previsión (Provident Fund) y prever la indemnización por antigüedad (gratuity).",
            "**Personal desplazado:** necesita visado de trabajo y registro ante la oficina de extranjería (FRRO).",
            "**Seguridad social:** no hay un convenio en vigor entre España y la India. Puede haber que cotizar en los dos países.",
            "**Riesgo fiscal:** si un empleado cierra contratos en la India para la matriz, esta puede tener que tributar allí.",
          ],
        },
      ],
    },
    {
      id: "acuerdo-comercial",
      h: "Acuerdo comercial UE–India: ¿conviene esperar?",
      blocks: [
        "No. El acuerdo se firmó el 16 de diciembre de 2026, pero todavía no está en vigor. Falta la aprobación del Parlamento Europeo y la ratificación de la India. Se espera para 2027.",
        "Puede bajar aranceles, pero no cambia la forma de constituir, financiar o gravar una filial.",
      ],
    },
    {
      id: "errores",
      h: "Errores frecuentes de las empresas españolas",
      blocks: [
        {
          ul: [
            "Escribir los dos apellidos de forma distinta en el pasaporte, el registro y el banco.",
            "Firmar un poder demasiado general. El banco indio suele pedir que mencione cada acto.",
            "Enviar el capital desde otra empresa del grupo que no es socia.",
            "Emitir las acciones más de 60 días después de recibir el dinero.",
            "Pagar un dividendo sin tener el certificado de residencia fiscal española.",
            "Olvidar la declaración D-5A en España.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "¿Puede una S.L. ser la única dueña de una sociedad india?", a: "En la práctica, sí. La ley india exige dos socios, por lo que otra empresa del grupo o una persona de confianza suele tener una sola acción." },
    { q: "¿Necesito autorización del gobierno indio?", a: "En la mayoría de los sectores, no. Algunos, como defensa, seguros o comercio minorista, tienen límites o condiciones. También se revisa si el dueño final procede de un país con frontera terrestre con la India." },
    { q: "¿Tengo que viajar a la India?", a: "No para constituir la sociedad, porque el trámite es por internet. El banco puede pedir una reunión o una comprobación por vídeo." },
    { q: "¿Quién puede ser el administrador residente?", a: "Una persona apta que pase al menos 182 días del ejercicio en la India. Puede ser un empleado, un directivo desplazado o un administrador profesional." },
    { q: "¿Esta guía sirve para empresas de México o de otros países de América Latina?", a: "Los pasos en la India son parecidos. Cambian el convenio fiscal, los documentos y las declaraciones en su país. Escríbanos y revisamos su caso." },
    { q: "¿AU Corporate atiende en español?", a: "Puede escribirnos en español. Las respuestas y las reuniones son en inglés." },
  ],
  sources: [MCA, RBI, BOE_TREATY, BOE_INVESTMENT],
  published: PUBLISHED,
  leadTitle: "¿Está pensando en entrar en la India?",
  leadText: LEAD_TEXT,
}

export const esSetup: LocalePageData = {
  locale: "es",
  path: "/es/spain-to-india/incorporation-steps",
  title: "Constituir una filial en India: pasos y plazos desde España",
  description: "Cómo una S.L. o S.A. española constituye su filial en la India: ocho pasos, responsables, plazos para emitir acciones y trámites tras el registro.",
  eyebrow: "Constitución paso a paso",
  h1: "Constituir una filial en la India desde España",
  answer: "La constitución tiene **ocho pasos** y se hace por internet. Reserve de **dos a cuatro semanas** para los documentos en España y de **dos a tres semanas** para el registro en la India. La cuenta bancaria puede tardar hasta un mes más.",
  facts: {
    title: "Requisitos",
    rows: [
      ["Socios", "Dos como mínimo. Pueden ser empresas o personas"],
      ["Administradores", "Dos como mínimo. Uno debe pasar 182 días al año en la India"],
      ["Domicilio", "Una dirección en la India para recibir notificaciones"],
      ["Capital", "Sin mínimo legal. Lo habitual es cubrir de 12 a 18 meses de gastos"],
      ["Viaje", "No hace falta para el registro"],
    ],
  },
  sections: [
    {
      id: "pasos",
      h: "Los ocho pasos y quién los hace",
      blocks: [
        {
          table: {
            head: ["Paso", "Qué se hace", "Quién"],
            rows: [
              ["1. Revisar el plan", "Sector, participación, capital y estado indio", "Ambas partes"],
              ["2. Aprobar la inversión", "Acuerdo con nombre, capital, administradores y firmante", "Su empresa"],
              ["3. Preparar documentos", "Notario, apostilla y traducción jurada", "Su empresa"],
              ["4. Firma digital", "Firma electrónica india para cada firmante", "AU Corporate"],
              ["5. Nombre y registro", "Solicitud SPICe+ ante el ministerio", "AU Corporate"],
              ["6. Cuenta bancaria", "El banco comprueba los dueños y el origen de los fondos", "Banco, con nuestra ayuda"],
              ["7. Enviar el capital", "Transferencia desde la cuenta del socio", "Su empresa"],
              ["8. Acciones y aviso al RBI", "Emisión de acciones y formulario FC-GPR", "AU Corporate"],
            ],
          },
        },
      ],
    },
    {
      id: "espana",
      h: "En España: pasos 1 a 3",
      blocks: [
        "Los documentos marcan el ritmo de todo el proyecto. Envíenos los borradores antes de ir al notario. Corregir un borrador es rápido. Corregir un documento apostillado obliga a empezar de nuevo.",
        {
          ul: [
            "El **acuerdo** debe nombrar la nueva sociedad, el capital, los administradores y la persona que firma.",
            "El **poder** debe citar los actos concretos, como firmar SPICe+ o abrir la cuenta.",
            "Los **nombres** deben coincidir, letra por letra, con el pasaporte.",
          ],
        },
        "La lista completa está en [documentos y apostilla](/es/spain-to-india/documents-apostille-and-sworn-translation).",
      ],
    },
    {
      id: "india",
      h: "En la India: pasos 4 a 6",
      blocks: [
        "SPICe+ reúne en una sola solicitud el nombre, los estatutos, los números de administrador (DIN) y los números fiscales PAN y TAN. Un formulario adjunto, AGILE-PRO-S, añade los registros de personal y la cuenta bancaria.",
        "**El objeto social importa.** Debe describir lo que hará de verdad. Si es muy limitado, tendrá que cambiarlo antes de iniciar otra actividad. Si es muy amplio, el registro puede pedir aclaraciones.",
        "El banco pide la cadena de propiedad hasta las personas físicas. Prepare un esquema actualizado del grupo.",
      ],
    },
    {
      id: "capital",
      h: "Capital y acciones: pasos 7 y 8",
      blocks: [
        {
          table: {
            head: ["Trámite", "Plazo", "Si se retrasa"],
            rows: [
              ["Emitir las acciones", "60 días desde la llegada del dinero", "Puede haber que devolver los fondos"],
              ["Presentar FC-GPR al RBI", "30 días desde la emisión", "Recargo o regularización ante el banco central"],
              ["Declarar la inversión en España (D-5A)", "Un mes desde la operación", "Posible sanción en España"],
            ],
          },
        },
        { note: "**Primero la cuenta, después la transferencia.** No envíe dinero hasta que la cuenta india esté activa. El ordenante debe ser la misma empresa que figura como socia." },
      ],
    },
    {
      id: "despues",
      h: "Los primeros 180 días",
      blocks: [
        {
          ul: [
            "**30 días:** primera reunión del consejo y nombramiento del primer auditor.",
            "**2 meses:** entrega de los títulos de las acciones a los primeros socios.",
            "**180 días:** declaración de inicio de actividad (INC-20A). Antes de presentarla, la sociedad no puede empezar a operar ni pedir préstamos.",
            "**Antes de vender o contratar:** registros de GST y de personal, si corresponden.",
          ],
        },
      ],
    },
    {
      id: "calendario",
      h: "Calendario realista",
      blocks: [
        {
          table: {
            head: ["Fase", "Duración orientativa"],
            rows: [
              ["Documentos en España", "2 a 4 semanas"],
              ["Registro en la India, con el expediente completo", "2 a 3 semanas"],
              ["Cuenta bancaria", "Hasta un mes"],
              ["Capital, acciones y FC-GPR", "Según la fecha de la transferencia"],
            ],
          },
        },
        "Agosto, Navidad y Semana Santa retrasan notarías y traducciones. Si quiere empezar en enero, prepare los documentos en otoño.",
      ],
    },
  ],
  faqs: [
    { q: "¿Cuánto se tarda en constituir una empresa en la India?", a: "El registro tarda de dos a tres semanas con el expediente completo. Desde la decisión en España hasta poder facturar, cuente con dos o tres meses." },
    { q: "¿Puede llevar la filial el nombre de la empresa española?", a: "Sí, si no se parece demasiado a una sociedad o marca ya registrada en la India. Prepare dos o tres opciones." },
    { q: "¿Qué ocurre si rechazan el nombre?", a: "Se presenta otra propuesta. Por eso buscamos antes sociedades y marcas parecidas." },
    { q: "¿Puede la filial contratar antes de tener el INC-20A?", a: "No debería iniciar su actividad antes de esa declaración. Planifique las primeras contrataciones para después." },
    { q: "¿Qué hago si aún no tengo un administrador residente?", a: "Podemos ayudarle a buscar un administrador profesional. Necesita un encargo por escrito y acceso a la información de la sociedad." },
  ],
  sources: [MCA, RBI, BOE_INVESTMENT],
  published: PUBLISHED,
  leadTitle: "Le preparamos el calendario de su filial",
  leadText: LEAD_TEXT,
}

export const esCost: LocalePageData = {
  locale: "es",
  path: "/es/spain-to-india/cost-of-setting-up-a-subsidiary-in-india-from-spain",
  title: "Cuánto cuesta crear una empresa en India desde España",
  description: "Crear una filial en la India cuesta de 750 a 1.000 USD con AU Corporate, tasas incluidas. Vea los gastos en España, los costes anuales y el capital necesario.",
  eyebrow: "Costes y presupuesto",
  h1: "¿Cuánto cuesta crear una empresa en la India?",
  answer: "Con AU Corporate, la constitución cuesta de **750 a 1.000 USD**. Incluye nuestros honorarios, las tasas indias y el impuesto de timbre para un capital de hasta 1 millón de rupias (unos 9.400 €). El notario, la apostilla y la traducción en España se pagan aparte.",
  facts: {
    title: "Primer año, a grandes rasgos",
    rows: [
      ["Constitución", "750 a 1.000 USD, una sola vez"],
      ["Contabilidad", "Desde 240 USD al mes"],
      ["Auditoría e impuestos", "Presupuesto según el volumen"],
      ["Administrador o domicilio", "Solo si los necesita, con presupuesto"],
      ["Capital social", "No es un gasto: sigue siendo de la sociedad"],
    ],
  },
  sections: [
    {
      id: "tres-presupuestos",
      h: "Separe tres presupuestos",
      blocks: [
        "Presente al consejo tres cifras, no una. Así evita aprobar un capital demasiado bajo.",
        {
          ol: [
            "**Puesta en marcha:** se paga una vez y termina con la sociedad registrada y la cuenta abierta.",
            "**Funcionamiento:** se paga cada año, aunque no haya ventas.",
            "**Capital:** es el dinero que invierte. La filial lo usa para pagar sueldos, alquiler y proveedores.",
          ],
        },
      ],
    },
    {
      id: "incluido",
      h: "Qué incluye la tarifa de constitución",
      blocks: [
        {
          table: {
            head: ["Servicio", "¿Incluido?"],
            rows: [
              ["Revisión del sector y de la forma jurídica", "Sí"],
              ["Firmas digitales y números de administrador", "Sí"],
              ["Nombre, registro, PAN y TAN", "Sí"],
              ["Tasas indias e impuesto de timbre", "Sí, hasta 1 millón de rupias de capital"],
              ["Ayuda con la cuenta bancaria", "Sí"],
              ["Emisión de acciones y FC-GPR", "Sí"],
              ["Notario, apostilla, traducción y mensajería en España", "No"],
              ["Capital más alto o estados con timbre más caro", "Con presupuesto"],
            ],
          },
        },
        "Confirmamos el precio por escrito antes de empezar.",
      ],
    },
    {
      id: "espana",
      h: "Gastos en España",
      blocks: [
        {
          ul: [
            "Certificación del Registro Mercantil.",
            "Notario, por cada escritura, poder o firma.",
            "Apostilla, por documento.",
            "Traducción jurada al inglés, normalmente por página o por palabra.",
            "Asesor español para la declaración D-5A.",
          ],
        },
        "Prepare todo a la vez. Repetir un solo documento supone pagar de nuevo notario, apostilla y traducción. La lista está en [documentos y apostilla](/es/spain-to-india/documents-apostille-and-sworn-translation).",
      ],
    },
    {
      id: "anual",
      h: "Costes de cada año",
      blocks: [
        {
          table: {
            head: ["Área", "Qué incluye", "Cómo se calcula"],
            rows: [
              ["Contabilidad", "Libros mensuales e informes para la matriz", "Desde 240 USD al mes"],
              ["Impuestos y GST", "Retenciones, GST y declaración anual", "Cuota fija"],
              ["Nóminas", "Sueldos, fondo de previsión y retenciones", "Por empleado"],
              ["Obligaciones societarias", "Consejos, junta y registro", "Cuota anual"],
              ["Auditoría", "Obligatoria para todas las sociedades", "Precio de un auditor independiente"],
              ["Precios de transferencia", "Informe sobre operaciones con la matriz", "Cuota anual"],
            ],
          },
        },
        "Las fechas de cada obligación están en el [calendario de plazos](/es/spain-to-india/compliance-calendar).",
      ],
    },
    {
      id: "capital",
      h: "Cómo calcular el capital",
      blocks: [
        "Sume sueldos, alquiler, fianzas, existencias y servicios de 12 a 18 meses. Añada un margen para retrasos. Ampliar el capital después es posible, pero exige una valoración, nuevas acciones y otro aviso al RBI.",
        "El límite de 1 millón de rupias solo sirve para calcular nuestra tarifa. No es una recomendación: una oficina con personal suele necesitar bastante más.",
      ],
    },
    {
      id: "ocultos",
      h: "Gastos que se suelen olvidar",
      blocks: [
        {
          ul: [
            "Diferencia de cambio entre euros y rupias, y comisiones del banco.",
            "Alquiler y sueldos mientras la cuenta aún no está abierta.",
            "Impuesto de timbre sobre poderes y contratos firmados en España.",
            "GST que paga la filial por los servicios que le factura la matriz.",
            "Recargos por retraso: 100 rupias al día por cada formulario anual.",
          ],
        },
      ],
    },
    {
      id: "comparar",
      h: "Preguntas antes de aceptar un presupuesto",
      blocks: [
        {
          ol: [
            "¿Incluye tasas y timbre? ¿Hasta qué capital?",
            "¿Incluye la emisión de acciones y el FC-GPR?",
            "¿Quién aporta el administrador residente y cuánto cuesta?",
            "¿Cuál es el total del primer año, con contabilidad, impuestos y auditoría?",
            "¿Cuánto cuesta presentar otro nombre si rechazan el primero?",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "¿Cuál es el precio total de abrir una filial en la India?", a: "Nuestra constitución cuesta de 750 a 1.000 USD. Añada los trámites en España y, desde el primer mes, la contabilidad a partir de 240 USD." },
    { q: "¿Hay un capital mínimo?", a: "No para una Private Limited Company. Decida la cifra según sus gastos de 12 a 18 meses." },
    { q: "¿Hay que auditar una filial sin ventas?", a: "Sí. Toda sociedad india debe auditar sus cuentas cada año, tenga o no ingresos." },
    { q: "¿Es más barato abrir una sucursal?", a: "No siempre. La sucursal necesita autorización, tiene actividades limitadas y paga un tipo de impuesto más alto que una sociedad india." },
    { q: "¿Es gratis el presupuesto?", a: "Sí. Indíquenos la actividad, el estado y el capital previsto, y le enviamos una cifra por escrito." },
  ],
  sources: [MCA, RBI],
  published: PUBLISHED,
  leadTitle: "Pida su presupuesto cerrado",
  leadText: LEAD_TEXT,
}

export const esDocs: LocalePageData = {
  locale: "es",
  path: "/es/spain-to-india/documents-apostille-and-sworn-translation",
  title: "Documentos y apostilla para abrir una empresa en India",
  description: "Qué documentos españoles pide la India para crear una filial y cómo se preparan: Registro Mercantil, notario, apostilla y traducción jurada al inglés.",
  eyebrow: "Documentos",
  h1: "Documentos y apostilla para su filial en la India",
  answer: "La **apostilla española es válida en la India**: el convenio se aplica entre los dos países desde el 12 de febrero de 2008. No hace falta pasar por la embajada. El orden es **notario, apostilla y traducción jurada al inglés**. Reserve de dos a cuatro semanas.",
  facts: {
    title: "En resumen",
    rows: [
      ["¿Apostilla o embajada?", "Apostilla"],
      ["Documentos privados", "Primero notario, después apostilla"],
      ["Idioma", "Traducción jurada al inglés"],
      ["Antigüedad de los certificados", "Normalmente, de tres a seis meses como máximo"],
      ["Tiempo total", "De dos a cuatro semanas"],
    ],
  },
  sections: [
    {
      id: "lista",
      h: "Lista de documentos",
      blocks: [
        {
          table: {
            head: ["Documento", "De dónde sale", "Cómo se prepara"],
            rows: [
              ["Certificación del Registro Mercantil", "Registro Mercantil", "Apostilla y traducción"],
              ["Escritura de constitución y estatutos", "Notaría o registro", "Copia notarial, apostilla y traducción"],
              ["Acuerdo para invertir en la India", "Su empresa", "Firma ante notario, apostilla y traducción"],
              ["Poder para el firmante", "Notaría", "Apostilla, traducción y timbre al llegar a la India"],
              ["Pasaporte y prueba de domicilio", "Cada administrador", "Copia notarial y apostilla"],
              ["Esquema de titulares reales", "Su empresa", "Declaración firmada. El banco puede pedir notario"],
              ["Certificado de residencia fiscal", "Agencia Tributaria", "Para aplicar el convenio, no para el registro"],
            ],
          },
        },
        "No todas las empresas necesitan todos los papeles. Le enviamos su lista antes de que pida nada.",
      ],
    },
    {
      id: "orden",
      h: "El orden correcto",
      blocks: [
        {
          ol: [
            "**Revise los borradores** con nosotros. Compruebe nombres, cargos y direcciones.",
            "**Firme ante notario** el acuerdo y el poder.",
            "**Pida la apostilla.** Los documentos notariales van al colegio notarial. Para la certificación del Registro Mercantil, pregunte antes al registro si hay que legalizar la firma y qué autoridad pone la apostilla.",
            "**Encargue la traducción jurada** cuando el documento ya tenga la apostilla, para que también quede traducida.",
            "**Envíe una copia escaneada** y espere nuestra confirmación antes de mandar los originales.",
          ],
        },
      ],
    },
    {
      id: "nombres",
      h: "Dos apellidos, un solo nombre",
      blocks: [
        "Es el problema más habitual con los documentos españoles. Los formularios indios piden nombre y apellido, y cada documento puede mostrarlo de una forma.",
        {
          table: {
            head: ["Documento", "Ejemplo de problema"],
            rows: [
              ["Pasaporte", "María del Carmen García López"],
              ["Acuerdo del consejo", "M.ª Carmen García"],
              ["Banco", "Carmen García López"],
            ],
          },
        },
        "Use siempre la forma del pasaporte, con los dos apellidos y las partículas «de» o «del». Haga lo mismo en el poder, el acuerdo y la traducción.",
      ],
    },
    {
      id: "poder",
      h: "Qué debe decir el poder",
      blocks: [
        {
          ul: [
            "Quién lo da y con qué cargo.",
            "Quién lo recibe, con su número de pasaporte.",
            "Qué puede hacer: suscribir acciones, firmar SPICe+, abrir la cuenta.",
            "En qué país se usa y hasta cuándo vale.",
          ],
        },
        "Un poder general para «cualquier gestión» puede no servir. Los bancos indios suelen pedir que cada acto aparezca por separado.",
      ],
    },
    {
      id: "administradores",
      h: "Documentos de los administradores",
      blocks: [
        {
          ul: [
            "Pasaporte en vigor.",
            "Prueba de domicilio reciente, como un extracto bancario.",
            "Fotografía, correo electrónico y teléfono móvil propios.",
            "Una comprobación breve por vídeo para la firma digital.",
          ],
        },
        "El administrador que ya reside en la India usa sus documentos indios.",
      ],
    },
    {
      id: "retrasos",
      h: "Por qué se devuelven los documentos",
      blocks: [
        {
          ul: [
            "La traducción se hizo antes de la apostilla y no la recoge.",
            "La certificación del registro es demasiado antigua.",
            "La dirección no coincide entre el registro y el acuerdo.",
            "Firma una persona que no tiene poder para hacerlo sola.",
            "Al poder le falta el timbre indio.",
          ],
        },
        "Con los documentos listos, siga con [constituir una filial en la India](/es/spain-to-india/incorporation-steps).",
      ],
    },
  ],
  faqs: [
    { q: "¿Es válida la apostilla española en la India?", a: "Sí. España retiró su objeción a la adhesión de la India el 12 de febrero de 2008, y el convenio se aplica desde ese día." },
    { q: "¿Tengo que ir a la Embajada de la India en Madrid?", a: "No para estos documentos. Si un organismo indio rechaza la apostilla, pídale que lo explique por escrito." },
    { q: "¿Quién puede traducir los documentos?", a: "Un traductor jurado de inglés nombrado por el Ministerio de Asuntos Exteriores de España." },
    { q: "¿Sirve un documento con firma electrónica?", a: "Depende del documento y del banco. Pregúntenos antes, porque algunos organismos piden el original en papel." },
    { q: "¿Y si uno de los socios está en otro país?", a: "Cada documento sigue las reglas del país donde se firma. Por ejemplo, un socio alemán necesita legalización, porque la apostilla no se aplica entre Alemania y la India." },
  ],
  sources: [HCCH, { label: "Ministerio de Justicia: legalización única o apostilla de La Haya", href: "https://www.mjusticia.gob.es/es/ciudadanos/tramites/legalizacion-unica-apostilla" }, MCA],
  published: PUBLISHED,
  leadTitle: "Revisamos sus borradores antes del notario",
  leadText: LEAD_TEXT,
}

export const esTreaty: LocalePageData = {
  locale: "es",
  path: "/es/spain-to-india/india-spain-dtaa",
  title: "Convenio de doble imposición España–India: tipos y requisitos",
  description: "Convenio España-India explicado: 15 % en dividendos e intereses, 10 % en cánones y servicios técnicos. Certificados, ejemplos y venta de acciones.",
  eyebrow: "Impuestos",
  h1: "Convenio de doble imposición entre España y la India",
  answer: "El convenio limita el impuesto en la India al **15 % en dividendos e intereses** y al **10 % en cánones y servicios técnicos**. Para aplicarlo hacen falta el certificado de residencia fiscal de la Agencia Tributaria y el **Form 41** indio (antes Form 10F), antes de cada pago.",
  facts: {
    title: "Datos del convenio",
    rows: [
      ["Firma y entrada en vigor", "8 de febrero de 1993 y 12 de enero de 1995"],
      ["Dividendos", "15 %, sea cual sea la participación"],
      ["Intereses", "15 %"],
      ["Cánones y servicios técnicos", "10 %"],
      ["Obras e instalaciones", "Establecimiento permanente si duran más de seis meses"],
    ],
  },
  sections: [
    {
      id: "tipos",
      h: "Cuánto se retiene en cada pago",
      blocks: [
        {
          table: {
            head: ["Pago a la empresa española", "Con el convenio", "Qué ocurre en España"],
            rows: [
              ["Dividendos", "15 % del importe bruto", "Exención del 95 % si se cumplen los requisitos"],
              ["Intereses", "15 % del importe bruto", "Tributan, con deducción limitada del impuesto indio"],
              ["Cánones: marca, patente, know-how", "10 % del importe bruto", "Tributan, con deducción limitada del impuesto indio"],
              ["Servicios técnicos y de gestión", "10 % del importe bruto", "Tributan, con deducción limitada del impuesto indio"],
              ["Beneficio empresarial", "Sin impuesto indio si no hay establecimiento permanente", "Tributa en España"],
            ],
          },
        },
        "Sin los documentos del convenio, la India aplica su tipo interno: cerca del 20 % más recargos.",
      ],
    },
    {
      id: "clausula",
      h: "¿Por qué el 10 % no aparece en el texto original?",
      blocks: [
        "El artículo 13 del convenio fija un máximo general del 20 % para cánones y servicios técnicos. Pero incluye una cláusula de nación más favorecida: si la India acepta un tipo más bajo con otro país de la OCDE, España puede beneficiarse.",
        "La India activó esa cláusula con la Notificación 33/2024, de marzo de 2024, tomando como referencia su convenio con Alemania. El Ministerio de Hacienda español también publicó el tipo del 10 %. **Guarde una copia de la notificación** junto a cada pago. Algunos programas y tablas antiguas aún muestran el 20 %.",
      ],
    },
    {
      id: "documentos",
      h: "Documentos antes de pagar",
      blocks: [
        {
          table: {
            head: ["Documento", "Quién lo prepara"],
            rows: [
              ["Certificado de residencia fiscal a efectos del convenio", "Empresa española, ante la Agencia Tributaria"],
              ["Form 41 (antes Form 10F), en el portal fiscal indio", "Empresa española"],
              ["Declaración de beneficiario efectivo y de no tener establecimiento permanente", "Empresa española"],
              ["Contrato, factura y prueba del servicio", "Ambas empresas"],
              ["Forms 145 y 146 (antes 15CA y 15CB), cuando corresponda", "Filial india y su Chartered Accountant"],
            ],
          },
        },
        "Pida el certificado cada año, antes del primer pago. Si llega tarde, la filial debe aplicar el tipo interno y usted tendrá que reclamar la diferencia en la India.",
      ],
    },
    {
      id: "ejemplos",
      h: "Dos ejemplos con números",
      blocks: [
        "**Ejemplo 1: dividendo de 10 millones de rupias.** La India retiene 1,5 millones y a España llegan 8,5 millones. Si se aplica la exención del 95 %, el impuesto indio no se puede deducir en España. Es un coste final.",
        "**Ejemplo 2: servicio de ingeniería de 2 millones de rupias.** La filial retiene 200.000 rupias. La empresa española declara el ingreso completo y deduce el impuesto indio, hasta el límite del impuesto español sobre esa renta.",
        { note: "**Sus primeros ingresos no serán dividendos.** Una filial nueva solo puede repartir beneficios ya obtenidos. Un contrato de servicios real, a precio de mercado, suele llegar antes y se retiene al 10 %." },
      ],
    },
    {
      id: "exencion",
      h: "La exención del 95 % en España",
      blocks: [
        "España deja exento el 95 % del dividendo cuando se cumplen, entre otras, estas condiciones:",
        {
          ul: [
            "Participación mínima del 5 % en la filial.",
            "Participación mantenida durante un año. Puede completarse después del reparto.",
            "Un impuesto sobre beneficios similar al español, con un tipo nominal de al menos el 10 %.",
          ],
        },
        "Estas reglas han cambiado varias veces. Confirme su caso con un asesor fiscal español.",
      ],
    },
    {
      id: "establecimiento-permanente",
      h: "Obras, montajes y personal en la India",
      blocks: [
        "Una obra, una instalación o un montaje crea un establecimiento permanente si dura **más de seis meses**. Afecta sobre todo a empresas de energía, ingeniería e infraestructura.",
        {
          ul: [
            "Cuente los meses de cada obra, también las pausas y las fases relacionadas.",
            "Evite que alguien en la India negocie y cierre contratos para la matriz.",
            "El convenio no tiene una regla propia para servicios por días. Aun así, el pago puede retenerse al 10 % como servicio técnico.",
          ],
        },
      ],
    },
    {
      id: "venta",
      h: "Si vende su filial",
      blocks: [
        "La India puede gravar la ganancia cuando el vendedor español tiene **al menos el 10 %** del capital. Es el caso normal de una filial propia. Para acciones no cotizadas con más de 24 meses, el tipo indio es del 12,5 %, más recargos.",
        "Por debajo del 10 %, la ganancia tributa en general solo en España. Hay reglas distintas si el valor de la sociedad procede de inmuebles en la India.",
      ],
    },
  ],
  faqs: [
    { q: "¿Qué retención se aplica a los dividendos de la India a España?", a: "El 15 % como máximo, sea cual sea la participación. Hace falta el certificado de residencia fiscal y el Form 41." },
    { q: "¿Se aplica el 10 % a los servicios de gestión de la matriz?", a: "Normalmente sí, si son servicios técnicos o de consultoría según el convenio. Necesita contrato, prueba del trabajo y un precio de mercado." },
    { q: "¿Sigue existiendo el Form 10F?", a: "Con la ley fiscal india de 2025, en vigor desde el 1 de abril de 2026, lo sustituye el Form 41." },
    { q: "¿Puedo deducir en España la retención india?", a: "En intereses, cánones y servicios, sí, dentro del límite legal. En dividendos exentos al 95 %, no." },
    { q: "¿Es útil una holding en otro país?", a: "Solo con motivos de negocio y medios reales. El convenio y la ley india pueden negar las ventajas a una sociedad creada sobre todo para pagar menos impuestos." },
  ],
  sources: [BOE_TREATY, HACIENDA_MFN, TAX, { label: "Punto de Acceso General: fiscalidad de matrices y filiales", href: "https://administracion.gob.es/pag_Home/es/Tu-espacio-europeo/derechos-obligaciones/empresas/impuestos/sociedades/matrices-filiales" }],
  published: PUBLISHED,
  leadTitle: "Revisamos la retención antes de que pague",
  leadText: LEAD_TEXT,
}

export const esCalendar: LocalePageData = {
  locale: "es",
  path: "/es/spain-to-india/compliance-calendar",
  title: "Filial en la India: calendario de plazos y obligaciones",
  description: "Plazos de una filial india de empresa española: impuestos, GST, auditoría, RBI y registro, junto con las fechas de España, como la declaración D-8.",
  eyebrow: "Obligaciones de cada año",
  h1: "Calendario de plazos de su filial en la India",
  answer: "El ejercicio indio termina el **31 de marzo**. Cada mes hay que pagar retenciones y presentar el GST. Después vienen la declaración FLA al RBI, hasta el **15 de julio**, la junta general, hasta el **30 de septiembre**, y el impuesto sobre beneficios, hasta el **31 de octubre o el 30 de noviembre**.",
  facts: {
    title: "Fechas principales",
    rows: [
      ["Día 7 de cada mes", "Pagar las retenciones (TDS)"],
      ["Días 11 y 20 de cada mes", "Declaraciones de GST"],
      ["15 de julio", "Declaración FLA al banco central (RBI)"],
      ["30 de septiembre", "Junta general"],
      ["31 de octubre", "Impuesto sobre beneficios en la India y D-8 en España"],
    ],
  },
  sections: [
    {
      id: "mensual",
      h: "Plazos de cada mes",
      blocks: [
        {
          table: {
            head: ["Día", "Obligación"],
            rows: [
              ["7", "Pagar las retenciones, también las de pagos a la matriz española"],
              ["11", "GSTR-1: facturas emitidas"],
              ["15", "Cotizaciones al fondo de previsión y al seguro estatal (PF y ESI)"],
              ["20", "GSTR-3B: resumen y pago del GST"],
            ],
          },
        },
        "Las empresas pequeñas pueden presentar el GST cada trimestre en algunos casos. Los servicios que factura la matriz suelen pagar GST en la India por inversión del sujeto pasivo.",
      ],
    },
    {
      id: "anual",
      h: "Plazos de cada año en la India",
      blocks: [
        {
          table: {
            head: ["Fecha", "Obligación"],
            rows: [
              ["31 de marzo", "Cierre del ejercicio"],
              ["30 de junio", "DPT-3, sobre préstamos y depósitos"],
              ["15 de julio", "Declaración FLA al RBI"],
              ["30 de septiembre", "Junta general (AGM)"],
              ["30 días después de la junta", "Cuentas anuales (AOC-4)"],
              ["60 días después de la junta", "Declaración anual al registro (MGT-7)"],
              ["31 de octubre", "Impuesto sobre beneficios, sin informe de precios de transferencia"],
              ["30 de noviembre", "Impuesto sobre beneficios, con informe de precios de transferencia (Form 48)"],
              ["31 de diciembre", "Declaración anual de GST"],
            ],
          },
        },
        "Los pagos a cuenta del impuesto vencen el 15 de junio, el 15 de septiembre, el 15 de diciembre y el 15 de marzo.",
      ],
    },
    {
      id: "espana",
      h: "Fechas de la matriz en España",
      blocks: [
        {
          table: {
            head: ["Obligación", "Plazo"],
            rows: [
              ["D-5A, por la inversión inicial", "Un mes desde la operación"],
              ["D-8, si se superan los límites legales", "Siete meses tras el cierre de la filial: 31 de octubre"],
              ["Impuesto sobre Sociedades", "Normalmente en julio, si el ejercicio coincide con el año natural"],
              ["Certificado de residencia fiscal para la India", "Cada año, antes del primer pago"],
            ],
          },
        },
        "**El 31 de octubre coinciden dos plazos:** la D-8 en España y el impuesto indio de las sociedades sin informe de precios de transferencia. Conviene que no dependan de la misma persona. Confirme con su asesor español si la D-8 se aplica a su caso.",
      ],
    },
    {
      id: "consolidacion",
      h: "Dos cierres distintos: diciembre y marzo",
      blocks: [
        "Muchos grupos españoles cierran el 31 de diciembre. En esa fecha, la filial india solo lleva nueve meses de ejercicio.",
        {
          ul: [
            "Pida a la India unas cuentas a 31 de diciembre para la consolidación.",
            "Acuerde con el auditor indio fechas que encajen con las del grupo.",
            "No cuente con dividendos en la primera mitad del año. El dividendo final se aprueba en la junta, que suele ser en septiembre.",
            "Prepare en otoño los informes de precios de transferencia de los dos países, para que digan lo mismo.",
          ],
        },
      ],
    },
    {
      id: "avisos",
      h: "Avisos cuando algo cambia",
      blocks: [
        {
          ul: [
            "**Nuevas acciones:** FC-GPR en los 30 días siguientes a la emisión.",
            "**Venta de acciones entre un residente y un no residente:** FC-TRS en 60 días.",
            "**Identificación de administradores (DIR-3 KYC):** una vez cada tres ejercicios, hasta el 30 de junio.",
            "**Pagos al extranjero:** Forms 145 y 146 antes de la transferencia, cuando corresponda.",
          ],
        },
        "Los documentos para aplicar el 15 % o el 10 % están en [convenio de doble imposición](/es/spain-to-india/india-spain-dtaa).",
      ],
    },
    {
      id: "retraso",
      h: "¿Cuánto cuesta presentar tarde?",
      blocks: [
        "AOC-4 y MGT-7 tienen un recargo de 100 rupias al día cada uno, sin límite. Un formulario con 60 días de retraso cuesta 6.000 rupias más. En impuestos y GST se suman intereses, y pueden aplicarse otras sanciones.",
        "Las autoridades indias a veces amplían los plazos. No cuente con ello: confirme cada fecha antes de que venza.",
      ],
    },
    {
      id: "control",
      h: "Cómo no perder ninguna fecha",
      blocks: [
        {
          ol: [
            "Nombre a una persona responsable en la India y a otra en España.",
            "Pida cada mes un resumen escrito de lo presentado y lo pagado.",
            "Ponga las fechas de los dos países en un solo calendario.",
            "Firme los contratos entre la matriz y la filial antes de la primera factura.",
          ],
        },
        "AU Corporate puede llevar la contabilidad, los impuestos, las nóminas y las declaraciones en la India. Vea los precios en [costes](/es/spain-to-india/cost-of-setting-up-a-subsidiary-in-india-from-spain).",
      ],
    },
  ],
  faqs: [
    { q: "¿Puede la filial cerrar el ejercicio el 31 de diciembre?", a: "Por lo general, no. El ejercicio indio va del 1 de abril al 31 de marzo. Para el grupo se preparan cuentas adicionales a 31 de diciembre." },
    { q: "¿Hay que presentar declaraciones si no hay ventas?", a: "Sí. La auditoría, el registro y el impuesto sobre beneficios son obligatorios aunque no haya ingresos." },
    { q: "¿Qué es la declaración FLA?", a: "Un informe anual al banco central indio sobre la inversión y las deudas con el extranjero. Vence el 15 de julio." },
    { q: "¿Cuándo hay que registrarse en el GST?", a: "Al superar ciertos límites de ventas, y antes en algunos casos, como los pagos con inversión del sujeto pasivo." },
    { q: "¿Pueden regularizar declaraciones atrasadas?", a: "Sí. Revisamos lo que falta, calculamos los recargos y preparamos las presentaciones pendientes." },
  ],
  sources: [MCA, RBI, TAX, { label: "Portal de GST (India)", href: "https://www.gst.gov.in/" }, BOE_INVESTMENT],
  published: PUBLISHED,
  leadTitle: "¿Quiere que llevemos los plazos de su filial?",
  leadText: LEAD_TEXT,
}
