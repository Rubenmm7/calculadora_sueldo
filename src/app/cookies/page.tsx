import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Información sobre las cookies, tecnologías similares y opciones de consentimiento utilizadas en Números Claritos.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Política de Cookies">
      <p>
        Esta política informa sobre el uso de cookies y tecnologías similares en
        este sitio, de acuerdo con el RGPD y la LSSI-CE. Google exige un banner
        de consentimiento adaptado a la normativa europea antes de usar cookies
        publicitarias.
      </p>
      <h2 className="pt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
        Qué es una cookie
      </h2>
      <p>
        Una cookie es un pequeño archivo que se almacena en tu dispositivo para
        recordar preferencias o medir y personalizar contenidos y anuncios.
      </p>
      <h2 className="pt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
        Cookies que utilizamos
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Necesarias:</strong> recuerdan tu decisión de consentimiento
          de cookies (almacenamiento local en el navegador). No requieren
          consentimiento adicional.
        </li>
        <li>
          <strong>Anal&#237;ticas (Google Analytics):</strong> solo se carga si
          aceptas las cookies opcionales. Google puede tratar datos de uso del
          sitio para elaborar estad&#237;sticas de audiencia.
        </li>
        <li>
          <strong>Publicidad (Google AdSense):</strong> actualmente este sitio
          no carga etiquetas de AdSense.
        </li>
      </ul>
      <h2 className="pt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
        Consentimiento
      </h2>
      <p>
        Al entrar en el sitio veras un banner. Puedes aceptar o rechazar las
        cookies opcionales. Si rechazas, Google Analytics no se carga. Para
        volver a elegir, borra los datos locales de este sitio en la configuracion
        de tu navegador.
      </p>
      <h2 className="pt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100">
        Cómo desactivar cookies
      </h2>
      <p>
        También puedes bloquear o borrar cookies desde la configuración de tu
        navegador. La inhabilitación puede afectar a la publicidad y a algunas
        funciones de terceros.
      </p>
      <p>
        Más información sobre publicidad de Google:{" "}
        <a
          href="https://policies.google.com/technologies/ads"
          className="underline"
          rel="noopener noreferrer"
          target="_blank"
        >
          tecnologías de publicidad de Google
        </a>
        .
      </p>
    </LegalPage>
  );
}
