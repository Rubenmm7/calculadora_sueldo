import Link from "next/link";
import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Consulta cómo Números Claritos trata y protege tus datos personales al utilizar la calculadora y los servicios del sitio.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de Privacidad">
      <p>
        Esta política describe cómo se tratan los datos personales en este sitio
        web de cálculo de salario bruto a neto en España.
      </p>
      <h2 className="pt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
        Responsable
      </h2>
      <p>
        El responsable del tratamiento es el titular identificado en el{" "}
        <Link href="/aviso-legal" className="underline">
          Aviso Legal y Contacto
        </Link>
        .
      </p>
      <h2 className="pt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
        Datos que se tratan
      </h2>
      <p>
        La calculadora funciona en el navegador: el salario bruto y el número de
        pagas no se envían a un servidor para el cálculo. Si nos escribes por
        correo, trataremos tu dirección y el contenido del mensaje para
        responderte.
      </p>
      <h2 className="pt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
        Cookies y proveedores de terceros
      </h2>
      <p>
        Este sitio carga Google Analytics solo si aceptas las cookies
        opcionales, para obtener estadisticas de uso. El calculo del sueldo se
        realiza en tu navegador y sus datos no se envian a nuestro servidor.
        Actualmente no se cargan etiquetas de Google AdSense.
      </p>
      <p>
        Puedes aceptar o rechazar las cookies opcionales desde el banner. Si
        rechazas, Analytics no se carga. Para volver a elegir, borra los datos
        locales de este sitio en tu navegador. Mas detalle en la
        <Link href="/cookies" className="underline">
          Política de Cookies
        </Link>
        .
      </p>
      <p>
        Información de Google sobre cómo usa los datos:{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          className="underline"
          rel="noopener noreferrer"
          target="_blank"
        >
          Cómo utiliza Google la información de los sitios que usan sus
          servicios
        </a>
        .
      </p>
      <h2 className="pt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
        Derechos
      </h2>
      <p>
        Puedes solicitar acceso, rectificación, supresión, limitación,
        oposición y portabilidad, así como retirar el consentimiento, contactando
        con el titular. También puedes reclamar ante la Agencia Española de
        Protección de Datos (AEPD).
      </p>
    </LegalPage>
  );
}
