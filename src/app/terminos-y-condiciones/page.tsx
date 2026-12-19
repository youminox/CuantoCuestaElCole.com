import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso | ${SITE_DOMAIN}`,
  description: `Condiciones de uso, limitación de responsabilidad y propiedad intelectual de ${SITE_DOMAIN}, operado por ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
  robots: { index: true, follow: true },
};

export default function TerminosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="mb-6 font-mono text-xs text-[#7a6c60]">
        <Link href="/" className="hover:text-[#742215]">Inicio</Link> / <span>Términos y Condiciones</span>
      </nav>
      <h1 className="font-display text-3xl font-extrabold text-[#161311] sm:text-5xl">
        Términos y Condiciones de Uso
      </h1>
      <div className="prose-cole mt-6 space-y-4">
        <p>
          El acceso y uso del sitio web <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <strong>{LEGAL_OWNER.name}</strong> (domiciliado en {LEGAL_OWNER.location}, correo{" "}
          {LEGAL_OWNER.email}), implica la aceptación de los presentes Términos y Condiciones.
        </p>

        <h2>1. Exactitud de tarifas y precios</h2>
        <p>
          Las pensiones, matrículas, cuotas de ingreso y requisitos de admisión de los colegios listados en {SITE_DOMAIN} son referenciales y pueden variar según grado académico, sede, promociones o actualizaciones anuales de cada centro. Asimismo, los precios y disponibilidad de productos de Amazon pueden cambiar sin previo aviso en las plataformas oficiales de Amazon.es y Amazon.com.
        </p>

        <h2>2. Uso permitido</h2>
        <p>
          El usuario se compromete a utilizar la calculadora escolar, el buscador de colegios y el chat orientativo con fines lícitos y personales. Queda prohibida la extracción automatizada masiva (*scraping*) o la reproducción comercial no autorizada de nuestros textos, tablas y herramientas.
        </p>

        <h2>3. Legislación y contacto</h2>
        <p>
          Para cualquier notificación o solicitud relacionada con estos términos, escribe a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#742215] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
