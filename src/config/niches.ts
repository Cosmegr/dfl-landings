export interface NicheFaq {
  question: string;
  answer: string;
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
  /** Mensualidad post-piloto en MXN (número, sin IVA). */
  postPilotPrice: number;
  postPilotDetail: string;
  guaranteeName: string;
  guaranteeText: string;
  transferredProof: string;
  faqs: NicheFaq[];
  /** CTA primario (esmeralda) de la vertical. */
  primaryCta: "whatsapp" | "cal";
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
    detail: "Tu equipo opera con datos reales mientras medimos contra la línea base y ajustamos.",
  },
] as const;

export const WHATSAPP_NUMBER = "5212215827082";
export const CAL_DIAGNOSTIC_URL =
  "https://cal.com/cosme-gonzalo-garcia-rios-pwfmvr/diagnostico";

/** Setup durante el piloto (MXN). */
export const PILOT_SETUP_FEE = 0;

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

function priceFaq(price: number): NicheFaq {
  return {
    question: "¿Cuánto cuesta cuando termina el piloto?",
    answer: `Setup $0 durante el piloto. Al terminar, la mensualidad es de ${formatMxn(
      price
    )} MXN + IVA, sin cobros por usuario. Antes de cobrar la primera mensualidad revisamos juntos los resultados del piloto y decides si continúas.`,
  };
}

export const NICHES: Record<string, NicheConfig> = {
  "crm-ia": {
    slug: "crm-ia",
    shortName: "CRM Conversacional + IA (DeskcommCRM)",
    badge: "Para empresas B2B y agencias · Ventas por WhatsApp y API Oficial",
    headline:
      "Responde, califica y agenda cada lead de WhatsApp en menos de 60 segundos, 24/7 — sin pagar cuotas por usuario",
    subheadline:
      "Sistema operacional de ventas con agentes de IA que atienden, califican, etiquetan, mueven tu embudo y dan seguimiento automático antes de que se enfríe el lead.",
    painPoints: [
      "Prospectos que escriben fuera de horario y se pierden por tardar en responder.",
      "Vendedores saturados contestando preguntas repetitivas sin visibilidad de embudo.",
      "Rentas mensuales por asiento o volumen de contactos que castigan tu crecimiento.",
    ],
    deliverables: [
      {
        title: "Agentes de IA Operativos 24/7",
        detail: "Atienden con base de conocimiento propia, califican y agendan directo en tu calendario.",
      },
      {
        title: "Follow-up Adaptativo y Radar de Riesgo",
        detail: "Retoma conversaciones enfriadas y alerta oportunidades abiertas antes de perderlas.",
      },
      {
        title: "Inbox Unificado en 3 Paneles",
        detail: "Chat de WhatsApp, intervención de IA y contexto 360 del cliente en una sola pantalla.",
      },
    ],
    pilotOffer:
      "Programa Caso de Estudio: 3 lugares este mes con implementación llave en mano.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de CRM con IA y quiero información sobre el piloto.",
    postPilotPrice: 3500,
    postPilotDetail:
      "Usuarios ilimitados en el inbox, agentes de IA, follow-up automático y soporte de configuración. Sin cobro por asiento ni por contacto.",
    guaranteeName: "Garantía de Primera Respuesta",
    guaranteeText:
      "Si al cierre del piloto tus prospectos no están recibiendo respuesta automática en WhatsApp dentro de horario y fuera de él, no pagas la primera mensualidad.",
    transferredProof:
      "Aplicamos a tu embudo de WhatsApp la misma disciplina de mapeo de flujo de valor y control de procesos que se usa en operaciones industriales: medimos tiempo de primera respuesta y tasa de agenda antes y después del piloto, con la línea base documentada desde el día uno.",
    faqs: [
      priceFaq(3500),
      CFDI_FAQ,
      {
        question: "¿Necesito la API oficial de WhatsApp o puedo usar mi número actual?",
        answer:
          "Trabajamos con la API oficial de WhatsApp Business. Durante el piloto te acompañamos en la verificación y la migración de tu número para que no pierdas el historial operativo.",
      },
      {
        question: "¿La IA puede responder algo incorrecto a un cliente?",
        answer:
          "La IA responde solo con tu base de conocimiento y escala a un humano cuando la pregunta sale de ese alcance. Desde el inbox ves cada intervención y puedes tomar la conversación en cualquier momento.",
      },
    ],
    primaryCta: "cal",
    painCost: {
      amount: "≈ $60,000 MXN/mes en ventas perdidas",
      basis: "si se enfrían 10 leads al mes con ticket promedio de $6,000",
    },
    cardHook: "< 60 seg de respuesta, 24/7",
    beforeAfter: {
      before: [
        "Los leads que escriben fuera de horario esperan hasta el día siguiente.",
        "Los vendedores responden a mano las mismas preguntas todos los días.",
        "El seguimiento depende de la memoria de cada vendedor.",
      ],
      after: [
        "Respuesta automática 24/7 con tu propia base de conocimiento.",
        "La IA califica y agenda; tu equipo atiende solo leads listos para cerrar.",
        "Follow-up automático y radar de oportunidades en riesgo.",
      ],
    },
  },
  restaurantes: {
    slug: "restaurantes",
    shortName: "Pedidos QR, POS y Cocina para Restaurantes",
    badge: "Para restaurantes y cafeterías · Operación Gastronómica Omnicanal",
    headline:
      "Recupera el 25–35% de tu venta que hoy se va en comisiones de apps: pedidos QR en mesa, POS y domicilio sin intermediarios",
    subheadline:
      "Unifica pedidos en mesa (QR), mostrador (POS), para llevar y domicilio en un solo tablero con impresión térmica automática y programa de lealtad.",
    painPoints: [
      "Meseros saturados en horas pico que retrasan comandas y el cierre de cuenta.",
      "Errores de captura entre salón y cocina que generan mermas y quejas.",
      "Falta de un sistema de puntos o monedero para hacer regresar a tus clientes.",
    ],
    deliverables: [
      {
        title: "Pedido Colaborativo por QR en Mesa",
        detail: "Varios comensales agregan platillos al mismo carrito desde su celular sin esperar mesero.",
      },
      {
        title: "POS e Impresión Térmica en Cocina",
        detail: "Comandas automáticas a cocina o barra con variantes (tamaño, extras, temperatura).",
      },
      {
        title: "Cupones, Puntos y Multi-Sucursal",
        detail: "Programa de lealtad propio y control independiente de precios e inventarios por sucursal.",
      },
    ],
    pilotOffer:
      "Programa Caso de Estudio: 3 restaurantes piloto este mes con configuración completa.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página para Restaurantes y me interesa conocer el piloto.",
    postPilotPrice: 2900,
    postPilotDetail:
      "Por sucursal: menú QR, POS, comandas a cocina y barra, y programa de lealtad. Sin comisión por pedido.",
    guaranteeName: "Garantía de Servicio Funcionando",
    guaranteeText:
      "Si al cierre del piloto tus mesas no están pidiendo por QR y las comandas no llegan impresas a cocina, no pagas la primera mensualidad.",
    transferredProof:
      "Tratamos tu salón y tu cocina como una línea de producción: medimos tiempo de comanda a mesa y errores de captura antes del piloto, eliminamos pasos que no agregan valor y dejamos el estándar documentado para cada turno.",
    faqs: [
      priceFaq(2900),
      CFDI_FAQ,
      {
        question: "¿Funciona con mis impresoras térmicas actuales?",
        answer:
          "En la mayoría de los casos sí. En el diagnóstico revisamos modelo y conexión de tus impresoras de cocina y barra; si alguna no es compatible te lo decimos antes de iniciar el piloto.",
      },
      {
        question: "¿Mis comensales tienen que descargar una app?",
        answer:
          "No. Escanean el QR de la mesa y piden desde el navegador de su celular. Varios comensales pueden agregar platillos al mismo pedido.",
      },
    ],
    primaryCta: "whatsapp",
    painCost: {
      amount: "≈ $50,000 MXN/mes perdidos en comisiones",
      basis: "si vendes $200,000 al mes por apps de delivery con 25% de comisión",
    },
    cardHook: "25–35% de tu venta recuperada de comisiones de apps",
    beforeAfter: {
      before: [
        "Los pedidos a domicilio dependen de apps que cobran comisión.",
        "El mesero toma la orden y la lleva a cocina a mano.",
        "No hay registro de clientes frecuentes ni programa de lealtad.",
      ],
      after: [
        "Pedidos QR, mostrador y domicilio en tu propio canal.",
        "La comanda se imprime en cocina o barra al confirmar el pedido.",
        "Puntos, monedero y cupones propios por sucursal.",
      ],
    },
  },
  construccion: {
    slug: "construccion",
    shortName: "Presupuestos de Obra, BIM y Costos con IA",
    badge: "Para constructoras y despachos · Ingeniería de Costos 4D / 5D",
    headline:
      "Genera catálogos de conceptos y cuantificaciones desde planos PDF, CAD y BIM en minutos, no en semanas",
    subheadline:
      "Centraliza cuantificación (takeoff) desde Revit, AutoCAD y PDF, armado de presupuestos con precios unitarios, programación 4D y control financiero de obra en 5D.",
    painPoints: [
      "Semanas invertidas cuantificando volúmenes y áreas a mano desde planos PDF o DWG.",
      "Presupuestos con partidas duplicadas, precios en cero o sobrecostos detectados tarde.",
      "Licencias anuales costosas por cada ingeniero de costos o residente de obra.",
    ],
    deliverables: [
      {
        title: "Takeoff Asistido por IA (BIM, CAD y PDF)",
        detail: "Extrae áreas, longitudes y volúmenes desde RVT, IFC, DWG y planos PDF con escala.",
      },
      {
        title: "Catálogo de Conceptos y Precios Unitarios",
        detail: "Recetas de insumos, cálculo de indirectos/utilidad y auditoría normativa tipo semáforo.",
      },
      {
        title: "Control de Obra 4D / 5D y Licitaciones",
        detail: "Avance físico-financiero, estimaciones, bitácora diaria y simulador de escenarios.",
      },
    ],
    pilotOffer:
      "Piloto Constructoras: Diagnóstico de flujo de presupuestos e implementación inicial.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de Construcción y Costos y quiero agendar un diagnóstico.",
    postPilotPrice: 4500,
    postPilotDetail:
      "Por empresa: takeoff asistido, catálogo de conceptos con precios unitarios y control 4D/5D. Sin licencia por ingeniero.",
    guaranteeName: "Garantía de Primer Presupuesto",
    guaranteeText:
      "Si al cierre del piloto no generaste en la plataforma un presupuesto real a partir de tus propios planos, no pagas la primera mensualidad.",
    transferredProof:
      "Llevamos a la ingeniería de costos las herramientas de control estadístico y análisis de causa raíz de la manufactura: medimos horas de cuantificación por proyecto antes del piloto y auditamos el catálogo para detectar duplicados y precios en cero.",
    faqs: [
      priceFaq(4500),
      CFDI_FAQ,
      {
        question: "¿Qué formatos de planos acepta?",
        answer:
          "Modelos RVT e IFC, dibujos DWG y planos PDF con escala. En el diagnóstico revisamos una muestra de tus planos para confirmar cómo se extraen las cantidades.",
      },
      {
        question: "¿Puedo importar mi catálogo y mis precios actuales?",
        answer:
          "Sí. Durante el piloto importamos tu catálogo de conceptos e insumos existente para que no empieces desde cero.",
      },
    ],
    primaryCta: "cal",
    painCost: {
      amount: "≈ $36,000 MXN por presupuesto en horas de cuantificación",
      basis: "con 80 horas de ingeniero de costos a $450/hora",
    },
    cardHook: "80 horas de cuantificación manual convertidas en minutos",
    beforeAfter: {
      before: [
        "Cuantificación manual desde PDF o DWG durante semanas.",
        "Catálogos en hojas de cálculo con partidas duplicadas y precios en cero.",
        "Avance físico y financiero en reportes separados.",
      ],
      after: [
        "Takeoff asistido desde RVT, IFC, DWG y PDF con escala.",
        "Catálogo con precios unitarios y auditoría tipo semáforo.",
        "Control 4D/5D, estimaciones y bitácora en un solo lugar.",
      ],
    },
  },
  "gps-flotas": {
    slug: "gps-flotas",
    shortName: "Rastreo GPS y Telemetría para Flotillas",
    badge: "Para flotillas de 15+ unidades · Control de Flotilla Propia",
    headline:
      "Detecta ordeña de combustible y desvíos de ruta al minuto — sin pagar regalías mensuales por vehículo",
    subheadline:
      "Monitoreo en tiempo real de tus unidades, geocercas inteligentes, telemetría OBD-II, reproducción de rutas y reportes automáticos para tu equipo de operaciones.",
    painPoints: [
      "Desvíos de ruta y uso no autorizado de unidades que detectas días después.",
      "Consumo de combustible que no cuadra y sin datos para saber dónde se pierde.",
      "Reportes de operación armados a mano y alertas que llegan tarde o no llegan.",
    ],
    deliverables: [
      {
        title: "Monitoreo en Vivo y Reproducción de Rutas",
        detail: "Posición de cada unidad en tiempo real, historial de recorridos y paradas por día.",
      },
      {
        title: "Telemetría de Combustible y Corte Remoto",
        detail: "Sensores OBD-II, nivel de combustible, comportamiento de manejo y paro de motor.",
      },
      {
        title: "Alertas por WhatsApp y Reportes Automáticos",
        detail: "Desvíos, SOS, excesos de velocidad y desconexión notificados al instante.",
      },
    ],
    pilotOffer:
      "Piloto Flotillas: Unidades de prueba configuradas con Setup $0 durante el piloto.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de Rastreo de Flotillas y quiero información sobre el piloto.",
    postPilotPrice: 3800,
    postPilotDetail:
      "Plataforma de monitoreo, geocercas, telemetría, alertas por WhatsApp y reportes para tu flotilla.",
    guaranteeName: "Garantía de Visibilidad Total",
    guaranteeText:
      "Si al cierre del piloto tus unidades de prueba no están reportando posición y alertas por WhatsApp, no pagas la primera mensualidad.",
    transferredProof:
      "Aplicamos a tu flotilla el mismo enfoque de reducción de variación de los procesos industriales: establecemos la línea base de kilómetros, horas de motor y eventos fuera de ruta, y medimos el cambio durante el piloto.",
    faqs: [
      priceFaq(3800),
      CFDI_FAQ,
      {
        question: "¿Funciona con los GPS que ya tengo instalados?",
        answer:
          "La plataforma es compatible con más de 2,000 modelos, incluyendo Teltonika, Queclink, Coban, Concox y Suntech. En el diagnóstico confirmamos el modelo de tus equipos.",
      },
      {
        question: "¿Quién recibe las alertas?",
        answer:
          "Las personas que definas: operaciones, supervisión o dueños. Cada alerta llega por WhatsApp con la unidad, el evento y la ubicación.",
      },
    ],
    primaryCta: "whatsapp",
    painCost: {
      amount: "≈ $30,000 MXN/mes en diésel no contabilizado",
      basis: "en una flotilla de 20 unidades",
    },
    cardHook: "1 minuto: alerta de ordeña de combustible o desvío de ruta",
    beforeAfter: {
      before: [
        "Los desvíos y paradas no autorizadas se descubren días después.",
        "El consumo de combustible no tiene dato por unidad.",
        "Los reportes de operación se arman a mano.",
      ],
      after: [
        "Alerta por WhatsApp al salir de una geocerca o detenerse fuera de ruta.",
        "Telemetría OBD-II y nivel de combustible por unidad.",
        "Reportes automáticos de kilómetros, paradas y horas de motor.",
      ],
    },
  },
  "distribuidores-gps": {
    slug: "distribuidores-gps",
    shortName: "Plataforma de Rastreo GPS Marca Blanca para Distribuidores",
    badge: "Para distribuidores GPS · Monitoreo Satelital y Flotas",
    headline:
      "Opera tu propia plataforma de rastreo GPS marca blanca sin pagar regalías mensuales por vehículo",
    subheadline:
      "Monitoreo en tiempo real compatible con más de 2,000 modelos GPS, corte de motor remoto, geocercas inteligentes, reproducción de rutas y alertas por WhatsApp.",
    painPoints: [
      "Cuotas mensuales por unidad que reducen tu margen cada vez que sumas un cliente flotillero.",
      "Dependencia de un solo fabricante de hardware o plataformas lentas y obsoletas.",
      "Falta de alertas instantáneas por WhatsApp ante desvíos de ruta, SOS o desconexión.",
    ],
    deliverables: [
      {
        title: "Compatible con +2,000 Equipos GPS",
        detail: "Conecta Teltonika, Queclink, Coban, Concox, Suntech y más en un mismo servidor.",
      },
      {
        title: "Geocercas, Telemetría y Corte Remoto",
        detail: "Control de combustible, sensores OBD-II, paro de motor y reproducción histórica.",
      },
      {
        title: "Portal y App Móvil Marca Blanca",
        detail: "Tu propio logotipo, dominio, subcuentas de clientes y alertas automáticas.",
      },
    ],
    pilotOffer:
      "Piloto Flotas: Migración de unidades de prueba sin costo de configuración inicial.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página para Distribuidores GPS y quiero información sobre la plataforma marca blanca.",
    postPilotPrice: 4900,
    postPilotDetail:
      "Plataforma marca blanca con tu dominio, portal, app móvil y subcuentas de clientes. Sin regalía por vehículo.",
    guaranteeName: "Garantía de Migración",
    guaranteeText:
      "Si al cierre del piloto tus unidades de prueba no están reportando en tu plataforma con tu marca, no pagas la primera mensualidad.",
    transferredProof:
      "Diseñamos la migración como un proyecto de mejora con control de riesgos: inventario de equipos por modelo, plan de corte por lotes y verificación de reporte de cada unidad antes de mover a tus clientes.",
    faqs: [
      priceFaq(4900),
      CFDI_FAQ,
      {
        question: "¿Mis clientes verán su marca o la de ustedes?",
        answer:
          "Solo la tuya: logotipo, colores, dominio y app móvil a tu nombre. Tus clientes no ven la marca Digital Force Lab.",
      },
      {
        question: "¿Puedo migrar unidades sin dejar a mis clientes sin servicio?",
        answer:
          "Sí. La migración se hace por lotes empezando con unidades de prueba, y cada lote se valida antes de mover el siguiente.",
      },
    ],
    primaryCta: "cal",
    painCost: {
      amount: "≈ $24,000 MXN/mes en regalías de plataforma",
      basis: "con 300 unidades a $80 por unidad al mes",
    },
    cardHook: "+2,000 modelos GPS compatibles, $0 de regalía por vehículo",
    beforeAfter: {
      before: [
        "Pagas regalía mensual por cada vehículo que das de alta.",
        "Dependes de un solo fabricante o de una plataforma lenta.",
        "Tus clientes ven la marca de otro proveedor.",
      ],
      after: [
        "$0 de regalía por vehículo en tu propia plataforma.",
        "Más de 2,000 modelos de GPS en un mismo servidor.",
        "Portal y app con tu logotipo, dominio y subcuentas de clientes.",
      ],
    },
  },
  residenciales: {
    slug: "residenciales",
    shortName: "Gestión Integral de Fraccionamientos y Condominios",
    badge: "Para fraccionamientos y condominios · Control de Acceso, Cobranza y App Residentes",
    headline:
      "Reduce hasta 50% la morosidad de tu fraccionamiento: cobro automático, pases QR y rondines con evidencia en una sola app",
    subheadline:
      "Conecta a administradores, guardias de caseta y residentes: pases QR para visitas, lectura de placas, estados de cuenta transparentes y órdenes de mantenimiento.",
    painPoints: [
      "Filas de visitantes en caseta por llamadas manuales del guardia a cada casa.",
      "Alta morosidad en cuotas por falta de recordatorios automáticos y pagos en línea.",
      "Reportes de fallas y rondines de vigilancia sin evidencia ni seguimiento real.",
    ],
    deliverables: [
      {
        title: "App de Residentes y Pases QR",
        detail: "Generación de invitaciones QR, consulta de estado de cuenta y pago desde el celular.",
      },
      {
        title: "App Operativa para Caseta y Vigilancia",
        detail: "Validación rápida de visitas, control de placas/vehículos y rondines con foto.",
      },
      {
        title: "Cobranza Automática y Mantenimiento",
        detail: "Cálculo de cuotas ordinarias/extraordinarias, recargos y tickets con tiempo límite.",
      },
    ],
    pilotOffer:
      "Piloto Residencial: Implementación inicial para 1 fraccionamiento o clúster.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de Fraccionamientos y me interesa una demo.",
    postPilotPrice: 3200,
    postPilotDetail:
      "Por fraccionamiento o clúster: app de residentes, app de caseta, cobranza y tickets de mantenimiento.",
    guaranteeName: "Garantía de Caseta Operando",
    guaranteeText:
      "Si al cierre del piloto la caseta no está validando visitas con pases QR desde la app, no pagas la primera mensualidad.",
    transferredProof:
      "Mapeamos el flujo de acceso y cobranza como un proceso con tiempos de ciclo y puntos de falla: medimos tiempo de espera en caseta y porcentaje de cuotas pagadas a tiempo antes y después del piloto.",
    faqs: [
      priceFaq(3200),
      CFDI_FAQ,
      {
        question: "¿Los residentes mayores podrán usar la app?",
        answer:
          "Sí. Generar un pase QR toma pocos pasos y el guardia puede seguir registrando visitas manualmente para quien lo necesite.",
      },
      {
        question: "¿Cómo se registran los pagos de cuotas?",
        answer:
          "Los residentes pagan en línea desde la app y la administración ve el estado de cuenta de cada casa actualizado, con recargos calculados según el reglamento que configures.",
      },
    ],
    primaryCta: "whatsapp",
    painCost: {
      amount: "≈ $180,000 MXN/año en cartera vencida",
      basis: "en 100 casas con cuota de $1,000 al mes y 15% de morosidad",
    },
    cardHook: "Hasta 50% menos morosidad en cuotas de mantenimiento",
    beforeAfter: {
      before: [
        "El guardia llama a cada casa para autorizar cada visita.",
        "La cobranza depende de recordatorios manuales y pagos en efectivo.",
        "Las fallas y los rondines no dejan evidencia ni seguimiento.",
      ],
      after: [
        "El residente genera un pase QR y la caseta lo valida desde la app.",
        "Cuotas, recargos y recordatorios automáticos con pago en línea.",
        "Tickets con tiempo límite y rondines con foto.",
      ],
    },
  },
};
