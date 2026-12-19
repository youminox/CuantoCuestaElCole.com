import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description: `Declaración de transparencia y participación de ${SITE_DOMAIN} en el Programa de Afiliados de Amazon España y Amazon Estados Unidos.`,
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
  robots: { index: true, follow: true },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="mb-6 font-mono text-xs text-[#7a6c60]">
        <Link href="/" className="hover:text-[#742215]">Inicio</Link> / <span>Aviso de Afiliados</span>
      </nav>
      <h1 className="font-display text-3xl font-extrabold text-[#161311] sm:text-5xl">
        Aviso de Afiliados de Amazon
      </h1>
      <div className="prose-cole mt-6 space-y-4">
        <p>
          <strong>{SITE_DOMAIN}</strong> (sitio web propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en{" "}
          <strong>{LEGAL_OWNER.location}</strong>, correo{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#742215] underline">
            {LEGAL_OWNER.email}
          </a>
          ) participa en el Programa de Afiliados de Amazon EU (`amazon.es`) y en el Programa de Afiliados de Amazon Services LLC (`amazon.com`).
        </p>
        <p>
          <strong>
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.
          </strong>
        </p>
        <h2>¿Qué significa esto para ti como padre o comprador?</h2>
        <p>
          El precio final que pagas en Amazon es exactamente el mismo compres desde nuestros enlaces o directamente en la tienda. La comisión que recibimos proviene exclusivamente de Amazon y nos permite mantener gratuitas nuestras herramientas (buscador de 84 colegios, calculadora escolar de 7 rubros y guías educativas).
        </p>
        <h2>Criterio de recomendación independiente</h2>
        <p>
          Todos los enlaces hacia Amazon llevan los atributos técnicos <code>rel=&quot;nofollow sponsored&quot;</code> y abren en una nueva pestaña. Solo recomendamos marcas y modelos reales de equipamiento escolar (calculadoras científicas y gráficas aprobadas para IB/EBAU, laptops y Chromebooks BYOD, tablets, mochilas, loncheras térmicas y útiles) que ofrecen valor técnico comprobable.
        </p>
      </div>
    </div>
  );
}
