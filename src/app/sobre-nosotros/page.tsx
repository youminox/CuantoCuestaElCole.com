import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos tarifas de colegios privados, bilingües e internacionales y cómo evaluamos laptops, tablets, calculadoras y útiles escolares en CuantoCuestaElCole.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
  robots: { index: true, follow: true },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="mb-6 font-mono text-xs text-[#7a6c60]">
        <Link href="/" className="hover:text-[#742215]">Inicio</Link> / <span>Sobre Nosotros</span>
      </nav>
      <h1 className="font-display text-3xl font-extrabold text-[#161311] sm:text-5xl">
        Sobre {SITE_DOMAIN} y Nuestra Metodología Editorial
      </h1>
      <div className="prose-cole mt-6 space-y-4">
        <p>
          <strong>{SITE_DOMAIN}</strong> es un proyecto editorial independiente creado y gestionado por{" "}
          <strong>{LEGAL_OWNER.name}</strong> (domiciliado en {LEGAL_OWNER.location}, correo de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#742215] underline">
            {LEGAL_OWNER.email}
          </a>
          ) con el objetivo de ayudar a padres y madres de familia de Latinoamérica y España a tomar decisiones educativas financieramente sostenibles.
        </p>

        <h2>Cómo investigamos las tarifas de colegios</h2>
        <p>
          Recopilamos y contrastamos rangos de cuota de ingreso, matrícula anual y pensión mensual consultando portales oficiales de los propios colegios, registros estatales abiertos (como Identicole del MINEDU en Perú) y guías independientes consolidadas en España, México, Colombia, Chile, Argentina, Ecuador, Panamá y Costa Rica. Cada ficha aclara la moneda local, la equivalencia orientativa en dólares y el enlace a la fuente institucional para validar el tarifario vigente por grado.
        </p>

        <h2>Cómo evaluamos los productos escolares de Amazon</h2>
        <p>
          Nuestras comparativas de calculadoras científicas y gráficas (IB, EBAU/PAU, SAT), laptops y Chromebooks BYOD, tablets educativas, mochilas ergonómicas, loncheras térmicas, impresoras EcoTank y útiles se basan en especificaciones técnicas verificables del fabricante, normativas oficiales de exámenes (por ejemplo, la prohibición de sistemas CAS en el Bachillerato Internacional), criterios pediátricos de peso saludable y valoraciones consolidadas de compradores reales en Amazon.es y Amazon.com.
        </p>

        <h2>Independencia y modelo de financiación</h2>
        <p>
          Ningún colegio ni marca puede pagar para alterar su posición en nuestras fichas o rankings. La operación técnica y editorial gratuita de {SITE_DOMAIN} se financia mediante enlaces de afiliado de Amazon (sin coste adicional para el comprador) y publicidad contextual de Google AdSense.
        </p>
      </div>
    </div>
  );
}
