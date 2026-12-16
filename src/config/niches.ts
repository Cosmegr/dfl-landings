export interface NicheFaq {
  question: string;
  answer: string;
}

export interface PricePackage {
  id: string;
  name: string;
  tagline: string;
  setup: number;
  monthly: number;
  /** Nota de asientos/usuarios, p. ej. "Hasta 10 asientos incluidos". */
  seatsNote?: string;
  idealFor: string;
  features: string[];
  /** Destaca este paquete (por defecto se destaca el segundo). */
  featured?: boolean;
}

export interface NicheConfig {
  slug: string;
  shortName: string;
  /** Qué es el producto, en una línea de resultado de negocio. */
  descriptor: string;
  badge: string;
  headline: string;
  subheadline: string;
  painPoints: string[];
  deliverables: { title: string; detail: string }[];
  pilotOffer: string;
  whatsappPrefill: string;
  /** Setup único en MXN (número, sin IVA). */
  setupPrice: number;
  /** Mensualidad en MXN (número, sin IVA). */
  monthlyPrice: number;
  /** Qué incluye el plan (sin cobros por asiento/unidad). */
  planDetail: string;
  /** Etiqueta "$0 por ..." que aclara qué no se cobra. */
  perUnitNote: string;
  /** Opción Marca Blanca para agencias y socios (MXN, sin IVA). */
  whiteLabel?: { setup: number; monthly: number };
  /** Módulos de IA incluidos; `tech` es la tecnología subyacente. */
  aiModules: { name: string; tech?: string }[];
  guaranteeName: string;
  guaranteeText: string;
  transferredProof: string;
  faqs: NicheFaq[];
  /** CTA primario (esmeralda) de la vertical. */
  primaryCta: "whatsapp" | "cal";
  /** Depósito/apartado de compromiso reembolsable (MXN, sin IVA). */
  depositAmount: number;
  /** Cómo se llama el pago de reserva en la UI (por defecto "depósito"). */
  depositNoun?: "depósito" | "apartado";
  /** Si el depósito se abona al setup. */
  depositCreditedToSetup: boolean;
  /** Paquetes de inversión (si existen, reemplazan la tarjeta de plan único). */
  packages?: PricePackage[];
  /** Bonos incluidos sin bajar el precio. */
  bonuses?: { name: string; value: number; detail: string }[];
  /** Magnitud económica estimada del cuello de botella, con su supuesto. */
  painCost: { amount: string; basis: string };
  /** Gancho numérico corto para la tarjeta del home. */
  cardHook: string;
  /** Contraste operativo: 3 puntos antes vs 3 puntos después. */
  beforeAfter: { before: string[]; after: string[] };
  /** URL opcional de un video demo (MP4/WebM). Si existe, se muestra en la sección Producto. */
  demoVideoUrl?: string;
}

/** Pasos de arranque del piloto (comunes a todas las verticales). */
export const IMPLEMENTATION_STEPS = [
  {
    when: "Día 1",
    title: "Diagnóstico operativo (15 min) y mapeo de reglas",
    detail: "Revisamos tu operación actual, definimos la línea base y las reglas que el sistema debe seguir.",
  },
  {
    when: "Días 2–3",
    title: "Despliegue en servidor dedicado y carga de tus datos",
    detail: "Configuramos tu instancia, integramos tus canales y cargamos catálogos, clientes o unidades.",
  },
  {
    when: "Día 7",
    title: "Operación en vivo con acompañamiento de ingeniería",
    detail: "Tu equipo opera con datos reales mientras medimos contra la línea base. La garantía de puesta en marcha se verifica al día 15.",
  },
] as const;

export const WHATSAPP_NUMBER = "5212215827082";
export const CAL_DIAGNOSTIC_URL =
  "https://cal.com/cosme-gonzalo-garcia-rios-pwfmvr/diagnostico";

/** Depósito de compromiso reembolsable (MXN, sin IVA). */
export const DEPOSIT_AMOUNT = 3500;
/** Plazo de la garantía de puesta en marcha. */
export const GUARANTEE_DAYS = 15;
export const GUARANTEE_NAME = `Garantía de Puesta en Marcha en ${GUARANTEE_DAYS} días`;

export function formatMxn(value: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(value);
}

const CFDI_FAQ: NicheFaq = {
  question: "¿Emiten factura CFDI 4.0?",
  answer:
    "Sí. Cada mensualidad se factura con CFDI 4.0 a tu RFC, con el régimen fiscal y el uso de CFDI que nos indiques. Los precios publicados están en pesos mexicanos y no incluyen IVA.",
};

function packagesFaq(
  packages: PricePackage[],
  deposit: number,
  noun: string,
  condition: string
): NicheFaq {
  const list = packages
    .map(
      (p) =>
        `${p.name}: ${formatMxn(p.setup)} de setup + ${formatMxn(p.monthly)} al mes`
    )
    .join("; ");
  return {
    question: `¿Cuánto cuesta y cómo funciona el ${noun}?`,
    answer: `Hay tres paquetes, todos en MXN + IVA. ${list}. Para reservar tu lugar en la cohorte se paga un ${noun} de ${formatMxn(
      deposit
    )} MXN que se abona a tu setup y es 100% reembolsable si en los primeros ${GUARANTEE_DAYS} días de operación ${condition}. El plazo se pausa si faltan accesos, información o insumos a cargo de tu operación.`,
  };
}

const PACKAGES_CRM: PricePackage[] = [
  {
    id: "core",
    name: "Implementación Core B2B",
    tagline: "Sistema Operativo Llave en Mano",
    setup: 14500,
    monthly: 4900,
    seatsNote: "$0 por usuario · sin límite de asientos",
    idealFor: "Clínicas, despachos, inmobiliarias y negocios con alto flujo en WhatsApp.",
    features: [
      "Bandeja unificada de WhatsApp en 3 paneles",
      "Agentes de IA 24/7 con tu información real",
      "Notas de voz y comprobantes por foto",
      "Seguimiento adaptativo y radar de riesgo",
      "Implementación llave en mano en 7 días",
    ],
  },
  {
    id: "scale",
    name: "Escala Multimodal & Voz IA",
    tagline: "Operación Comercial Completa",
    setup: 24000,
    monthly: 7500,
    idealFor: "Equipos comerciales que quieren automatizar investigación y confirmaciones.",
    features: [
      "Todo lo del paquete Core",
      "Investigación automática de prospectos",
      "Confirmación y seguimiento por voz",
      "Conexión con tus herramientas internas",
      "Tablero de métricas y riesgo afinado en operación real",
    ],
  },
  {
    id: "white_label",
    name: "Licencia Marca Blanca / Agencia",
    tagline: "Conector Multi-Cliente",
    setup: 39000,
    monthly: 9900,
    idealFor: "Agencias y revendedores que operan el CRM para varios clientes.",
    features: [
      "Todo lo de los paquetes Core y Escala: voz, comprobantes, investigación de prospectos y seguimiento, para cada cliente",
      "Una instancia para varios clientes, con marca propia",
      "Datos aislados por organización",
      "Control de costos por organización",
    ],
  },
];

const PACKAGES_RESTAURANTES: PricePackage[] = [
  {
    id: "core",
    name: "Operación Directa y Salón",
    tagline: "Sucursal Llave en Mano",
    setup: 12000,
    monthly: 4500,
    idealFor:
      "Restaurantes, cafeterías y dark kitchens que quieren frenar comisiones y ordenar mesa y cocina.",
    features: [
      "Pedido QR colaborativo en mesa",
      "POS y comandas térmicas a cocina y barra",
      "Lealtad y puntos",
      "Captura asistida de carta e insumos por foto",
      "$0 de comisión por pedido",
    ],
  },
  {
    id: "delivery_ai",
    name: "Reparto Propio, Voz y Predicción IA",
    tagline: "Operación Completa",
    setup: 21500,
    monthly: 6900,
    idealFor:
      "Operaciones con reparto propio que quieren anticipar demanda y automatizar la atención.",
    features: [
      "Todo lo del paquete base",
      "Rutas para repartidores propios",
      "Pronóstico de demanda",
      "Transcripción de audios y apoyo de voz",
      "Flujo de facturación CFDI 4.0 por QR",
    ],
  },
  {
    id: "white_label",
    name: "Marca Blanca / Cadena Multi-Sucursal",
    tagline: "Escala y Franquicias",
    setup: 29000,
    monthly: 7500,
    idealFor: "Cadenas, franquicias y revendedores con múltiples sedes.",
    features: [
      "Todo lo de los paquetes anteriores: salón, reparto propio, pronóstico y voz, en cada sucursal",
      "Entorno para varias sucursales con marca propia",
      "Control independiente por unidad",
      "Esquema para múltiples sedes o revendedores",
      "Datos aislados y control de costos por sucursal o cliente",
    ],
  },
];

const PACKAGES_RESIDENCIALES: PricePackage[] = [
  {
    id: "core",
    name: "Operación Residencial Core",
    tagline: "Fraccionamiento Llave en Mano",
    setup: 16000,
    monthly: 5500,
    idealFor:
      "Fraccionamientos y condominios que buscan ordenar cuotas, accesos QR, mantenimiento y WhatsApp.",
    features: [
      "Gestión de lotes, residentes y cuotas",
      "Cobranza con recordatorios y estados de cuenta",
      "Pases QR de visita y app de caseta",
      "Rondines y tickets de mantenimiento",
      "$0 por vivienda",
    ],
  },
  {
    id: "vision",
    name: "Visión IA, Placas y Rondines",
    tagline: "Seguridad y Lectura Automatizada",
    setup: 25000,
    monthly: 7800,
    idealFor:
      "Conjuntos que quieren automatizar la lectura de placas y auditar rondines y cámaras.",
    features: [
      "Todo lo del paquete Core",
      "Lectura automática de placas",
      "Auditoría de cámaras y rondines",
      "Lectura de medidores y evidencias por foto, según alcance",
    ],
  },
  {
    id: "white_label",
    name: "Marca Blanca / Administradoras",
    tagline: "Multi-Condominio y Escala",
    setup: 34000,
    monthly: 8500,
    idealFor: "Administradoras y desarrolladoras que operan varios conjuntos.",
    features: [
      "Todo lo de los paquetes anteriores: cobranza, caseta, placas, rondines y medidores, en cada conjunto",
      "Entorno para varios conjuntos con marca propia",
      "Administración centralizada de múltiples conjuntos",
      "Esquema escalable sin regalía por lote o departamento",
      "Datos aislados y control de costos por conjunto",
    ],
  },
];

const PACKAGES_CONSTRUCCION: PricePackage[] = [
  {
    id: "core",
    name: "Implementación Core Obra & Costos",
    tagline: "Llave en Mano por Organización",
    setup: 18500,
    monthly: 6900,
    seatsNote: "$0 por ingeniero · según cuotas del plan",
    idealFor:
      "Constructoras y despachos que quieren acelerar presupuestos y auditar partidas.",
    features: [
      "Implementación llave en mano en 7 días",
      "Cantidades desde planos PDF, CAD y BIM",
      "Conceptos emparejados con tu catálogo",
      "Auditoría de presupuestos",
      "Control de avance y costos 4D / 5D",
    ],
  },
  {
    id: "tender",
    name: "Licitaciones IA + Nodo Híbrido",
    tagline: "Operación Avanzada y Privacidad",
    setup: 27500,
    monthly: 9200,
    idealFor:
      "Equipos que licitan con frecuencia y necesitan resguardar sus precios unitarios.",
    features: [
      "Todo lo del paquete Core",
      "Agentes de apoyo para licitaciones y bases",
      "Extracción avanzada de planos y documentos",
      "Esquema híbrido con resguardo local de precios unitarios",
    ],
  },
  {
    id: "multi",
    name: "Multi-Proyecto / Marca Blanca",
    tagline: "Desarrolladoras, Grupos y Consultoras",
    setup: 39000,
    monthly: 11900,
    idealFor:
      "Desarrolladoras, grupos y consultoras con varias obras o clientes.",
    features: [
      "Todo lo de los paquetes anteriores: cantidades, presupuestos auditados y apoyo en licitaciones, en cada obra o cliente",
      "Capacidad ampliada para múltiples obras o clientes simultáneos bajo marca propia",
      "Aislamiento de información por organización",
      "Control centralizado de costos y cuotas de cómputo",
    ],
  },
];

const GPS_AI_MODULES: NicheConfig["aiModules"] = [
  { name: "Compatibilidad con más de 2,000 modelos de GPS" },
  { name: "Detección de caídas anómalas de combustible" },
  { name: "Rutas y tiempos de llegada" },
  { name: "Zonas de ralentí y paradas en mapa" },
  { name: "Audios transcritos automáticamente" },
  { name: "Consultas de la flota por WhatsApp" },
  { name: "Alertas operativas por WhatsApp" },
];

const PKG_GPS_DIRECT: PricePackage = {
  id: "direct",
  name: "Flota Directa",
  tagline: "Control & Alertas",
  setup: 14500,
  monthly: 4900,
  seatsNote: "$0 de regalía por vehículo",
  idealFor:
    "Dueños de flotillas de carga y transporte que quieren control, alertas y rutas.",
  features: [
    "Implementación llave en mano en 7 días",
    "Conexión de equipos compatibles",
    "Geocercas y alertas por WhatsApp",
    "Mapas de calor de ralentí y paradas",
    "Rutas y tiempos de llegada",
  ],
};

const PKG_GPS_AI: PricePackage = {
  id: "telemetry_ai",
  name: "Telemetría IA Combustible + Asistente",
  tagline: "Anomalías, asistente y voz",
  setup: 23500,
  monthly: 7200,
  idealFor:
    "Flotillas que quieren detectar anomalías de combustible y consultar su operación por WhatsApp.",
  features: [
    "Todo lo de Flota Directa",
    "Detección de caídas anómalas de combustible",
    "Asistente por WhatsApp: consulta tu flota al instante",
    "Transcripción de audios",
  ],
};

const PKG_GPS_WL: PricePackage = {
  id: "white_label",
  name: "Marca Blanca / Distribuidores GPS",
  tagline: "Instancia con tu marca",
  setup: 32000,
  monthly: 8000,
  idealFor:
    "Distribuidores de hardware GPS que operan flotillas de varios clientes.",
  features: [
    "Todo lo de Flota Directa y Telemetría IA: combustible, rutas, alertas y asistente por WhatsApp, para cada cliente",
    "Instancia marca blanca con dominio e identidad",
    "Subcuentas de clientes",
    "Migración controlada por lotes",
    "Datos aislados y control de costos por cliente",
    "Alertas y asistente por WhatsApp",
    "$0 de regalía mensual por vehículo",
  ],
};

const GPS_BONUSES: NonNullable<NicheConfig["bonuses"]> = [
  {
    name: "Validación de equipos, geocercas y corredores",
    value: 4500,
    detail: "Verificamos que tus equipos reporten bien y dejamos definidos geocercas y corredores operativos.",
  },
  {
    name: "Configuración de alertas WhatsApp y módulos de IA",
    value: 4000,
    detail: "Activamos alertas, el asistente por WhatsApp y los módulos de IA del alcance acordado.",
  },
  {
    name: "Capacitación a monitoreo y tráfico + revisión Día 7 y Día 14",
    value: 3500,
    detail: "Entrenamos a tu equipo de monitoreo y ajustamos el flujo con operación real.",
  },
];

const GPS_GUARANTEE_TEXT =
  "Si en los primeros 15 días de operación el sistema no queda activo con las unidades acordadas reportando en vivo, geocercas y alertas operativas conforme al alcance del diagnóstico, te devolvemos el 100% de tu depósito de compromiso de $3,500 MXN. El plazo se pausa si faltan equipos activos/SIMs, datos de acceso, definiciones de geocercas/cuentas o condiciones de red a cargo del cliente.";

const GPS_PRICE_CONDITION =
  "el sistema no queda activo con las unidades acordadas reportando en vivo, geocercas y alertas operativas conforme al alcance del diagnóstico";

export const NICHES: Record<string, NicheConfig> = {
  "crm-ia": {
    slug: "crm-ia",
    shortName: "Cierre24 IA",
    descriptor: "CRM de ventas por WhatsApp con IA",
    badge: "Para empresas B2B y agencias · Ventas por WhatsApp",
    headline:
      "El único CRM en WhatsApp que escucha notas de voz, valida comprobantes SPEI por foto, investiga al prospecto y agenda citas 24/7 — con $0 de renta por usuario",
    subheadline:
      "Resultado: ningún lead se enfría y tu equipo solo atiende prospectos listos para cerrar. Implementación llave en mano en 7 días, cero fricción operativa para tu equipo y propiedad total de tus datos, que viven en tu propia instancia conectada a tu WhatsApp.",
    painPoints: [
      "Prospectos que escriben fuera de horario y se pierden por tardar en responder.",
      "Vendedores saturados contestando preguntas repetitivas sin visibilidad de embudo.",
      "Rentas mensuales por asiento o volumen de contactos que castigan tu crecimiento.",
    ],
    deliverables: [
      {
        title: "Entiende notas de voz y lee comprobantes por foto",
        detail: "Transcribe los audios largos de tus prospectos y lee comprobantes SPEI, documentos y fotos directamente en el chat.",
      },
      {
        title: "Responde con tu información real, sin inventar",
        detail: "Contesta con tus precios y políticas reales y pasa la conversación a una persona cuando no tiene la respuesta.",
      },
      {
        title: "Investiga prospectos, da seguimiento y agenda 24/7",
        detail: "Investiga al prospecto antes de llamarle, confirma por voz, retoma conversaciones enfriadas y alerta oportunidades en riesgo.",
      },
    ],
    pilotOffer:
      "Programa Caso de Estudio: 3 lugares este mes con implementación llave en mano.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de Cierre24 IA y quiero información sobre la implementación.",
    setupPrice: 14500,
    monthlyPrice: 4900,
    planDetail:
      "Desde el paquete Core B2B: sistema llave en mano con $0 por usuario y sin límite de asientos.",
    perUnitNote: "$0 por usuario",
    aiModules: [
      { name: "Notas de voz transcritas al instante" },
      { name: "Comprobantes SPEI y documentos leídos por foto" },
      { name: "Respuestas con tu información real" },
      { name: "Investigación automática de prospectos" },
      { name: "Confirmación y seguimiento por voz" },
      { name: "Seguimiento adaptativo y radar de riesgo" },
      { name: "Conexión con tus herramientas internas" },
    ],
    packages: PACKAGES_CRM,
    bonuses: [
      {
        name: "Auditoría y limpieza de tu base de conocimiento",
        value: 4500,
        detail: "Depuramos precios, políticas y respuestas para que la IA hable con información correcta.",
      },
      {
        name: "Playbook de follow-up y rescate de leads enfriados",
        value: 3500,
        detail: "Secuencias listas para retomar conversaciones y oportunidades detenidas.",
      },
      {
        name: "Sesiones de calibración en vivo al Día 7 y Día 14",
        value: 3000,
        detail: "Ajustamos juntos el flujo con conversaciones reales de tu operación.",
      },
    ],
    guaranteeName: GUARANTEE_NAME,
    guaranteeText:
      "Si en los primeros 15 días de operación el sistema no queda desplegado, conectado y respondiendo/calificando según el flujo acordado en el diagnóstico, te devolvemos el 100% de tu apartado de implementación de $4,500 MXN. El plazo se pausa si faltan insumos o accesos de tu parte.",
    transferredProof:
      "Aplicamos a tu embudo de WhatsApp la misma disciplina de mapeo de flujo de valor y control de procesos que se usa en operaciones industriales: medimos tiempo de primera respuesta y tasa de agenda antes y después del piloto, con la línea base documentada desde el día uno.",
    faqs: [
      packagesFaq(
        PACKAGES_CRM,
        4500,
        "apartado de implementación",
        "el sistema no queda desplegado, conectado y respondiendo según el flujo acordado en el diagnóstico"
      ),
      CFDI_FAQ,
      {
        question: "¿Puedo conservar mi número de WhatsApp actual?",
        answer:
          "Sí. En el diagnóstico definimos la forma de conectar tu número según tu volumen; para operación a escala recomendamos la conexión oficial de WhatsApp Business. Te acompañamos para no perder el historial operativo.",
      },
      {
        question: "¿La IA puede responder algo incorrecto a un cliente?",
        answer:
          "La IA responde con tu información real y pasa la conversación a una persona cuando la pregunta sale de ese alcance. Desde la bandeja ves cada intervención y puedes tomar la conversación en cualquier momento. Además, incluimos una auditoría de tu base de conocimiento antes de operar.",
      },
    ],
    depositAmount: 4500,
    depositNoun: "apartado",
    depositCreditedToSetup: true,
    primaryCta: "cal",
    painCost: {
      amount: "≈ $60,000 MXN/mes en ventas perdidas",
      basis: "si se enfrían 10 leads al mes con ticket promedio de $6,000",
    },
    cardHook: "$0 de renta por usuario: notas de voz y comprobantes SPEI atendidos 24/7",
    beforeAfter: {
      before: [
        "Los audios largos de prospectos se quedan sin escuchar y el lead se enfría.",
        "Los comprobantes SPEI se revisan a mano, foto por foto.",
        "El seguimiento depende de la memoria de cada vendedor.",
      ],
      after: [
        "Las notas de voz se transcriben y se responden al momento.",
        "El comprobante SPEI se lee por foto y queda registrado en el chat.",
        "Follow-up adaptativo y radar de riesgo sobre cada oportunidad.",
      ],
    },
  },
  restaurantes: {
    slug: "restaurantes",
    shortName: "MesaDirecta POS",
    descriptor: "Pedidos QR, POS y cocina sin comisiones",
    badge: "Para restaurantes y cafeterías · Operación Gastronómica Omnicanal",
    headline:
      "Recupera el 30% de comisión de las apps, automatiza pedidos con IA y entrega facturas CFDI 4.0 con un escaneo QR",
    subheadline:
      "Resultado: un canal propio que frena las comisiones y ordena tu salón y tu cocina. Implementación llave en mano en 7 días: pedidos QR colaborativos en mesa, POS, comandas térmicas y canal propio sin comisión por pedido, con lectura de tu carta y tus facturas de insumos por foto, pronóstico de demanda, rutas de reparto propio y atención por voz y audio. La instancia es tuya.",
    painPoints: [
      "Meseros saturados en horas pico que retrasan comandas y el cierre de cuenta.",
      "Errores de captura entre salón y cocina que generan mermas y quejas.",
      "Falta de un sistema de puntos o monedero para hacer regresar a tus clientes.",
    ],
    deliverables: [
      {
        title: "Canal propio: QR colaborativo, POS y comandas térmicas",
        detail: "Pedidos en mesa, mostrador y domicilio con lealtad y puntos, y $0 de comisión por pedido.",
      },
      {
        title: "Carta y facturas por foto, con autofacturación CFDI 4.0 por QR",
        detail: "Lee tu carta y tus facturas de insumos desde una foto; el comensal factura escaneando un QR.",
      },
      {
        title: "Pronóstico de demanda, rutas de reparto y atención por voz",
        detail: "Anticipa cuánto vas a vender, optimiza las rutas de tu reparto propio y atiende por audio y voz.",
      },
    ],
    pilotOffer:
      "Programa Caso de Estudio: 3 restaurantes piloto este mes con configuración completa.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de MesaDirecta POS y me interesa conocer la implementación.",
    setupPrice: 12000,
    monthlyPrice: 4500,
    planDetail:
      "Desde el paquete Operación Directa y Salón: QR colaborativo, POS, comandas térmicas, lealtad y captura asistida de carta e insumos. 0% de comisión por pedido.",
    perUnitNote: "0% de comisión por pedido",
    aiModules: [
      { name: "Pedidos QR colaborativos, POS y comandas térmicas" },
      { name: "Carta y facturas de insumos leídas por foto" },
      { name: "Autofacturación CFDI 4.0 por QR" },
      { name: "Pronóstico de demanda" },
      { name: "Rutas optimizadas para reparto propio" },
      { name: "Atención por audio y voz" },
    ],
    packages: PACKAGES_RESTAURANTES,
    bonuses: [
      {
        name: "Carga y estructuración asistida de menú y variantes",
        value: 4000,
        detail: "Dejamos tu carta lista con tamaños, extras y modificadores para operar desde el primer día.",
      },
      {
        name: "Configuración de rutas y pronóstico operativo",
        value: 3500,
        detail: "Parametrizamos zonas de reparto y la primera lectura de demanda de tu operación.",
      },
      {
        name: "Capacitación a staff + revisión al Día 7 y Día 14",
        value: 3000,
        detail: "Entrenamos a tu equipo y ajustamos el flujo con servicio real.",
      },
    ],
    guaranteeName: GUARANTEE_NAME,
    guaranteeText:
      "Si en los primeros 15 días de operación el sistema no queda activo con tu menú, pedidos QR/mostrador y comandas funcionando conforme al alcance acordado, te devolvemos el 100% de tu depósito de compromiso de $3,500 MXN. El plazo se pausa si faltan accesos, fotos/menú o insumos a cargo del cliente.",

    transferredProof:
      "Tratamos tu salón y tu cocina como una línea de producción: medimos tiempo de comanda a mesa y errores de captura antes del piloto, eliminamos pasos que no agregan valor y dejamos el estándar documentado para cada turno.",
    faqs: [
      packagesFaq(
        PACKAGES_RESTAURANTES,
        DEPOSIT_AMOUNT,
        "depósito de compromiso",
        "el sistema no queda activo con tu menú, pedidos QR/mostrador y comandas funcionando conforme al alcance acordado"
      ),
      CFDI_FAQ,
      {
        question: "¿Cómo funciona la autofacturación CFDI 4.0 por QR?",
        answer:
          "Tu comensal escanea un QR en su ticket, captura sus datos fiscales y recibe su factura CFDI 4.0. Requiere que tu restaurante cuente con su certificado de sello digital (CSD) y un proveedor de timbrado; lo definimos en el diagnóstico.",
      },
      {
        question: "¿Funciona con mis impresoras térmicas actuales?",
        answer:
          "En la mayoría de los casos sí. En el diagnóstico revisamos modelo y conexión de tus impresoras de cocina y barra; si alguna no es compatible te lo decimos antes de iniciar.",
      },
    ],
    depositAmount: DEPOSIT_AMOUNT,
    depositCreditedToSetup: true,
    primaryCta: "whatsapp",
    painCost: {
      amount: "≈ $60,000 MXN/mes perdidos en comisiones",
      basis: "si vendes $200,000 al mes por apps de delivery con 30% de comisión",
    },
    cardHook: "30% de comisión de las apps recuperada: $0 por pedido en tu canal propio",
    beforeAfter: {
      before: [
        "Las apps de delivery cobran hasta 30% de comisión por pedido.",
        "La carta y las facturas de insumos se capturan a mano.",
        "La demanda y las rutas de reparto se deciden a ojo.",
      ],
      after: [
        "Canal propio con $0 de comisión por pedido, en mesa, mostrador y domicilio.",
        "Carta y facturas por foto y autofacturación CFDI 4.0 por QR.",
        "Pronóstico de demanda y rutas optimizadas para tu reparto propio.",
      ],
    },
  },
  construccion: {
    slug: "construccion",
    shortName: "ObraCálculo 5D",
    descriptor: "Presupuestos y control de obra con IA",
    badge: "Para constructoras y despachos · Ingeniería de Costos 4D / 5D",
    headline:
      "De planos PDF/BIM y bases de licitación a presupuesto y explosión de insumos con control local — sin licencias por usuario",
    subheadline:
      "Resultado: presupuestos más rápidos y auditados, sin que el costo crezca con cada ingeniero. Implementación llave en mano en 7 días de un sistema de costos, cantidades y licitaciones multi-proyecto: saca cantidades desde planos PDF, CAD y BIM, empareja tus conceptos con tu catálogo, apoya tus licitaciones, controla avance y costos de obra (4D/5D), aísla la información de cada organización y te deja mantener tus precios unitarios en entorno local o híbrido. Sin licencias por asiento.",
    painPoints: [
      "Semanas invertidas cuantificando volúmenes y áreas a mano desde planos PDF o de CAD.",
      "Presupuestos con partidas duplicadas, precios en cero o sobrecostos detectados tarde.",
      "Licencias anuales costosas por cada ingeniero de costos o residente de obra.",
    ],
    deliverables: [
      {
        title: "De planos, tablas y documentos a cantidades, con revisión de modelos BIM",
        detail: "Extrae cantidades desde PDF y CAD, y revisa modelos BIM para detectar inconsistencias.",
      },
      {
        title: "Conceptos emparejados y presupuestos auditados",
        detail: "Empareja tus conceptos con tu catálogo y detecta faltantes, duplicados y precios en cero.",
      },
      {
        title: "Licitaciones apoyadas por IA, control de obra y precios protegidos",
        detail: "Agentes que apoyan tus licitaciones, control de avance y costos 4D/5D, y precios unitarios resguardados en entorno local o híbrido.",
      },
    ],
    pilotOffer:
      "Piloto Constructoras: Diagnóstico de flujo de presupuestos e implementación inicial.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de ObraCálculo 5D y quiero agendar un diagnóstico.",
    setupPrice: 18500,
    monthlyPrice: 6900,
    planDetail:
      "Desde el paquete Core Obra & Costos: cantidades desde PDF/CAD/BIM, conceptos emparejados, auditoría de presupuestos y control 4D/5D. $0 por ingeniero según cuotas del plan.",
    perUnitNote: "$0 por ingeniero",
    aiModules: [
      { name: "Cantidades extraídas de planos, tablas y documentos" },
      { name: "Revisión de modelos BIM" },
      { name: "Conceptos emparejados con tu catálogo" },
      { name: "Auditoría de presupuestos: faltantes, duplicados y precios en cero" },
      { name: "Agentes de apoyo para licitaciones" },
      { name: "Control de avance y costos 4D / 5D" },
      { name: "Resguardo local o híbrido de precios unitarios" },
    ],
    packages: PACKAGES_CONSTRUCCION,
    bonuses: [
      {
        name: "Carga inicial de catálogo y reglas de auditoría",
        value: 5000,
        detail: "Importamos tu catálogo de conceptos e insumos y dejamos configuradas las reglas de auditoría.",
      },
      {
        name: "Configuración de flujo de cuantificación y licitación",
        value: 4000,
        detail: "Ajustamos el flujo de cuantificación y de licitación a la forma en que trabaja tu equipo.",
      },
      {
        name: "Acompañamiento en primer presupuesto + revisión Día 7 y Día 14",
        value: 3500,
        detail: "Te acompañamos en tu primer presupuesto real y ajustamos el flujo con resultados.",
      },
    ],
    guaranteeName: GUARANTEE_NAME,
    guaranteeText:
      "Si en los primeros 15 días de operación el sistema no queda activo con tu catálogo base cargado y el flujo de cuantificación/presupuesto operando conforme al alcance acordado, te devolvemos el 100% de tu depósito de compromiso de $3,500 MXN. El plazo se pausa si faltan planos, catálogos, accesos o validaciones a cargo del cliente.",
    transferredProof:
      "Llevamos a la ingeniería de costos las herramientas de control estadístico y análisis de causa raíz de la manufactura: medimos horas de cuantificación por proyecto antes del piloto y auditamos el catálogo para detectar duplicados y precios en cero.",
    faqs: [
      packagesFaq(
        PACKAGES_CONSTRUCCION,
        DEPOSIT_AMOUNT,
        "depósito de compromiso",
        "el sistema no queda activo con tu catálogo base cargado y el flujo de cuantificación/presupuesto operando conforme al alcance acordado"
      ),
      CFDI_FAQ,
      {
        question: "¿Qué formatos de planos y modelos acepta?",
        answer:
          "Modelos BIM, dibujos CAD y planos PDF con escala. Si trabajas con Revit, lo revisamos en el diagnóstico para definir el flujo de trabajo. Revisamos una muestra de tus planos para confirmar cómo se extraen las cantidades.",
      },
      {
        question: "¿Mis precios unitarios salen de mi entorno?",
        answer:
          "El paquete Licitaciones IA + Nodo Híbrido contempla el resguardo local de tus precios unitarios. El alcance de alojamiento de cada paquete se confirma por escrito en el diagnóstico.",
      },
    ],
    depositAmount: DEPOSIT_AMOUNT,
    depositCreditedToSetup: true,
    primaryCta: "cal",
    painCost: {
      amount: "≈ $36,000 MXN por presupuesto en horas de cuantificación",
      basis: "con 80 horas de ingeniero de costos a $450/hora",
    },
    cardHook: "$0 por ingeniero: de planos y licitaciones a presupuesto auditado",
    beforeAfter: {
      before: [
        "Cuantificación manual desde planos PDF o de CAD durante semanas.",
        "Presupuestos con partidas duplicadas, faltantes y precios en cero detectados tarde.",
        "Licitaciones armadas a mano y precios unitarios dispersos en archivos sueltos.",
      ],
      after: [
        "Cantidades extraídas desde planos PDF, CAD y modelos BIM.",
        "Conceptos emparejados y presupuesto auditado: faltantes, duplicados y precios en cero.",
        "Apoyo de IA en licitaciones y precios unitarios en entorno local o híbrido.",
      ],
    },
  },
  "gps-flotas": {
    slug: "gps-flotas",
    shortName: "RutaSegura Flotas",
    descriptor: "Control de combustible y rutas para flotillas",
    badge: "Para flotillas de 15+ unidades · Control de Flotilla Propia",
    headline:
      "Detecta anomalías de combustible, controla rutas y consulta tu flota por WhatsApp — sin regalías mensuales por vehículo",
    subheadline:
      "Resultado: menos combustible perdido, rutas bajo control y tu flota a una pregunta de distancia en WhatsApp. Implementación llave en mano en 7 días de un sistema de control de combustible, seguridad en ruta y telemetría con IA, compatible con más de 2,000 modelos de GPS: detecta caídas anómalas de combustible, vigila rutas y tiempos de llegada, ubica zonas de ralentí y paradas, escucha audios y te deja consultar tu flota por WhatsApp. $0 de regalía mensual por vehículo y control total de tu instancia.",
    painPoints: [
      "Desvíos de ruta y uso no autorizado de unidades que detectas días después.",
      "Consumo de combustible que no cuadra y sin datos para saber dónde se pierde.",
      "Reportes de operación armados a mano y alertas que llegan tarde o no llegan.",
    ],
    deliverables: [
      {
        title: "Caídas anómalas de combustible y telemetría con IA",
        detail: "Detecta lecturas de combustible fuera de lo normal y marca en un mapa las zonas de ralentí y paradas.",
      },
      {
        title: "Rutas, tiempos de llegada y seguridad en ruta",
        detail: "Vigila rutas y tiempos de llegada, con geocercas y alertas operativas por WhatsApp.",
      },
      {
        title: "Consulta tu flota por WhatsApp, por texto o audio",
        detail: "Pregunta dónde va cada unidad desde WhatsApp; las notas de voz se transcriben solas.",
      },
    ],
    pilotOffer:
      "Piloto Flotillas: Unidades de prueba operando en 15 días, con depósito 100% reembolsable.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de RutaSegura Flotas y quiero información sobre la implementación.",
    setupPrice: 14500,
    monthlyPrice: 4900,
    planDetail:
      "Desde Flota Directa: conexión de equipos compatibles, geocercas, alertas por WhatsApp, mapas de ralentí y rutas con tiempos de llegada. $0 de regalía por vehículo.",
    perUnitNote: "$0 de regalía por vehículo",
    aiModules: GPS_AI_MODULES,
    packages: [PKG_GPS_DIRECT, PKG_GPS_AI, PKG_GPS_WL],
    bonuses: GPS_BONUSES,
    guaranteeName: GUARANTEE_NAME,
    guaranteeText: GPS_GUARANTEE_TEXT,
    transferredProof:
      "Aplicamos a tu flotilla el mismo enfoque de reducción de variación de los procesos industriales: establecemos la línea base de kilómetros, horas de motor y eventos fuera de ruta, y medimos el cambio durante el piloto.",
    faqs: [
      packagesFaq(
        [PKG_GPS_DIRECT, PKG_GPS_AI, PKG_GPS_WL],
        DEPOSIT_AMOUNT,
        "depósito de compromiso",
        GPS_PRICE_CONDITION
      ),
      CFDI_FAQ,
      {
        question: "¿Funciona con los GPS que ya tengo instalados?",
        answer:
          "La plataforma es compatible con más de 2,000 modelos de GPS, incluyendo Teltonika, Queclink, Coban, Concox y Suntech. En el diagnóstico confirmamos el modelo de tus equipos y que cuenten con SIM y datos activos.",
      },
      {
        question: "¿Quién recibe las alertas y qué es el asistente por WhatsApp?",
        answer:
          "Las personas que definas: operaciones, supervisión o dueños. Las alertas salen por WhatsApp (recomendamos un número dedicado y definimos límites de envío en el diagnóstico) y puedes consultar tu flota por WhatsApp, por texto o audio.",
      },
    ],
    depositAmount: DEPOSIT_AMOUNT,
    depositCreditedToSetup: true,
    primaryCta: "whatsapp",
    painCost: {
      amount: "≈ $30,000 MXN/mes en diésel no contabilizado",
      basis: "en una flotilla de 20 unidades",
    },
    cardHook: "$0 de regalía por vehículo: anomalías de combustible y rutas bajo control",
    beforeAfter: {
      before: [
        "Los desvíos y paradas no autorizadas se descubren días después.",
        "El combustible se pierde sin una alerta que lo señale.",
        "Para saber dónde va una unidad hay que llamar al operador.",
      ],
      after: [
        "Geocercas y alertas operativas por WhatsApp al momento.",
        "Detección de caídas anómalas de combustible.",
        "Consultas de tu flota por WhatsApp, por texto o audio.",
      ],
    },
  },
  "distribuidores-gps": {
    slug: "distribuidores-gps",
    shortName: "FlotaMarca Pro",
    descriptor: "Plataforma GPS con tu marca",
    badge: "Para distribuidores GPS · Monitoreo Satelital y Flotas",
    headline:
      "Opera tu propia plataforma de rastreo GPS marca blanca con IA y alertas por WhatsApp — sin pagar regalías por vehículo",
    subheadline:
      "Resultado: una plataforma con tu marca, con IA y alertas por WhatsApp, y un margen que no se erosiona con regalías por vehículo. Implementación llave en mano en 7 días, compatible con más de 2,000 modelos de GPS: dominio e identidad propios, subcuentas para tus clientes, detección de caídas anómalas de combustible, rutas y tiempos de llegada, zonas de ralentí y paradas, audios transcritos y consultas por WhatsApp. $0 de regalía mensual por vehículo y control total de tu instancia.",
    painPoints: [
      "Cuotas mensuales por unidad que reducen tu margen cada vez que sumas un cliente flotillero.",
      "Dependencia de un solo fabricante de hardware o plataformas lentas y obsoletas.",
      "Falta de alertas instantáneas por WhatsApp ante desvíos de ruta, SOS o desconexión.",
    ],
    deliverables: [
      {
        title: "Plataforma con tu marca, dominio y subcuentas de clientes",
        detail: "Tu identidad, subcuentas para cada cliente y migración controlada por lotes, compatible con +2,000 equipos GPS.",
      },
      {
        title: "Combustible, rutas y mapas con IA",
        detail: "Detecta caídas anómalas de combustible, vigila rutas y tiempos de llegada y ubica zonas de ralentí y paradas.",
      },
      {
        title: "Alertas y consultas por WhatsApp",
        detail: "Alertas operativas por WhatsApp, consultas de la flota por texto o audio y transcripción de audios.",
      },
    ],
    pilotOffer:
      "Piloto Flotas: Migración de unidades de prueba operando en 15 días, con depósito 100% reembolsable.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de FlotaMarca Pro y quiero información sobre la plataforma con mi marca.",
    setupPrice: 32000,
    monthlyPrice: 8000,
    planDetail:
      "Plataforma con tu dominio e identidad, subcuentas de clientes y migración por lotes. $0 de regalía mensual por vehículo.",
    perUnitNote: "$0 de regalía por vehículo",
    aiModules: GPS_AI_MODULES,
    packages: [{ ...PKG_GPS_WL, featured: true }, PKG_GPS_DIRECT, PKG_GPS_AI],
    bonuses: GPS_BONUSES,
    guaranteeName: GUARANTEE_NAME,
    guaranteeText: GPS_GUARANTEE_TEXT,
    transferredProof:
      "Diseñamos la migración como un proyecto de mejora con control de riesgos: inventario de equipos por modelo, plan de corte por lotes y verificación de reporte de cada unidad antes de mover a tus clientes.",
    faqs: [
      packagesFaq(
        [{ ...PKG_GPS_WL, featured: true }, PKG_GPS_DIRECT, PKG_GPS_AI],
        DEPOSIT_AMOUNT,
        "depósito de compromiso",
        GPS_PRICE_CONDITION
      ),
      CFDI_FAQ,
      {
        question: "¿Mis clientes verán su marca o la de ustedes?",
        answer:
          "Solo la tuya: logotipo, colores, dominio e identidad. Tus clientes no ven la marca Digital Force Lab.",
      },
      {
        question: "¿Puedo migrar unidades sin dejar a mis clientes sin servicio?",
        answer:
          "Sí. La migración se hace por lotes empezando con unidades de prueba, y cada lote se valida antes de mover el siguiente. También puedes ofrecer a flotillas directas los paquetes Flota Directa y Telemetría IA.",
      },
    ],
    depositAmount: DEPOSIT_AMOUNT,
    depositCreditedToSetup: true,
    primaryCta: "cal",
    painCost: {
      amount: "≈ $24,000 MXN/mes en regalías de plataforma",
      basis: "con 300 unidades a $80 por unidad al mes",
    },
    cardHook: "+2,000 modelos GPS y $0 de regalía por vehículo: marca blanca con IA",
    beforeAfter: {
      before: [
        "Pagas regalía mensual por cada vehículo que das de alta.",
        "Dependes de un solo fabricante o de una plataforma lenta.",
        "Tus clientes ven la marca de otro proveedor.",
      ],
      after: [
        "$0 de regalía mensual por vehículo en tu propia instancia.",
        "Más de 2,000 modelos de GPS en una misma plataforma.",
        "Dominio, identidad y subcuentas de clientes, con alertas y consultas por WhatsApp.",
      ],
    },
  },
  residenciales: {
    slug: "residenciales",
    shortName: "PrivadaControl 360",
    descriptor: "Cobranza, caseta y rondines para fraccionamientos",
    badge: "Para fraccionamientos y condominios · Control de Acceso, Cobranza y App Residentes",
    headline:
      "Reduce la morosidad y automatiza caseta, rondines y cobranza por WhatsApp — sin cobrar por vivienda",
    subheadline:
      "Resultado: menos morosidad, caseta ágil y rondines con evidencia, sin que el costo crezca con cada vivienda. Implementación llave en mano en 7 días de un sistema de operación residencial y de condominios: cuotas y cobranza, pases QR y lectura automática de placas, auditoría de rondines y cámaras, lectura de medidores y evidencias por foto, y pases, recordatorios y avisos por WhatsApp. Sin cobrar por casa, lote o departamento en la licencia base.",
    painPoints: [
      "Filas de visitantes en caseta por llamadas manuales del guardia a cada casa.",
      "Alta morosidad en cuotas por falta de recordatorios automáticos y pagos en línea.",
      "Reportes de fallas y rondines de vigilancia sin evidencia ni seguimiento real.",
    ],
    deliverables: [
      {
        title: "Padrón, cuotas, pases QR y mantenimiento en una sola operación",
        detail: "Gestión de lotes y residentes, cobranza, pases QR, rondines y tickets de mantenimiento, con $0 por vivienda.",
      },
      {
        title: "Placas, cámaras y medidores con visión IA",
        detail: "Lee placas automáticamente, audita rondines y cámaras, y lee medidores y evidencias desde una foto.",
      },
      {
        title: "Pases, recordatorios y avisos por WhatsApp, para uno o varios conjuntos",
        detail: "Envía pases de visita, recordatorios de cuotas y avisos operativos por WhatsApp; escalable a varios conjuntos.",
      },
    ],
    pilotOffer:
      "Piloto Residencial: Implementación inicial para 1 fraccionamiento o clúster.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de PrivadaControl 360 y me interesa una demo.",
    setupPrice: 16000,
    monthlyPrice: 5500,
    planDetail:
      "Desde el paquete Operación Residencial Core: padrón, cuotas y cobranza, pases QR, rondines y tickets, con avisos por WhatsApp. $0 por vivienda.",
    perUnitNote: "$0 por vivienda",
    aiModules: [
      { name: "Gestión de lotes, residentes, cuotas y cobranza" },
      { name: "Pases QR, rondines y tickets de mantenimiento" },
      { name: "Lectura automática de placas" },
      { name: "Videovigilancia y auditoría de rondines" },
      { name: "Lectura de medidores y evidencias por foto" },
      { name: "Pases, recordatorios y avisos por WhatsApp" },
    ],
    packages: PACKAGES_RESIDENCIALES,
    bonuses: [
      {
        name: "Carga inicial de padrón y reglas de cobranza y acceso",
        value: 4500,
        detail: "Dejamos tu padrón de residentes y tus reglas de cuotas, recargos y acceso listos para operar.",
      },
      {
        name: "Configuración de avisos por WhatsApp y módulos acordados",
        value: 4000,
        detail: "Plantillas de pases, recordatorios y avisos, más la activación de los módulos del alcance.",
      },
      {
        name: "Capacitación a administración y caseta + revisión Día 7 y Día 14",
        value: 3500,
        detail: "Entrenamos a tu equipo y ajustamos el flujo con la operación real del conjunto.",
      },
    ],
    guaranteeName: GUARANTEE_NAME,
    guaranteeText:
      "Si en los primeros 15 días de operación el sistema no queda activo con tu padrón, cuotas/avisos y flujo de caseta/operación conforme al alcance acordado, te devolvemos el 100% de tu depósito de compromiso de $3,500 MXN. El plazo se pausa si faltan padrones, reglas aprobadas, accesos o condiciones de red/cámaras a cargo del cliente.",
    transferredProof:
      "Mapeamos el flujo de acceso y cobranza como un proceso con tiempos de ciclo y puntos de falla: medimos tiempo de espera en caseta y porcentaje de cuotas pagadas a tiempo antes y después del piloto.",
    faqs: [
      packagesFaq(
        PACKAGES_RESIDENCIALES,
        DEPOSIT_AMOUNT,
        "depósito de compromiso",
        "el sistema no queda activo con tu padrón, cuotas/avisos y flujo de caseta/operación conforme al alcance acordado"
      ),
      CFDI_FAQ,
      {
        question: "¿Cómo se envían los avisos y pases por WhatsApp?",
        answer:
          "Desde un número de la administración conectado a WhatsApp. Recomendamos un número dedicado y enviar solo a residentes registrados en el padrón; en el diagnóstico definimos el flujo y los límites de envío, porque WhatsApp puede restringir números con envíos masivos.",
      },
      {
        question: "¿Qué necesito para la lectura de placas y los rondines con cámaras?",
        answer:
          "Cámaras con acceso por red y condiciones de conectividad adecuadas en caseta. Revisamos tu infraestructura en el diagnóstico y definimos el alcance; sin esos requisitos, el paquete Core opera sin visión IA.",
      },
    ],
    depositAmount: DEPOSIT_AMOUNT,
    depositCreditedToSetup: true,
    primaryCta: "whatsapp",
    painCost: {
      amount: "≈ $180,000 MXN/año en cartera vencida",
      basis: "en 100 casas con cuota de $1,000 al mes y 15% de morosidad",
    },
    cardHook: "$0 por vivienda: menos morosidad, caseta ágil y rondines con evidencia",
    beforeAfter: {
      before: [
        "Filas en caseta: el guardia llama a cada casa para autorizar visitas.",
        "La cobranza depende de recordatorios manuales y pagos en efectivo.",
        "Placas, rondines y medidores se registran a mano, sin evidencia.",
      ],
      after: [
        "Pases QR y lectura automática de placas para entrar sin llamadas.",
        "Cuotas, recargos y recordatorios automáticos por WhatsApp.",
        "Rondines, cámaras y medidores auditados con evidencia por foto.",
      ],
    },
  },
};
