import type { Metadata } from "next";
import Link from "next/link";
import SchoolFinder from "@/components/SchoolFinder";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getAllSchoolCards } from "@/lib/schools";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador de Colegios Privados, Bilingües e Internacionales | ${SITE_DOMAIN}`,
  description:
    "Explora 84 fichas detalladas de colegios privados, bilingües, concertados e internacionales en Perú, España, México, Colombia, Chile, Argentina, Ecuador, Panamá y Costa Rica.",
  alternates: { canonical: `${SITE_URL}/colegios/` },
  robots: { index: true, follow: true },
};

export default function ColegiosDirectoryPage() {
  const schools = getAllSchoolCards();

  return (
    <div className="pb-16">
      <header className="academic-stage py-12 sm:py-16">
        <div className="academic-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex items-center gap-2 font-mono text-xs text-[#cbb9a7]" aria-label="Migas de pan">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#f8c896]">Directorio de Colegios</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Buscador de Colegios por País, Ciudad, Distrito y Nivel
          </h1>
          <p className="mt-3 max-w-3xl text-base text-[#e3d5c6]">
            Compara pensiones mensuales, matrículas, cuotas de ingreso, metodologías (IB, Británico, Americano, Francés, Alemán, Nacional Bilingüe) y requisitos de admisión en {schools.length} colegios referentes de España y Latinoamérica.
          </p>
        </div>
      </header>

      <div className="wrap mt-8 space-y-12">
        <SchoolFinder schools={schools} initialLimit={24} showFullHeader={false} />
        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["pensiones-colegios-y-presupuesto-escolar"]}
          cluster="pensiones-colegios-y-presupuesto-escolar"
        />
      </div>
    </div>
  );
}
