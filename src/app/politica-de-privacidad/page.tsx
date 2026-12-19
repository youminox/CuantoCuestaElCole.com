import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description: `Política de Privacidad y tratamiento de datos personales de ${SITE_DOMAIN}, titularidad de ${LEGAL_OWNER.name} (${LEGAL_OWNER.location}).`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
  robots: { index: true, follow: true },
};

export default function PrivacidadPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="mb-6 font-mono text-xs text-[#7a6c60]">
        <Link href="/" className="hover:text-[#742215]">Inicio</Link> / <span>Política de Privacidad</span>
      </nav>
      <h1 className="font-display text-3xl font-extrabold text-[#161311] sm:text-5xl">
        Política de Privacidad
      </h1>
      <div className="prose-cole mt-6 space-y-4">
        <p>
          En <strong>{SITE_DOMAIN}</strong>, sitio web perteneciente a <strong>{LEGAL_OWNER.name}</strong>, domiciliado en{" "}
          <strong>{LEGAL_OWNER.location}</strong> (contacto:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#742215] underline">
            {LEGAL_OWNER.email}
          </a>
          ), respetamos la privacidad de los visitantes y aplicamos principios de minimización de datos.
        </p>

        <h2>1. Datos que recopilamos</h2>
        <p>
          No exigimos registro de cuenta para utilizar el buscador de colegios, la calculadora escolar anual ni leer las guías. Únicamente tratamos: (a) datos técnicos anónimos de navegación y preferencia de tienda Amazon en almacenamiento local del navegador; (b) consultas enviadas voluntariamente al Asesor Escolar IA para responder tus preguntas y mejorar el servicio; y (c) datos de contacto cuando nos escribes voluntariamente a {LEGAL_OWNER.email}.
        </p>

        <h2>2. Cookies, Google AdSense y Amazon Afiliados</h2>
        <p>
          Utilizamos servicios de terceros como Google AdSense (que puede usar cookies para mostrar anuncios relevantes según las políticas de privacidad de Google) y enlaces al Programa de Afiliados de Amazon (`amazon.es` y `amazon.com`). Puedes gestionar o desactivar las cookies desde la configuración de tu navegador en cualquier momento.
        </p>

        <h2>3. Derechos del usuario</h2>
        <p>
          Puedes solicitar acceso, rectificación o eliminación de cualquier consulta asociada a tu contacto escribiendo directamente a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#742215] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
