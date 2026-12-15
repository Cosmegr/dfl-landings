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
    seatsNote: "Hasta 10 asientos incluidos · $0 por usuario extra",
    idealFor: "Clínicas, despachos, inmobiliarias y negocios con alto flujo en WhatsApp.",
    features: [
      "Inbox unificado en 3 paneles",
      "Agentes de IA 24/7 con tu base de conocimiento (RAG)",
      "Notas de voz (Whisper) y comprobantes por foto (Qwen2.5-VL)",
      "Follow-up adaptativo y radar de riesgo",
      "Implementación Done-For-You en 7 días",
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
      "Agente investigador de prospectos (browser-use)",
      "Confirmación y seguimiento por voz (LiveKit)",
      "Conectores MCP",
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
      "Instancia multi-tenant con marca propia",
      "Aislamiento RLS por organización",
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
      "Captura asistida de carta e insumos (Qwen2.5-VL)",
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
      "Rutas para repartidores propios (VROOM)",
      "Pronóstico de demanda (Statsforecast / Prophet)",
      "Transcripción de audios y apoyo de voz (Whisper)",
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
      "Entorno multi-sucursal / multi-tenant con marca propia",
      "Control independiente por unidad",
      "Esquema para múltiples sedes o revendedores",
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
      "Lectura de placas (YOLO11 + PaddleOCR)",
      "Auditoría de cámaras y rondines (Frigate)",
      "Lectura de medidores y evidencias por foto (Qwen2.5-VL), según alcance",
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
      "Entorno multi-tenant con marca propia",
      "Administración centralizada de múltiples conjuntos",
      "Esquema escalable sin regalía por lote o departamento",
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
    seatsNote: "$0 de licencia por asiento · según cuotas del plan",
    idealFor:
      "Constructoras y despachos que quieren acelerar presupuestos y auditar partidas.",
    features: [
      "Despliegue Done-For-You en 7 días",
      "Takeoff desde PDF, CAD y BIM",
      "Cruce semántico de conceptos (BGE-M3)",
      "Auditoría de presupuestos",
      "Control 4D / 5D",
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
      "Agentes colaborativos para licitaciones y bases (CrewAI)",
      "Extracción avanzada (Surya / Docling)",
      "Esquema híbrido con resguardo local de precios unitarios",
    ],
  },
  {
    id: "multi",
    name: "Multi-Proyecto / Marca Blanca",
    tagline: "Desarrolladoras, Grupos y Consultoras",
    setup: 39000,
    monthly: 9500,
    idealFor:
      "Desarrolladoras, grupos y consultoras con varias obras o clientes.",
    features: [
      "Aislamiento multi-tenant por organización o proyecto",
      "Cuotas de cómputo configurables",
      "Control de costos",
      "Marca blanca para múltiples obras o clientes",
    ],
  },
];

const GPS_AI_MODULES: NicheConfig["aiModules"] = [
  { name: "Compatibilidad con +200 protocolos y +2,000 modelos GPS" },
  { name: "Detección de anomalías de combustible", tech: "Chronos / Granite-TTM" },
  { name: "Rutas, ETA y elevación", tech: "OSRM / Valhalla" },
  { name: "Mapas hexagonales de ralentí y paradas", tech: "Uber H3" },
  { name: "Transcripción de audios", tech: "Whisper" },
  { name: "Copilot por WhatsApp", tech: "MCP" },
  { name: "Alertas por WhatsApp", tech: "Evolution API / WPPConnect" },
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
    "Despliegue Done-For-You en 7 días",
    "Conexión de equipos compatibles",
    "Geocercas y alertas por WhatsApp (Evolution API / WPPConnect)",
    "Mapas de calor H3",
    "Rutas y ETA (OSRM / Valhalla)",
  ],
};

const PKG_GPS_AI: PricePackage = {
  id: "telemetry_ai",
  name: "Telemetría IA Combustible + Copilot",
  tagline: "Anomalías, Copilot y voz",
  setup: 23500,
  monthly: 7200,
  idealFor:
    "Flotillas que quieren detectar anomalías de combustible y consultar su operación por WhatsApp.",
  features: [
    "Todo lo de Flota Directa",
    "Series de tiempo de combustible (Chronos / Granite-TTM)",
    "Copilot de tráfico en WhatsApp vía MCP",
    "Transcripción de audios (Whisper)",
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
    "Instancia marca blanca con dominio e identidad",
    "Subcuentas de clientes",
    "Migración controlada por lotes",
    "Alertas y Copilot por WhatsApp",
    "$0 de regalía mensual por vehículo",
  ],
};

const GPS_BONUSES: NonNullable<NicheConfig["bonuses"]> = [
  {
    name: "Validación de protocolos, geocercas y corredores",
    value: 4500,
    detail: "Verificamos que tus equipos reporten bien y dejamos definidos geocercas y corredores operativos.",
  },
  {
    name: "Configuración de alertas WhatsApp y módulos IA/MCP",
    value: 4000,
    detail: "Activamos alertas, Copilot y los módulos de IA del alcance acordado.",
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
    shortName: "CRM Conversacional + IA (DeskcommCRM)",
    badge: "Para empresas B2B y agencias · Ventas por WhatsApp y API Oficial",
    headline:
      "El único CRM en WhatsApp que escucha notas de voz, valida comprobantes SPEI por foto, investiga al prospecto y agenda citas 24/7 — con $0 de renta por usuario",
    subheadline:
      "Resultado: ningún lead se enfría y tu equipo solo atiende prospectos listos para cerrar. Implementación Done-For-You en 7 días, cero fricción operativa para tu equipo y propiedad total de tus datos, sobre Supabase (RLS + pgvector), servidor MCP interno, WAHA Plus / Meta Cloud API y Vercel AI SDK.",
    painPoints: [
      "Prospectos que escriben fuera de horario y se pierden por tardar en responder.",
      "Vendedores saturados contestando preguntas repetitivas sin visibilidad de embudo.",
      "Rentas mensuales por asiento o volumen de contactos que castigan tu crecimiento.",
    ],
    deliverables: [
      {
        title: "Escucha notas de voz y lee comprobantes por foto",
        detail: "Transcribe audios largos de prospectos (Whisper) y lee comprobantes SPEI, documentos y fotos por chat (Qwen2.5-VL).",
      },
      {
        title: "Responde con tu información real (RAG con re-ranking)",
        detail: "BGE-M3 + bge-reranker-v2-m3 para contestar con base en tus precios y políticas reales, y escalar a un humano cuando no las tiene.",
      },
      {
        title: "Investiga, da seguimiento y agenda 24/7",
        detail: "Agente investigador de prospectos (browser-use), confirmación por voz (LiveKit), follow-up adaptativo y radar de riesgo.",
      },
    ],
    pilotOffer:
      "Programa Caso de Estudio: 3 lugares este mes con implementación llave en mano.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de CRM con IA y quiero información sobre el piloto.",
    setupPrice: 14500,
    monthlyPrice: 4900,
    planDetail:
      "Desde el paquete Core B2B: sistema operativo llave en mano con hasta 10 asientos incluidos y $0 por usuario extra.",
    perUnitNote: "$0 por usuario extra",
    aiModules: [
      { name: "Transcripción de notas de voz", tech: "Whisper" },
      { name: "Lectura de comprobantes SPEI y documentos por foto", tech: "Qwen2.5-VL" },
      { name: "RAG con re-ranking", tech: "BGE-M3 + bge-reranker-v2-m3" },
      { name: "Agente investigador de prospectos", tech: "browser-use" },
      { name: "Confirmación y seguimiento por voz", tech: "LiveKit" },
      { name: "Follow-up adaptativo y radar de riesgo" },
      { name: "Conectores y servidor MCP interno", tech: "MCP" },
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
        question: "¿Usan la API oficial de WhatsApp o puedo conservar mi número actual?",
        answer:
          "Podemos conectarte por Meta Cloud API (la vía oficial, recomendada para operación a escala) o por WAHA Plus. En el diagnóstico definimos cuál conviene según tu volumen y te acompañamos en la conexión de tu número para no perder el historial operativo.",
      },
      {
        question: "¿La IA puede responder algo incorrecto a un cliente?",
        answer:
          "La IA responde con tu base de conocimiento y escala a una persona cuando la pregunta sale de ese alcance. Desde el inbox ves cada intervención y puedes tomar la conversación en cualquier momento. Además, incluimos una auditoría de tu base de conocimiento antes de operar.",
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
    shortName: "Pedidos QR, POS y Cocina para Restaurantes",
    badge: "Para restaurantes y cafeterías · Operación Gastronómica Omnicanal",
    headline:
      "Recupera el 30% de comisión de las apps, automatiza pedidos con IA y entrega facturas CFDI 4.0 con un escaneo QR",
    subheadline:
      "Resultado: un canal propio que frena las comisiones y ordena tu salón y tu cocina. Implementación Done-For-You en 7 días: pedidos QR colaborativos en mesa, POS, comandas térmicas y canal propio sin comisión por pedido, con visión (Qwen2.5-VL) para tu carta y tus facturas de insumos, pronóstico de demanda (Statsforecast / Prophet), rutas de reparto (VROOM) y voz (Whisper + Kokoro-82M / F5-TTS / Parler-TTS). La instancia es tuya.",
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
        detail: "Qwen2.5-VL digitaliza tu carta y tus facturas de insumos; el comensal factura escaneando un QR.",
      },
      {
        title: "Pronóstico, rutas y voz con IA",
        detail: "Statsforecast / Prophet para demanda, VROOM para reparto propio y Whisper + Kokoro-82M / F5-TTS / Parler-TTS para atención por audio.",
      },
    ],
    pilotOffer:
      "Programa Caso de Estudio: 3 restaurantes piloto este mes con configuración completa.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página para Restaurantes y me interesa conocer el piloto.",
    setupPrice: 12000,
    monthlyPrice: 4500,
    planDetail:
      "Desde el paquete Operación Directa y Salón: QR colaborativo, POS, comandas térmicas, lealtad y captura asistida de carta e insumos. 0% de comisión por pedido.",
    perUnitNote: "0% de comisión por pedido",
    aiModules: [
      { name: "Pedidos QR colaborativos, POS y comandas térmicas" },
      { name: "Digitalización de carta y facturas de insumos por foto", tech: "Qwen2.5-VL" },
      { name: "Autofacturación CFDI 4.0 por QR" },
      { name: "Pronóstico de demanda", tech: "Statsforecast / Prophet" },
      { name: "Optimización de rutas de reparto propio", tech: "VROOM" },
      { name: "Comprensión y atención por audio y voz", tech: "Whisper + Kokoro-82M / F5-TTS / Parler-TTS" },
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
        "Carta y facturas por foto (Qwen2.5-VL) y autofacturación CFDI 4.0 por QR.",
        "Pronóstico de demanda y rutas optimizadas para tu reparto propio.",
      ],
    },
  },
  construccion: {
    slug: "construccion",
    shortName: "Presupuestos de Obra, BIM y Costos con IA",
    badge: "Para constructoras y despachos · Ingeniería de Costos 4D / 5D",
    headline:
      "De planos PDF/BIM y bases de licitación a presupuesto y explosión de insumos con control local — sin licencias por usuario",
    subheadline:
      "Resultado: presupuestos más rápidos y auditados, sin que el costo crezca con cada ingeniero. Implementación Done-For-You en 7 días de un Sistema de Ingeniería de Costos, Takeoff y Licitaciones Multi-Proyecto: extracción asistida desde PDF/CAD/BIM (Surya, Docling, PaddleOCR, YOLOv11, IfcOpenShell / ThatOpen), cruce semántico de conceptos (BGE-M3 + Qdrant/LanceDB), agentes de apoyo para licitaciones (CrewAI), control 4D/5D, aislamiento multi-tenant por organización y opción híbrida para mantener precios unitarios en entorno local o privado. Sin licencias por asiento.",
    painPoints: [
      "Semanas invertidas cuantificando volúmenes y áreas a mano desde planos PDF o DWG.",
      "Presupuestos con partidas duplicadas, precios en cero o sobrecostos detectados tarde.",
      "Licencias anuales costosas por cada ingeniero de costos o residente de obra.",
    ],
    deliverables: [
      {
        title: "De planos, tablas y documentos a cantidades, con auditoría BIM",
        detail: "Surya, Docling, PaddleOCR y YOLOv11 sobre PDF y CAD; IfcOpenShell / ThatOpen para auditar BIM/IFC.",
      },
      {
        title: "Cruce semántico y auditoría de presupuestos",
        detail: "BGE-M3 + Qdrant/LanceDB para emparejar conceptos y detectar faltantes, duplicados y precios en cero.",
      },
      {
        title: "Licitaciones con agentes, control 4D/5D y resguardo local",
        detail: "CrewAI para apoyo en licitaciones, control 4D/5D, aislamiento multi-tenant y precios unitarios en entorno local o híbrido.",
      },
    ],
    pilotOffer:
      "Piloto Constructoras: Diagnóstico de flujo de presupuestos e implementación inicial.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de Construcción y Costos y quiero agendar un diagnóstico.",
    setupPrice: 18500,
    monthlyPrice: 6900,
    planDetail:
      "Desde el paquete Implementación Core Obra & Costos: takeoff desde PDF/CAD/BIM, cruce semántico, auditoría de presupuestos y control 4D/5D. $0 de licencia por asiento según cuotas del plan.",
    perUnitNote: "$0 de licencia por asiento",
    aiModules: [
      { name: "Extracción de planos, tablas y documentos", tech: "Surya · Docling · PaddleOCR · YOLOv11" },
      { name: "Auditoría BIM / IFC", tech: "IfcOpenShell / ThatOpen" },
      { name: "Cruce semántico de conceptos", tech: "BGE-M3 + Qdrant / LanceDB" },
      { name: "Auditoría de presupuestos: faltantes, duplicados y precios en cero" },
      { name: "Agentes colaborativos para licitaciones", tech: "CrewAI" },
      { name: "Control 4D / 5D y aislamiento multi-tenant" },
      { name: "Resguardo local / híbrido de precios unitarios" },
    ],
    packages: PACKAGES_CONSTRUCCION,
    bonuses: [
      {
        name: "Carga inicial de catálogo y reglas de auditoría",
        value: 5000,
        detail: "Importamos tu catálogo de conceptos e insumos y dejamos configuradas las reglas de auditoría.",
      },
      {
        name: "Configuración de flujo takeoff / licitación",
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
          "Modelos BIM (IFC), dibujos CAD y planos PDF con escala. Si trabajas en Revit, lo revisamos en el diagnóstico para definir el flujo de exportación. Revisamos una muestra de tus planos para confirmar cómo se extraen las cantidades.",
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
    cardHook: "$0 de licencia por asiento: de planos y licitaciones a presupuesto auditado",
    beforeAfter: {
      before: [
        "Cuantificación manual desde PDF o DWG durante semanas.",
        "Presupuestos con partidas duplicadas, faltantes y precios en cero detectados tarde.",
        "Licitaciones armadas a mano y precios unitarios dispersos en archivos sueltos.",
      ],
      after: [
        "Extracción asistida desde PDF, CAD y BIM/IFC.",
        "Cruce semántico de conceptos y auditoría de faltantes, duplicados y precios en cero.",
        "Agentes de apoyo para licitaciones y precios unitarios en entorno local o híbrido.",
      ],
    },
  },
  "gps-flotas": {
    slug: "gps-flotas",
    shortName: "Rastreo GPS y Telemetría para Flotillas",
    badge: "Para flotillas de 15+ unidades · Control de Flotilla Propia",
    headline:
      "Detecta anomalías de combustible, controla rutas y consulta tu flota por WhatsApp — sin regalías mensuales por vehículo",
    subheadline:
      "Resultado: menos combustible perdido, rutas bajo control y tu flota a una pregunta de distancia en WhatsApp. Implementación Done-For-You en 7 días de un Sistema de Control de Combustible, Seguridad en Ruta y Telemetría con IA sobre +200 protocolos y +2,000 modelos GPS: detección de anomalías de combustible (Chronos / Granite-TTM), rutas, ETA y elevación (OSRM / Valhalla), mapas hexagonales de ralentí y paradas (Uber H3), transcripción de audios (Whisper) y Copilot por WhatsApp vía MCP. $0 de regalía mensual por vehículo y control total de tu instancia.",
    painPoints: [
      "Desvíos de ruta y uso no autorizado de unidades que detectas días después.",
      "Consumo de combustible que no cuadra y sin datos para saber dónde se pierde.",
      "Reportes de operación armados a mano y alertas que llegan tarde o no llegan.",
    ],
    deliverables: [
      {
        title: "Anomalías de combustible y telemetría con IA",
        detail: "Chronos / Granite-TTM sobre series de tiempo de combustible, con mapas de ralentí y paradas en H3.",
      },
      {
        title: "Rutas, ETA y seguridad en ruta",
        detail: "OSRM / Valhalla para rutas, ETA y elevación; geocercas y alertas operativas por WhatsApp.",
      },
      {
        title: "Copilot por WhatsApp (MCP) y notas de voz",
        detail: "Consulta tu flota por WhatsApp conectado vía MCP y transcribe audios con Whisper.",
      },
    ],
    pilotOffer:
      "Piloto Flotillas: Unidades de prueba operando en 15 días, con depósito 100% reembolsable.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de Rastreo de Flotillas y quiero información sobre el piloto.",
    setupPrice: 14500,
    monthlyPrice: 4900,
    planDetail:
      "Desde Flota Directa: conexión de equipos compatibles, geocercas, alertas por WhatsApp, mapas H3 y rutas/ETA. $0 de regalía por vehículo.",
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
          "La plataforma es compatible con más de 200 protocolos y más de 2,000 modelos, incluyendo Teltonika, Queclink, Coban, Concox y Suntech. En el diagnóstico confirmamos el modelo de tus equipos y que cuenten con SIM y datos activos.",
      },
      {
        question: "¿Quién recibe las alertas y qué es el Copilot?",
        answer:
          "Las personas que definas: operaciones, supervisión o dueños. Las alertas salen por WhatsApp mediante Evolution API / WPPConnect (recomendamos un número dedicado) y el Copilot te permite consultar tu flota por WhatsApp, por texto o audio.",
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
        "Detección de anomalías de combustible con series de tiempo.",
        "Copilot por WhatsApp: consultas tu flota por texto o audio.",
      ],
    },
  },
  "distribuidores-gps": {
    slug: "distribuidores-gps",
    shortName: "Plataforma de Rastreo GPS Marca Blanca para Distribuidores",
    badge: "Para distribuidores GPS · Monitoreo Satelital y Flotas",
    headline:
      "Opera tu propia plataforma de rastreo GPS marca blanca con IA y alertas por WhatsApp — sin pagar regalías por vehículo",
    subheadline:
      "Resultado: una plataforma con tu marca, con IA y alertas por WhatsApp, y un margen que no se erosiona con regalías por vehículo. Implementación Done-For-You en 7 días de un Sistema de Control de Combustible, Seguridad en Ruta y Telemetría con IA sobre +200 protocolos y +2,000 modelos GPS: detección de anomalías de combustible (Chronos / Granite-TTM), rutas, ETA y elevación (OSRM / Valhalla), mapas hexagonales de ralentí y paradas (Uber H3), transcripción de audios (Whisper) y Copilot por WhatsApp vía MCP. $0 de regalía mensual por vehículo y control total de tu instancia.",
    painPoints: [
      "Cuotas mensuales por unidad que reducen tu margen cada vez que sumas un cliente flotillero.",
      "Dependencia de un solo fabricante de hardware o plataformas lentas y obsoletas.",
      "Falta de alertas instantáneas por WhatsApp ante desvíos de ruta, SOS o desconexión.",
    ],
    deliverables: [
      {
        title: "Instancia marca blanca con subcuentas de clientes",
        detail: "Tu dominio e identidad, subcuentas de clientes y migración controlada por lotes, sobre +200 protocolos y +2,000 modelos GPS.",
      },
      {
        title: "Combustible, rutas y mapas con IA",
        detail: "Chronos / Granite-TTM para combustible, OSRM / Valhalla para rutas y ETA, y Uber H3 para ralentí y paradas.",
      },
      {
        title: "Alertas y Copilot por WhatsApp (MCP)",
        detail: "Evolution API / WPPConnect para alertas, Copilot vía MCP y transcripción de audios con Whisper.",
      },
    ],
    pilotOffer:
      "Piloto Flotas: Migración de unidades de prueba operando en 15 días, con depósito 100% reembolsable.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página para Distribuidores GPS y quiero información sobre la plataforma marca blanca.",
    setupPrice: 32000,
    monthlyPrice: 8000,
    planDetail:
      "Plataforma marca blanca con tu dominio e identidad, subcuentas de clientes y migración por lotes. $0 de regalía mensual por vehículo.",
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
        "+200 protocolos y +2,000 modelos de GPS en un mismo servidor.",
        "Dominio, identidad y subcuentas de clientes, con alertas y Copilot por WhatsApp.",
      ],
    },
  },
  residenciales: {
    slug: "residenciales",
    shortName: "Gestión Integral de Fraccionamientos y Condominios",
    badge: "Para fraccionamientos y condominios · Control de Acceso, Cobranza y App Residentes",
    headline:
      "Reduce la morosidad y automatiza caseta, rondines y cobranza por WhatsApp — sin cobrar por vivienda",
    subheadline:
      "Resultado: menos morosidad, caseta ágil y rondines con evidencia, sin que el costo crezca con cada vivienda. Implementación Done-For-You en 7 días de un sistema de operación residencial y de condominios (Spring Boot / Spring Cloud + 4 terminales): cuotas y cobranza, pases QR y lectura automática de placas (YOLO11 + PaddleOCR), auditoría de rondines y cámaras (Frigate), lectura de medidores y evidencias por foto (Qwen2.5-VL) y pases, recordatorios y avisos por WhatsApp (Evolution API / WPPConnect). Sin cobrar por casa, lote o departamento en la licencia base.",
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
        detail: "YOLO11 + PaddleOCR para placas, Frigate para videovigilancia y rondines, y Qwen2.5-VL para medidores y evidencias por foto.",
      },
      {
        title: "Pases, recordatorios y avisos por WhatsApp, multi-tenant",
        detail: "Evolution API / WPPConnect para pases de visita, recordatorios y avisos operativos; escalable a varios conjuntos.",
      },
    ],
    pilotOffer:
      "Piloto Residencial: Implementación inicial para 1 fraccionamiento o clúster.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de Fraccionamientos y me interesa una demo.",
    setupPrice: 16000,
    monthlyPrice: 5500,
    planDetail:
      "Desde el paquete Operación Residencial Core: padrón, cuotas y cobranza, pases QR, rondines y tickets, con avisos por WhatsApp. $0 por vivienda.",
    perUnitNote: "$0 por vivienda",
    aiModules: [
      { name: "Gestión de lotes, residentes, cuotas y cobranza" },
      { name: "Pases QR, rondines y tickets de mantenimiento" },
      { name: "Lectura automática de placas", tech: "YOLO11 + PaddleOCR" },
      { name: "Videovigilancia y auditoría de rondines", tech: "Frigate" },
      { name: "Lectura de medidores y evidencias por foto", tech: "Qwen2.5-VL" },
      { name: "Pases, recordatorios y avisos por WhatsApp", tech: "Evolution API / WPPConnect" },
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
          "Mediante Evolution API / WPPConnect conectados a un número de la administración. Recomendamos un número dedicado y enviar solo a residentes registrados en el padrón; en el diagnóstico definimos el flujo y los límites de envío.",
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
