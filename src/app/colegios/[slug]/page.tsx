import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import SchoolSimulateButton from "@/components/SchoolSimulateButton";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import {
  formatSchoolMoney,
  getAllSchools,
  getRelatedSchools,
  getSchoolBySlug,
} from "@/lib/schools";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  return getAllSchools().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) return { title: "Colegio no encontrado" };

  const title = `${school.name} (${school.city}): Pensión, Matrícula y Cuota de Ingreso`;
  const description = `Ficha informativa de ${school.name} en ${school.district}, ${school.city} (${school.country}). Pensión referencial ${formatSchoolMoney(school.monthlyTuition, school.currencySymbol)}, cuota de ingreso, metodología ${school.methodology} y requisitos de admisión.`;

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/colegios/${school.slug}/` },
    robots: { index: true, follow: true },
  };
}

export default async function SchoolProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();

  const recurringAnnual =
    school.annualEnrollmentFee +
    school.monthlyTuition * school.installmentsPerYear +
    school.estimatedAnnualExtras;
  const firstYearTotal = recurringAnnual + school.admissionFee;
  const relatedSchools = getRelatedSchools(school, 4);
  const relatedArticles = getPublishedArticlesByCluster(school.recommendedCluster).slice(0, 4);
  const amazonRec =
    FEATURED_AMAZON_CATALOG[school.recommendedCluster] ||
    FEATURED_AMAZON_CATALOG["pensiones-colegios-y-presupuesto-escolar"];

  const canonicalUrl = `${SITE_URL}/colegios/${school.slug}/`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Colegios", item: `${SITE_URL}/colegios/` },
      { "@type": "ListItem", position: 3, name: school.name, item: canonicalUrl },
    ],
  };

  const schoolJsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: school.name,
    url: canonicalUrl,
    description: school.summary,
    address: {
      "@type": "PostalAddress",
      addressLocality: school.city,
      addressRegion: school.district,
      addressCountry: school.countryCode,
    },
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd) }}
      />

      <header className="academic-stage py-10 sm:py-14">
        <div className="academic-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#cbb9a7]"
            aria-label="Migas de pan"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <Link href="/colegios/" className="hover:text-white">
              Colegios
            </Link>
            <span>/</span>
            <span className="text-[#f8c896]">{school.name}</span>
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#eb8228]/50 bg-[#eb8228]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f8c896]">
              {school.typeLabel}
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#efe3cf]">
              📍 {school.district}, {school.city} ({school.country})
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            {school.name}: Tarifas, Metodología y Admisión
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#e3d5c6]">{school.summary}</p>

          <div className="mt-6">
            <SchoolSimulateButton
              preset={{
                schoolName: `${school.name} (${school.city})`,
                currency: school.currency,
                admissionFee: school.admissionFee,
                enrollmentFee: school.annualEnrollmentFee,
                monthlyTuition: school.monthlyTuition,
                installments: school.installmentsPerYear,
              }}
            />
          </div>
        </div>
      </header>

      <div className="wrap mt-8 grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {/* Tariff Summary Table */}
          <section className="overflow-hidden rounded-2xl border border-[#e4ddd1] bg-white shadow-sm">
            <div className="border-b border-[#ece5d9] bg-[#fcfaf6] px-6 py-4">
              <h2 className="font-display text-2xl font-extrabold text-[#161311]">
                Tarifas referenciales de {school.name}
              </h2>
              <p className="mt-1 text-xs text-[#574e48]">
                Valores orientativos actualizados a {school.updatedAt} en moneda local ({school.currency}). Confirma el arancel exacto por grado en el portal oficial del colegio.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[#1a0c09] font-mono text-xs uppercase tracking-wider text-[#efe3cf]">
                  <tr>
                    <th className="px-5 py-3">Concepto escolar</th>
                    <th className="px-5 py-3">Monto estimado</th>
                    <th className="px-5 py-3">Frecuencia / Notas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ece5d9]">
                  <tr>
                    <td className="px-5 py-3.5 font-semibold text-[#161311]">Cuota de ingreso / Bono</td>
                    <td className="px-5 py-3.5 font-mono font-bold text-[#742215]">
                      {school.admissionFee > 0
                        ? formatSchoolMoney(school.admissionFee, school.currencySymbol)
                        : "Sin cuota / Concertado"}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#574e48]">Pago único al ingresar</td>
                  </tr>
                  <tr className="bg-[#fcfaf6]">
                    <td className="px-5 py-3.5 font-semibold text-[#161311]">Matrícula anual</td>
                    <td className="px-5 py-3.5 font-mono font-bold text-[#161311]">
                      {formatSchoolMoney(school.annualEnrollmentFee, school.currencySymbol)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#574e48]">1 vez por año lectivo</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-semibold text-[#161311]">Pensión / Mensualidad</td>
                    <td className="px-5 py-3.5 font-mono font-bold text-[#161311]">
                      {formatSchoolMoney(school.monthlyTuition, school.currencySymbol)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#574e48]">
                      {school.installmentsPerYear} cuotas al año
                    </td>
                  </tr>
                  <tr className="bg-[#fcfaf6]">
                    <td className="px-5 py-3.5 font-semibold text-[#161311]">
                      Extras anuales (uniformes, útiles, comedor/movilidad ref.)
                    </td>
                    <td className="px-5 py-3.5 font-mono font-bold text-[#161311]">
                      {formatSchoolMoney(school.estimatedAnnualExtras, school.currencySymbol)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#574e48]">Estimación media anual</td>
                  </tr>
                  <tr className="bg-[#fae8cf]/45">
                    <td className="px-5 py-3.5 font-extrabold text-[#161311]">
                      Costo estimado Año 1 (con ingreso)
                    </td>
                    <td className="px-5 py-3.5 font-mono text-base font-extrabold text-[#742215]">
                      {formatSchoolMoney(firstYearTotal, school.currencySymbol)}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-[#742215]">
                      Recurrente Año 2+: {formatSchoolMoney(recurringAnnual, school.currencySymbol)} (≈ US${" "}
                      {school.usdApproxAnnual.toLocaleString("es-ES")}/año)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Methodology, Levels & Languages */}
          <section className="rounded-2xl border border-[#e4ddd1] bg-white p-6">
            <h2 className="font-display text-2xl font-extrabold text-[#161311]">
              Ubicación, Metodología y Niveles Educativos
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-4">
                <span className="font-mono text-[10px] font-bold uppercase text-[#742215]">
                  Metodología principal
                </span>
                <p className="mt-1 text-sm font-bold text-[#161311]">{school.methodology}</p>
              </div>
              <div className="rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-4">
                <span className="font-mono text-[10px] font-bold uppercase text-[#742215]">
                  Niveles ofrecidos
                </span>
                <p className="mt-1 text-sm font-bold text-[#161311]">{school.levels.join(" · ")}</p>
              </div>
              <div className="rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-4">
                <span className="font-mono text-[10px] font-bold uppercase text-[#742215]">
                  Idiomas curriculares
                </span>
                <p className="mt-1 text-sm font-bold text-[#161311]">{school.languages.join(", ")}</p>
              </div>
              <div className="rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-4">
                <span className="font-mono text-[10px] font-bold uppercase text-[#742215]">
                  Acreditaciones
                </span>
                <p className="mt-1 text-sm font-bold text-[#161311]">
                  {school.accreditations.join(" · ")}
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-sm text-[#3a332e]">
              {school.infrastructureHighlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#742215]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Admission Requirements */}
          <section className="rounded-2xl border border-[#e4ddd1] bg-white p-6">
            <h2 className="font-display text-2xl font-extrabold text-[#161311]">
              Requisitos habituales de admisión
            </h2>
            <ol className="mt-4 space-y-2.5 text-sm text-[#3a332e]">
              {school.admissionRequirements.map((req, idx) => (
                <li key={req} className="flex items-start gap-3">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#742215] font-mono text-[11px] font-bold text-[#efe3cf]">
                    {idx + 1}
                  </span>
                  <span>{req}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Verified Sources */}
          <section className="rounded-2xl border border-[#e4ddd1] bg-[#fcfaf6] p-6">
            <h2 className="font-display text-xl font-extrabold text-[#161311]">
              Fuentes de información y transparencia
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {school.sources.map((src) => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="font-semibold text-[#742215] underline"
                  >
                    {src.label} ↗
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-[#574e48]">
              {SITE_DOMAIN} es un medio independiente sin vínculo comercial con {school.name}. Los montos representan promedios referenciales para ayudarte a planificar tu presupuesto familiar antes de solicitar el tarifario oficial.
            </p>
          </section>

          <AmazonProductCard product={amazonRec} cluster={school.recommendedCluster} />
        </div>

        <aside className="space-y-6 lg:col-span-4">
          {relatedSchools.length > 0 && (
            <div className="rounded-2xl border border-[#e4ddd1] bg-white p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                Otros colegios en {school.country}
              </p>
              <ul className="mt-3 divide-y divide-[#ece5d9]">
                {relatedSchools.map((rs) => (
                  <li key={rs.slug} className="py-3 first:pt-1 last:pb-0">
                    <Link
                      href={`/colegios/${rs.slug}/`}
                      className="block font-display text-sm font-bold text-[#161311] hover:text-[#742215]"
                    >
                      {rs.name}
                    </Link>
                    <span className="mt-0.5 block font-mono text-[11px] text-[#574e48]">
                      {rs.district} · {formatSchoolMoney(rs.monthlyTuition, rs.currencySymbol)}/mes
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {relatedArticles.length > 0 && (
            <div className="rounded-2xl border border-[#e4ddd1] bg-white p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                Guías de equipamiento recomendado
              </p>
              <ul className="mt-3 divide-y divide-[#ece5d9]">
                {relatedArticles.map((art) => (
                  <li key={art.slug} className="py-3 first:pt-1 last:pb-0">
                    <Link
                      href={`/${art.slug}/`}
                      className="block font-display text-sm font-bold text-[#161311] hover:text-[#742215]"
                    >
                      {art.title}
                    </Link>
                    <span className="mt-0.5 block font-mono text-[10px] text-[#7a6c60]">
                      {art.readTime}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
