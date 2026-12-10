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
        pueden cambiar sin previo aviso para nuevas contrataciones. Los
        servicios se facturan mediante CFDI 4.0.
      </p>

      <h2>Programas piloto y garantías</h2>
      <p>
        Los lugares de cada cohorte piloto son limitados. El alcance, la
        duración, el precio y las condiciones de garantía de cada piloto se
        confirman por escrito en la propuesta que recibes antes de iniciar; en
        caso de diferencia, prevalece lo establecido en esa propuesta.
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
