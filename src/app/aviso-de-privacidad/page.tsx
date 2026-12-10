import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/config/site";
import { WHATSAPP_NUMBER } from "@/config/niches";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description:
    "Aviso de privacidad integral de Digital Force Lab conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.",
  alternates: { canonical: "/aviso-de-privacidad" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Aviso de privacidad">
      <p>
        {LEGAL.responsible}, con domicilio en {LEGAL.address} (el
        &quot;Responsable&quot;), es responsable del tratamiento de tus datos
        personales conforme a la Ley Federal de Protección de Datos Personales
        en Posesión de los Particulares (LFPDPPP) y demás normativa aplicable.
      </p>

      <h2>Datos personales que recabamos</h2>
      <ul>
        <li>
          Identificación y contacto: nombre, teléfono, correo electrónico,
          empresa y puesto, cuando agendas un diagnóstico o nos escribes por
          WhatsApp.
        </li>
        <li>
          Contenido de las conversaciones que sostienes con nuestro agente de
          IA (Sofía) o con nuestro equipo por WhatsApp.
        </li>
        <li>Datos de navegación descritos en la sección de analítica.</li>
      </ul>
      <p>No recabamos datos personales sensibles.</p>

      <h2>Finalidades</h2>
      <p>Finalidades primarias, necesarias para la relación contigo:</p>
      <ul>
        <li>Responder tus solicitudes de información y agendar diagnósticos.</li>
        <li>Preparar y dar seguimiento a propuestas y programas piloto.</li>
        <li>Prestar los servicios contratados y emitir facturas CFDI.</li>
      </ul>
      <p>Finalidades secundarias, que puedes rechazar:</p>
      <ul>
        <li>Enviarte información sobre nuevos productos o cohortes piloto.</li>
        <li>Medir y mejorar el desempeño de este sitio.</li>
      </ul>
      <p>
        Si no deseas que tus datos se usen para finalidades secundarias,
        escríbenos a los medios de contacto de este aviso. Tu negativa no
        afecta las finalidades primarias.
      </p>

      <h2>Analítica y medición del sitio</h2>
      <p>
        Este sitio registra eventos agregados de interacción, en concreto los
        clics en los botones para agendar un diagnóstico (cal_click) y para
        escribir por WhatsApp (whatsapp_click), junto con la página y la
        sección donde ocurrió el clic y la fecha y hora del evento. Esta
        medición no utiliza cookies, no crea identificadores persistentes y no
        almacena tu dirección IP ni tu navegador asociados al evento. La usamos
        únicamente para conocer qué páginas y llamados a la acción funcionan
        mejor. Nuestro proveedor de alojamiento puede generar registros
        técnicos de acceso (incluida la dirección IP) por motivos de seguridad
        y operación del servicio.
      </p>

      <h2>Agente de IA</h2>
      <p>
        Sofía es un agente de inteligencia artificial que responde en WhatsApp
        en nombre del Responsable. Las conversaciones pueden ser revisadas por
        nuestro equipo para dar seguimiento a tu solicitud y mejorar la calidad
        de las respuestas. Puedes pedir hablar con una persona en cualquier
        momento.
      </p>

      <h2>Transferencias y encargados</h2>
      <p>
        Para operar este sitio y nuestros canales usamos proveedores que tratan
        datos por cuenta nuestra, como la plataforma de agenda (Cal.com), la
        API de WhatsApp Business (Meta) y el servicio de alojamiento web. No
        vendemos ni transferimos tus datos a terceros para fines propios de
        ellos, salvo las transferencias permitidas por la ley sin necesidad de
        tu consentimiento.
      </p>

      <h2>Derechos ARCO y revocación del consentimiento</h2>
      <p>
        Puedes acceder, rectificar, cancelar u oponerte al tratamiento de tus
        datos (derechos ARCO), así como revocar tu consentimiento o limitar su
        uso, enviando una solicitud a {LEGAL.privacyEmail} o por WhatsApp al +
        {WHATSAPP_NUMBER}. La solicitud debe incluir tu nombre, un medio para
        responderte, una identificación y la descripción clara de lo que
        solicitas. Responderemos en los plazos que establece la ley.
      </p>

      <h2>Cambios a este aviso</h2>
      <p>
        Cualquier cambio a este aviso de privacidad se publicará en esta misma
        página, con la fecha de última actualización.
      </p>
    </LegalPage>
  );
}
