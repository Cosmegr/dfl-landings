"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

/*
 * Mockup de producto ligero (solo CSS + estado local).
 * Los datos de abajo son ilustrativos de la interfaz; no forman parte
 * de la oferta comercial definida en src/config/niches.ts.
 * Paleta interna: zinc / sky / violet. El rojo-ámbar queda reservado a
 * los cuellos de botella y el esmeralda a los CTAs.
 */

type Tone = "ai" | "info" | "neutral";

interface MockRow {
  primary: string;
  secondary: string;
  status: string;
  tone: Tone;
}

interface MockPanel {
  stats: { label: string; value: string }[];
  rows: MockRow[];
}

interface MockScreen {
  app: string;
  path: string;
  panels: [MockPanel, MockPanel, MockPanel];
}

const SCREENS: Record<string, MockScreen> = {
  "crm-ia": {
    app: "Cierre24 IA",
    path: "inbox / whatsapp",
    panels: [
      {
        stats: [
          { label: "Conversaciones hoy", value: "128" },
          { label: "Atendidas por IA", value: "117" },
          { label: "Citas agendadas", value: "19" },
        ],
        rows: [
          { primary: "Mariana L.", secondary: "“¿Tienen espacio el sábado a las 11?”", status: "Cita agendada", tone: "ai" },
          { primary: "+52 55 •••• 0192", secondary: "Nota de voz · 1:42 · transcrita y respondida", status: "Voz → texto", tone: "info" },
          { primary: "Carlos R. · 23:47", secondary: "Comprobante SPEI por foto · leído en el chat", status: "Comprobante", tone: "ai" },
          { primary: "Daniela P.", secondary: "Solicita hablar con un asesor", status: "Escalado", tone: "neutral" },
        ],
      },
      {
        stats: [
          { label: "Leads en seguimiento", value: "42" },
          { label: "Retomados esta semana", value: "15" },
          { label: "Alertas abiertas", value: "3" },
        ],
        rows: [
          { primary: "Grupo Altamira", secondary: "Sin respuesta hace 3 días · propuesta enviada", status: "Follow-up 2/3", tone: "info" },
          { primary: "Lucía M.", secondary: "Abrió cotización 4 veces", status: "Alta intención", tone: "ai" },
          { primary: "Distribuidora Norte", secondary: "Oportunidad sin actividad en etapa Negociación", status: "En radar", tone: "neutral" },
        ],
      },
      {
        stats: [
          { label: "Canal", value: "WhatsApp" },
          { label: "Etapa", value: "Demo" },
          { label: "Asignado", value: "IA + Ana" },
        ],
        rows: [
          { primary: "Chat", secondary: "“Perfecto, ¿me confirmas la dirección?”", status: "En vivo", tone: "info" },
          { primary: "Intervención IA", secondary: "Sugerencia: enviar ubicación y recordatorio", status: "Sugerido", tone: "ai" },
          { primary: "Contexto 360", secondary: "3 compras previas · etiqueta VIP · CDMX", status: "Perfil", tone: "neutral" },
        ],
      },
    ],
  },
  restaurantes: {
    app: "MesaDirecta POS",
    path: "salón / mesa 12",
    panels: [
      {
        stats: [
          { label: "Comensales en mesa", value: "4" },
          { label: "Platillos en carrito", value: "7" },
          { label: "Total parcial", value: "$1,284" },
        ],
        rows: [
          { primary: "Tacos al pastor ×2", secondary: "Agregado por Sofía · sin cebolla", status: "Carrito", tone: "info" },
          { primary: "Agua de horchata grande", secondary: "Agregado por Luis", status: "Carrito", tone: "info" },
          { primary: "Enchiladas suizas", secondary: "Agregado por Pablo · extra queso", status: "Carrito", tone: "info" },
          { primary: "Pedido enviado", secondary: "Mesa 12 confirmó desde QR", status: "A cocina", tone: "ai" },
        ],
      },
      {
        stats: [
          { label: "Comandas activas", value: "9" },
          { label: "Cocina", value: "6" },
          { label: "Barra", value: "3" },
        ],
        rows: [
          { primary: "#0481 · Mesa 12", secondary: "Tacos al pastor ×2 · sin cebolla", status: "Impreso", tone: "ai" },
          { primary: "#0482 · Para llevar", secondary: "Hamburguesa · término medio · extra tocino", status: "Preparando", tone: "info" },
          { primary: "#0483 · Barra", secondary: "Limonada mineral ×3", status: "En cola", tone: "neutral" },
        ],
      },
      {
        stats: [
          { label: "Sucursales", value: "3" },
          { label: "Clientes con puntos", value: "1,240" },
          { label: "Cupones activos", value: "4" },
        ],
        rows: [
          { primary: "Cliente frecuente · Ana G.", secondary: "320 puntos · monedero $64", status: "Lealtad", tone: "ai" },
          { primary: "Cupón MARTES2X1", secondary: "Válido en Centro y Norte", status: "Activo", tone: "info" },
          { primary: "Sucursal Sur", secondary: "Precio propio en menú de temporada", status: "Sincronizado", tone: "neutral" },
        ],
      },
    ],
  },
  construccion: {
    app: "ObraCálculo 5D",
    path: "proyecto / torre-b",
    panels: [
      {
        stats: [
          { label: "Planos procesados", value: "14" },
          { label: "Elementos detectados", value: "2,318" },
          { label: "Formato", value: "Planos · Modelos · PDF" },
        ],
        rows: [
          { primary: "Muros de block 15 cm", secondary: "Nivel 1–4 · extraído de A-201.pdf", status: "842.6 m²", tone: "ai" },
          { primary: "Losa de concreto f’c 250", secondary: "Desde el modelo BIM", status: "118.4 m³", tone: "ai" },
          { primary: "Tubería PVC sanitaria 4”", secondary: "IS-102.dwg · escala 1:100", status: "236.0 ml", tone: "info" },
          { primary: "Plano E-301.pdf", secondary: "Escala pendiente de confirmar", status: "Revisión", tone: "neutral" },
        ],
      },
      {
        stats: [
          { label: "Conceptos", value: "386" },
          { label: "Indirectos", value: "14.5%" },
          { label: "Utilidad", value: "10%" },
        ],
        rows: [
          { primary: "02.03 Cimbra en losa", secondary: "Receta: triplay, polín, clavo, mano de obra", status: "P.U. calculado", tone: "ai" },
          { primary: "03.11 Aplanado fino", secondary: "Partida similar detectada en 03.09", status: "Revisar duplicado", tone: "info" },
          { primary: "05.02 Impermeabilizante", secondary: "Insumo sin precio asignado", status: "Auditoría", tone: "neutral" },
        ],
      },
      {
        stats: [
          { label: "Avance físico", value: "46%" },
          { label: "Avance financiero", value: "41%" },
          { label: "Estimación", value: "#06" },
        ],
        rows: [
          { primary: "Estructura nivel 3", secondary: "Programa 4D · semana 18 de 32", status: "En curso", tone: "info" },
          { primary: "Bitácora 09/dic", secondary: "Colado de losa · 6 fotos adjuntas", status: "Registrado", tone: "ai" },
          { primary: "Escenario: acero +8%", secondary: "Simulación de impacto en presupuesto", status: "Simulado", tone: "neutral" },
        ],
      },
    ],
  },
  "gps-flotas": {
    app: "RutaSegura Flotas",
    path: "operaciones / en vivo",
    panels: [
      {
        stats: [
          { label: "Unidades en ruta", value: "38" },
          { label: "Detenidas", value: "6" },
          { label: "Km recorridos hoy", value: "4,912" },
        ],
        rows: [
          { primary: "Unidad 14 · Reparto Norte", secondary: "Av. Insurgentes · 52 km/h", status: "En ruta", tone: "info" },
          { primary: "Unidad 07 · Reparto Sur", secondary: "Parada 4 de 11 · 12 min", status: "Detenida", tone: "neutral" },
          { primary: "Unidad 22 · Foráneo", secondary: "Ruta de ayer disponible para reproducir", status: "Historial", tone: "ai" },
          { primary: "Unidad 31 · Servicio", secondary: "Regresando a base", status: "En ruta", tone: "info" },
        ],
      },
      {
        stats: [
          { label: "Combustible promedio", value: "61%" },
          { label: "Sensores de motor", value: "44" },
          { label: "Corte remoto", value: "Disponible" },
        ],
        rows: [
          { primary: "Unidad 14", secondary: "Nivel 38% · RPM y temperatura normales", status: "Telemetría", tone: "info" },
          { primary: "Unidad 22", secondary: "Frenado brusco ×3 en la última hora", status: "Manejo", tone: "ai" },
          { primary: "Unidad 09", secondary: "Paro de motor programable desde el tablero", status: "Control", tone: "neutral" },
        ],
      },
      {
        stats: [
          { label: "Alertas hoy", value: "17" },
          { label: "Destinatarios", value: "4" },
          { label: "Reporte diario", value: "07:00" },
        ],
        rows: [
          { primary: "Unidad 22", secondary: "Salió de geocerca “Ruta Querétaro”", status: "WhatsApp enviado", tone: "ai" },
          { primary: "Unidad 31", secondary: "Exceso de velocidad · 98 km/h", status: "WhatsApp enviado", tone: "ai" },
          { primary: "Reporte semanal", secondary: "Km, paradas y horas de motor por unidad", status: "Programado", tone: "info" },
        ],
      },
    ],
  },
  "distribuidores-gps": {
    app: "FlotaMarca Pro",
    path: "monitoreo / en vivo",
    panels: [
      {
        stats: [
          { label: "Unidades en línea", value: "312" },
          { label: "Modelos de equipo", value: "9" },
          { label: "Última posición", value: "hace 5 s" },
        ],
        rows: [
          { primary: "Teltonika FMB920", secondary: "Unidad 104 · Reparto CDMX", status: "En línea", tone: "info" },
          { primary: "Queclink GV300", secondary: "Unidad 221 · Ruta Puebla", status: "En línea", tone: "info" },
          { primary: "Concox GT06N", secondary: "Unidad 087 · Patio central", status: "Detenido", tone: "neutral" },
          { primary: "Suntech ST310U", secondary: "Unidad 300 · alta reciente", status: "Configurado", tone: "ai" },
        ],
      },
      {
        stats: [
          { label: "Geocercas", value: "28" },
          { label: "Sensores de motor", value: "146" },
          { label: "Eventos hoy", value: "57" },
        ],
        rows: [
          { primary: "Unidad 221", secondary: "Salió de geocerca “Ruta Puebla”", status: "Alerta WhatsApp", tone: "ai" },
          { primary: "Unidad 104", secondary: "Combustible 38% · RPM normal", status: "Telemetría", tone: "info" },
          { primary: "Unidad 087", secondary: "Paro de motor remoto disponible", status: "Control", tone: "neutral" },
        ],
      },
      {
        stats: [
          { label: "Subcuentas", value: "17" },
          { label: "Dominio", value: "gps.tumarca.mx" },
          { label: "App", value: "iOS · Android" },
        ],
        rows: [
          { primary: "Transportes Ruiz", secondary: "42 unidades · acceso propio", status: "Cliente", tone: "info" },
          { primary: "Logística Bajío", secondary: "18 unidades · reportes semanales", status: "Cliente", tone: "info" },
          { primary: "Branding", secondary: "Logotipo y colores aplicados", status: "Marca blanca", tone: "ai" },
        ],
      },
    ],
  },
  residenciales: {
    app: "PrivadaControl 360",
    path: "caseta / accesos",
    panels: [
      {
        stats: [
          { label: "Pases QR hoy", value: "64" },
          { label: "Residentes activos", value: "412" },
          { label: "Pagos en línea", value: "38" },
        ],
        rows: [
          { primary: "Visita · Familia Torres", secondary: "Casa 27 · válido hoy 16:00–22:00", status: "QR enviado", tone: "ai" },
          { primary: "Estado de cuenta · Casa 14", secondary: "Cuota diciembre", status: "Pagado", tone: "info" },
          { primary: "Paquetería", secondary: "Casa 103 · pase de un solo uso", status: "QR enviado", tone: "ai" },
        ],
      },
      {
        stats: [
          { label: "Accesos hoy", value: "187" },
          { label: "Rondines", value: "6/8" },
          { label: "Guardia", value: "Turno B" },
        ],
        rows: [
          { primary: "Placa NXR-482-A", secondary: "Visita Casa 27 · QR validado", status: "Acceso", tone: "info" },
          { primary: "Rondín 18:30", secondary: "Punto 4 · foto adjunta", status: "Completado", tone: "ai" },
          { primary: "Placa GHT-219-C", secondary: "Residente Casa 61", status: "Acceso", tone: "info" },
        ],
      },
      {
        stats: [
          { label: "Cuotas emitidas", value: "412" },
          { label: "Recordatorios", value: "Automáticos" },
          { label: "Tickets abiertos", value: "5" },
        ],
        rows: [
          { primary: "Cuota extraordinaria", secondary: "Pintura de barda perimetral", status: "Emitida", tone: "info" },
          { primary: "Ticket #219", secondary: "Luminaria fundida · Calle 3 · límite 48 h", status: "Asignado", tone: "neutral" },
          { primary: "Recordatorio de pago", secondary: "Enviado a 23 residentes", status: "Automático", tone: "ai" },
        ],
      },
    ],
  },
};

const TONE_STYLES: Record<Tone, string> = {
  ai: "border-violet-400/20 bg-violet-400/10 text-violet-200",
  info: "border-sky-400/20 bg-sky-400/10 text-sky-200",
  neutral: "border-white/10 bg-white/[0.04] text-zinc-300",
};

export function ProductMockup({
  niche,
  tabs,
}: {
  niche: string;
  tabs: string[];
}) {
  const screen = SCREENS[niche];
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  if (!screen) return null;

  const labels = tabs.slice(0, screen.panels.length);
  const panel = screen.panels[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = labels.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = active === last ? 0 : active + 1;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = active === 0 ? last : active - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="relative">
      {/* halo neutro detrás de la ventana */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-8 -top-10 bottom-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,255,255,0.07),transparent_70%)]"
      />

      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/60 shadow-[0_0_0_1px_rgba(0,0,0,0.4),0_24px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-sm">
        {/* barra de ventana */}
        <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-white/10" />
            <span className="size-2.5 rounded-full bg-white/10" />
            <span className="size-2.5 rounded-full bg-white/10" />
          </div>
          <div className="min-w-0 flex-1 truncate font-mono text-xs text-zinc-500">
            <span className="text-zinc-300">{screen.app}</span>
            <span className="mx-1.5 text-zinc-700">/</span>
            {screen.path}
          </div>
          <span className="hidden items-center gap-1.5 rounded-full border border-white/[0.08] px-2 py-0.5 text-[11px] font-medium text-zinc-400 sm:inline-flex">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full rounded-full bg-sky-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-1.5 rounded-full bg-sky-400" />
            </span>
            En vivo
          </span>
        </div>

        <div className="grid md:grid-cols-[240px_1fr]">
          {/* pestañas = entregables */}
          <div
            role="tablist"
            aria-label="Módulos del producto"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex gap-1 overflow-x-auto border-b border-white/[0.06] p-2 [scrollbar-width:none] md:flex-col md:overflow-visible md:border-r md:border-b-0"
          >
            {labels.map((label, i) => {
              const selected = i === active;
              return (
                <button
                  key={label}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`group flex min-h-11 shrink-0 cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 md:shrink ${
                    selected
                      ? "bg-white/[0.07] text-white"
                      : "text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200"
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      selected ? "text-zinc-300" : "text-zinc-600"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span className="whitespace-nowrap md:whitespace-normal">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* panel activo */}
          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${active}`}
            className="min-h-[360px] p-4 sm:p-5"
          >
            <div key={active}>
              <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.06]">
                {panel.stats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className="bg-zinc-900 px-3 py-3 motion-safe:animate-fade-up sm:px-4"
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    <dt className="truncate text-[11px] text-zinc-500">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 truncate text-sm font-semibold tabular-nums text-white sm:text-base">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-4 divide-y divide-white/[0.05] overflow-hidden rounded-xl border border-white/[0.06]">
                {panel.rows.map((row, i) => (
                  <li
                    key={row.primary}
                    className="flex items-center gap-3 bg-white/[0.01] px-3 py-3 transition-colors duration-150 hover:bg-white/[0.035] motion-safe:animate-fade-up sm:px-4"
                    style={{ animationDelay: `${120 + i * 50}ms` }}
                  >
                    <span
                      aria-hidden
                      className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-xs font-semibold text-zinc-300"
                    >
                      {row.primary.charAt(0)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-zinc-100">
                        {row.primary}
                      </p>
                      <p className="truncate text-xs text-zinc-500">
                        {row.secondary}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] font-medium tabular-nums ${TONE_STYLES[row.tone]}`}
                    >
                      {row.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-zinc-600">
        Vista ilustrativa de la interfaz · datos de ejemplo
      </p>
    </div>
  );
}

/** Tarjeta compacta "sistema en vivo" para el hero (sin estado, primer panel). */
export function ProductMockupCompact({ niche }: { niche: string }) {
  const screen = SCREENS[niche];
  if (!screen) return null;
  const panel = screen.panels[0];

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 bg-[radial-gradient(50%_50%_at_50%_40%,rgba(255,255,255,0.07),transparent_70%)]"
      />
      <div
        role="img"
        aria-label={`Vista ilustrativa de ${screen.app} en operación`}
        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/70 shadow-[0_0_0_1px_rgba(0,0,0,0.4),0_24px_64px_-24px_rgba(0,0,0,0.9)] backdrop-blur-sm"
      >
        <div className="flex items-center gap-2.5 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-white/10" />
            <span className="size-2 rounded-full bg-white/10" />
            <span className="size-2 rounded-full bg-white/10" />
          </div>
          <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-zinc-400">
            {screen.app}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full rounded-full bg-sky-400 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-1.5 rounded-full bg-sky-400" />
            </span>
            En vivo
          </span>
        </div>
        <div className="p-3.5">
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-white/[0.06] bg-white/[0.06]">
            {panel.stats.map((stat) => (
              <div key={stat.label} className="bg-zinc-900 px-2.5 py-2">
                <p className="truncate text-[10px] text-zinc-500">{stat.label}</p>
                <p className="mt-0.5 truncate text-sm font-semibold tabular-nums text-white">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
          <ul className="mt-3 divide-y divide-white/[0.05] overflow-hidden rounded-lg border border-white/[0.06]">
            {panel.rows.slice(0, 3).map((row, i) => (
              <li
                key={row.primary}
                className="flex items-center gap-2.5 px-3 py-2.5 motion-safe:animate-fade-up"
                style={{ animationDelay: `${200 + i * 80}ms` }}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-medium text-zinc-100">{row.primary}</p>
                  <p className="truncate text-[11px] text-zinc-500">{row.secondary}</p>
                </div>
                <span
                  className={`shrink-0 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${TONE_STYLES[row.tone]}`}
                >
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
