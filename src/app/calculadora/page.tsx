import type { Metadata } from "next";
import Link from "next/link";
import SchoolCostCalculator from "@/components/SchoolCostCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Gasto Escolar Anual (7 Rubros) | ${SITE_DOMAIN}`,
  description:
    "Calcula cuánto cuesta el colegio al año sumando matrícula, mensualidades (10–12 cuotas), cuota de ingreso, uniformes, útiles, transporte y alimentación en PEN, EUR, MXN, COP, CLP o USD.",
  alternates: { canonical: `${SITE_URL}/calculadora/` },
  robots: { index: true, follow: true },
};

export default function CalculadoraPage() {
  return (
    <div className="pb-16">
      <header className="academic-stage py-10 sm:py-14">
        <div className="academic-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex items-center gap-2 font-mono text-xs text-[#cbb9a7]" aria-label="Migas de pan">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#f8c896]">Calculadora Escolar Anual</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Calculadora de Gasto Escolar Anual en 7 Rubros
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#e3d5c6]">
            Simula el desembolso real del primer año (con cuota de ingreso o bono) y el presupuesto recurrente prorrateado a 12 meses para España y Latinoamérica.
          </p>
        </div>
      </header>

      <div className="wrap mt-8 space-y-10">
        <SchoolCostCalculator />
        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["laptops-y-chromebooks-escolares"]}
          cluster="laptops-y-chromebooks-escolares"
        />
      </div>
    </div>
  );
}
