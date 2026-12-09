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
}

export const WHATSAPP_NUMBER = "5212215827082";
export const CAL_DIAGNOSTIC_URL =
  "https://cal.com/cosme-gonzalo-garcia-rios-pwfmvr/diagnostico";

export const NICHES: Record<string, NicheConfig> = {
  "crm-ia": {
    slug: "crm-ia",
    shortName: "CRM Conversacional + IA",
    badge: "Factor 1 · CRM + Agente IA 24/7",
    headline:
      "Convierte cada mensaje de WhatsApp e Instagram en citas calificadas 24/7 sin contratar más personal",
    subheadline:
      "Instalamos tu CRM conversacional con agente de IA entrenado en tu negocio que responde en segundos, filtra prospectos y agenda directo en tu calendario.",
    painPoints: [
      "Prospectos que escriben fuera de horario y se enfrían antes de recibir respuesta.",
      "Vendedores saturados contestando preguntas repetitivas en lugar de cerrar.",
      "Seguimiento manual en chats sueltos sin embudo ni métricas de conversión.",
    ],
    deliverables: [
      {
        title: "Agente Calificador IA 24/7",
        detail: "Atiende WhatsApp oficial e Instagram, detecta dolor operativo y filtra presupuesto.",
      },
      {
        title: "Embudo Visual y Asignación",
        detail: "Crea el lead automático, etiqueta por interés y escala a humano solo cuando está listo.",
      },
      {
        title: "Agendamiento Directo",
        detail: "Envía tu enlace de disponibilidad y confirma reuniones sin ida y vuelta.",
      },
    ],
    pilotOffer:
      "Piloto Caso de Estudio: 3 lugares este mes con tarifa preferencial de implementación.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de CRM con IA y quiero información sobre el piloto.",
  },
  restaurantes: {
    slug: "restaurantes",
    shortName: "Pedidos QR y Cocina para Restaurantes",
    badge: "Factor 2 · Operación Gastronómica sin Comisiones",
    headline:
      "Aumenta tu ticket promedio y acelera la rotación de mesas con pedidos QR y pantalla de cocina en tiempo real",
    subheadline:
      "Tus comensales escanean, ordenan y pagan desde su mesa sin esperar mesero, mientras tu cocina recibe comandas al instante y tu WhatsApp fideliza clientes.",
    painPoints: [
      "Meseros saturados en horas pico que retrasan comandas y cobranza.",
      "Errores de captura entre salón y cocina que generan mermas y quejas.",
      "Cero base de datos de clientes recurrentes para llenar días flojos.",
    ],
    deliverables: [
      {
        title: "Menú Digital y Pedido por Mesa QR",
        detail: "Interfaz rápida en celular con modificadores, fotos y envío directo a cocina.",
      },
      {
        title: "Monitor de Cocina (KDS) y Cobro",
        detail: "Control de tiempos por platillo y cierre de cuenta sin fricciones.",
      },
      {
        title: "Asistente WhatsApp 24/7",
        detail: "Responde horarios, ubicación, reservas y promociones en automático.",
      },
    ],
    pilotOffer:
      "Piloto Caso de Estudio: 3 restaurantes este mes con configuración llave en mano.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página para Restaurantes y me interesa conocer el piloto.",
  },
  "calidad-iatf": {
    slug: "calidad-iatf",
    shortName: "IA Local para Calidad Automotriz (8D / PFMEA)",
    badge: "Factor 3 · Manufactura Tier 1 / Tier 2 Air-Gapped",
    headline:
      "Reduce en 80% el tiempo de respuesta en reportes 8D, PFMEA y Control Plan sin que tus datos salgan de la planta",
    subheadline:
      "Appliance de IA 100% local (on-premise) entrenado en taxonomías VW, Audi, Ford y GM para auditorías IATF 16949 y análisis de causa raíz.",
    painPoints: [
      "Ingenieros de calidad saturados redactando 8Ds y cruzando PFMEA contra Control Plan a mano.",
      "Bloqueos de TI y corporativo por subir planos o reclamos de cliente a nubes públicas.",
      "No conformidades recurrentes por falta de trazabilidad entre hallazgos y planes de control.",
    ],
    deliverables: [
      {
        title: "Generador y Auditor 8D / CAPA",
        detail: "Estructura causa raíz, verificación de acciones y formato listo para portal OEM.",
      },
      {
        title: "Cruce Automático PFMEA vs. Control Plan",
        detail: "Detecta inconsistencias en características especiales y controles antes de auditoría.",
      },
      {
        title: "Despliegue 100% On-Premise",
        detail: "Corre en servidor local de planta sin conexión externa ni fuga de propiedad intelectual.",
      },
    ],
    pilotOffer:
      "Piloto Industrial: Diagnóstico de flujo de calidad y prueba de concepto en planta.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de Calidad IATF y quiero agendar un diagnóstico para nuestra planta.",
  },
  "gps-flotas": {
    slug: "gps-flotas",
    shortName: "Plataforma White-Label de Rastreo GPS",
    badge: "Factor 4 · Monitoreo Satelital y Telemetría",
    headline:
      "Lanza o migra tu propia plataforma de rastreo GPS marca blanca sin pagar rentas abusivas por unidad",
    subheadline:
      "Infraestructura multi-tenant de alta disponibilidad con alertas instantáneas por WhatsApp, geocercas, corte de motor y portal personalizado para tus clientes.",
    painPoints: [
      "Costos por unidad que se comen tu margen cada vez que sumas un cliente flotillero.",
      "Plataformas genéricas lentas con interfaz obsoleta que tus clientes quieren abandonar.",
      "Falta de alertas automáticas por WhatsApp ante desvíos de ruta o exceso de velocidad.",
    ],
    deliverables: [
      {
        title: "Portal Web y App Marca Blanca",
        detail: "Tu propio logotipo, dominio y subcuentas ilimitadas para clientes finales.",
      },
      {
        title: "Alertas Críticas por WhatsApp",
        detail: "Notificaciones en tiempo real de geocercas, ignición, batería y eventos.",
      },
      {
        title: "Compatibilidad Multi-Protocolo",
        detail: "Soporte nativo para Teltonika, Queclink, Coban, Concox y cientos de equipos.",
      },
    ],
    pilotOffer:
      "Piloto Flotas: Migración inicial de unidades de prueba sin costo de setup.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de Rastreo GPS y quiero información sobre la plataforma.",
  },
  residenciales: {
    slug: "residenciales",
    shortName: "Control de Acceso y Gestión para Fraccionamientos",
    badge: "Factor 5 · Comunidades y Clústeres Residenciales",
    headline:
      "Elimina filas en caseta y automatiza cuotas y visitas con pases QR y avisos por WhatsApp",
    subheadline:
      "Plataforma integral para administradores y mesas directivas: control de accesos peatonal/vehicular, cobranza transparente y comunicación automatizada con residentes.",
    painPoints: [
      "Filas de visitantes en caseta por llamadas manuales del guardia al residente.",
      "Alta morosidad en cuotas de mantenimiento por falta de recordatorios y estados claros.",
      "Administradores saturados respondiendo mensajes individuales en grupos de WhatsApp.",
    ],
    deliverables: [
      {
        title: "Pases QR de Visitas y Proveedores",
        detail: "El residente genera el acceso desde su celular y caseta valida en 2 segundos.",
      },
      {
        title: "Notificaciones Automáticas por WhatsApp",
        detail: "Aviso al residente cuando entra su visita, paquetería o vence su cuota.",
      },
      {
        title: "Panel de Cobranza y Amenidades",
        detail: "Control de pagos, reservas de casa club y bitácora auditada de caseta.",
      },
    ],
    pilotOffer:
      "Piloto Residencial: Implementación inicial para 1 clúster o fraccionamiento.",
    whatsappPrefill:
      "Hola Sofía, vengo de la página de Fraccionamientos y me interesa una demo.",
  },
};