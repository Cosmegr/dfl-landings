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
    shortName: "CRM Conversacional + IA (DeskcommCRM)",
    badge: "Producto 1 · Ventas por WhatsApp y API Oficial",
    headline:
      "Convierte cada mensaje de WhatsApp en citas calificadas 24/7 sin pagar cuotas mensuales por usuario",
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
  },
  restaurantes: {
    slug: "restaurantes",
    shortName: "Pedidos QR, POS y Cocina para Restaurantes",
    badge: "Producto 2 · Operación Gastronómica Omnicanal",
    headline:
      "Acelera la rotación de mesas y aumenta tu ticket con pedidos QR colaborativos y comandas directas a cocina",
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
  },
  construccion: {
    slug: "construccion",
    shortName: "Presupuestos de Obra, BIM y Costos con IA",
    badge: "Producto 3 · Ingeniería de Costos 4D / 5D",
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
  },
  "gps-flotas": {
    slug: "gps-flotas",
    shortName: "Plataforma de Rastreo GPS y Telemetría",
    badge: "Producto 4 · Monitoreo Satelital y Flotas",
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
      "Hola Sofía, vengo de la página de Rastreo GPS y quiero información sobre la plataforma.",
  },
  residenciales: {
    slug: "residenciales",
    shortName: "Gestión Integral de Fraccionamientos y Condominios",
    badge: "Producto 5 · Control de Acceso, Cobranza y App Residentes",
    headline:
      "Automatiza cuotas de mantenimiento, accesos QR y vigilancia en tu fraccionamiento desde una sola app",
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
  },
};