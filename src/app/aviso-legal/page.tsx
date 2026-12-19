import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description: `Información legal, titularidad y datos de contacto oficial de ${SITE_DOMAIN}, operado por ${LEGAL_OWNER.name} en ${LEGAL_OWNER.location}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
  robots: { index: true, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="mb-6 font-mono text-xs text-[#7a6c60]">
        <Link href="/" className="hover:text-[#742215]">Inicio</Link> / <span>Aviso Legal</span>
      </nav>
      <h1 className="font-display text-3xl font-extrabold text-[#161311] sm:text-5xl">
        Aviso Legal y Contacto
      </h1>
      <div className="prose-cole mt-6 space-y-4">
        <h2>1. Datos identificativos del titular</h2>
        <p>
          El sitio web <strong>{SITE_DOMAIN}</strong> ({SITE_URL}) pertenece y es administrado por{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.location}</strong>.
        </p>
        <p>
          Correo electrónico de contacto para consultas editoriales, corrección de tarifas de colegios o solicitudes legales:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#742215] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <h2>2. Naturaleza informativa</h2>
        <p>
          Todos los contenidos, fichas de centros educativos, simulaciones de nuestra calculadora de gasto escolar anual y análisis de equipamiento publicados en {SITE_DOMAIN} tienen carácter estrictamente informativo y orientativo. No constituyen asesoría financiera, legal ni tributaria vinculante ni representan comunicados oficiales de ningún colegio privado, concertado o internacional mencionado.
        </p>

        <h2>3. Propiedad intelectual</h2>
        <p>
          Los textos, diseño, código, cálculos interactivos y estructura editorial de {SITE_DOMAIN} son propiedad de {LEGAL_OWNER.name}. Las marcas comerciales de colegios, fabricantes tecnológicos y editoriales citadas pertenecen a sus respectivos titulares y se emplean con fines puramente descriptivos e informativos.
        </p>
      </div>
    </div>
  );
}
