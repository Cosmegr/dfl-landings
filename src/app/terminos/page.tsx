import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/config/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Términos y condiciones de uso del sitio de Digital Force Lab.",
  alternates: { canonical: "/terminos" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Términos y condiciones">
      <p>
        Estos términos regulan el uso de este sitio web, operado por{" "}
        {LEGAL.responsible}. Al navegar en él aceptas estos términos.
      </p>

      <h2>Información del sitio</h2>
      <p>
        El contenido de este sitio describe nuestros productos y programas
        piloto con fines informativos. Las imágenes y vistas de interfaz son
        ilustrativas y usan datos de ejemplo.
      </p>

      <h2>Precios y facturación</h2>
      <p>
        Los precios publicados están en pesos mexicanos (MXN), no incluyen IVA y
        pueden cambiar sin previo aviso para nuevas contrataciones. Cada plan
        consiste en un setup único y una mensualidad; la opción Marca Blanca
        para agencias y socios tiene setup y mensualidad propios, publicados en
        cada vertical. Los servicios se facturan mediante CFDI 4.0.
      </p>

      <h2>Programas piloto y garantías</h2>
      <p>
        Los lugares de cada cohorte piloto son limitados. El alcance, la
        duración, el precio y las condiciones de garantía de cada piloto se
        confirman por escrito en la propuesta que recibes antes de iniciar; en
        caso de diferencia, prevalece lo establecido en esa propuesta.
      </p>
      <p>
        La garantía de puesta en marcha es de alcance técnico: para reservar tu
        lugar en la cohorte se paga un depósito o apartado de compromiso, cuyo
        monto se indica en cada vertical (más IVA). Si al día 15 los entregables técnicos acordados por escrito
        en el diagnóstico no operan conforme a lo pactado, te devolvemos el
        100% de ese depósito. Cuando la vertical indica que el apartado es
        abonable al setup, se descuenta de este; el plazo de la garantía se
        pausa si faltan insumos o accesos a cargo del cliente. Las
        condiciones de aplicación del depósito
        cuando el sistema sí opera conforme a lo pactado se establecen en la
        propuesta. La garantía no cubre resultados comerciales o financieros
        (ventas, ahorros, cobranza u otros indicadores), que dependen también
        de factores de tu operación fuera de nuestro control.
      </p>

      <h2>Vigencia y cancelación sin plazos forzosos</h2>
      <p>
        Una vez en operación, el servicio se contrata mes a mes, sin plazo
        forzoso ni penalización por cancelación. Puedes cancelar en cualquier
        momento antes de la fecha del siguiente corte mensual; la cancelación
        surte efecto al terminar el periodo ya pagado y no se generan cargos
        posteriores.
      </p>

      <h2>Propiedad de los datos</h2>
      <p>
        Los datos que cargas o generas en los sistemas que operamos para ti
        (clientes, conversaciones, pedidos, presupuestos, unidades, residentes
        y demás registros de tu operación) son 100% de tu titularidad. Puedes
        solicitar en cualquier momento, incluida la cancelación del servicio,
        la exportación íntegra de tus datos en un formato electrónico de uso
        común. No usamos tus datos para fines distintos a la prestación del
        servicio.
      </p>

      <h2>Cifras y supuestos estimados</h2>
      <p>
        Los porcentajes, montos en MXN y demás cifras de ahorro, pérdida o
        mejora que se muestran en este sitio son estimaciones ilustrativas
        calculadas con los supuestos indicados junto a cada cifra (por ejemplo,
        volumen de ventas, número de unidades o de casas). No constituyen una
        promesa de resultado; el impacto real depende de las condiciones de
        cada operación y se mide contra la línea base documentada en el
        diagnóstico.
      </p>

      <h2>Agente de IA</h2>
      <p>
        Las respuestas de nuestro agente de IA por WhatsApp son orientativas. La
        información vinculante sobre precios y condiciones es la que consta en
        la propuesta o contrato firmado.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        Las marcas, textos, diseños y software mostrados en este sitio son
        propiedad de {LEGAL.responsible} o de sus respectivos titulares y no
        pueden reproducirse sin autorización.
      </p>

      <h2>Datos personales</h2>
      <p>
        El tratamiento de tus datos se rige por nuestro{" "}
        <Link href="/aviso-de-privacidad">aviso de privacidad</Link>.
      </p>

      <h2>Legislación aplicable</h2>
      <p>
        Estos términos se rigen por las leyes de los Estados Unidos Mexicanos.
      </p>
    </LegalPage>
  );
}
