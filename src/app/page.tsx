import type { Metadata } from "next";
import Link from "next/link";
import LogiosPhilosophyHero from "@/components/LogiosPhilosophyHero";
import SchoolCostCalculator from "@/components/SchoolCostCalculator";
import SchoolFinder from "@/components/SchoolFinder";
import MethodologyCompareBlock from "@/components/MethodologyCompareBlock";
import AmazonHomeShowcase from "@/components/AmazonHomeShowcase";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { getAllSchoolCards } from "@/lib/schools";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Costos de Colegios Privados, Calculadora Escolar Anual y Guías`,
  description:
    "Compara pensiones, matrículas y cuotas de ingreso de colegios privados, bilingües e internacionales en España y Latinoamérica, calcula el gasto anual en 7 rubros y elige útiles y tecnología escolar en Amazon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "7 Rubros Reales: Matrícula · Pensiones · Cuota Ingreso · Uniformes · Útiles · Transporte · Comedor",
  "Regla Financiera Escolar: mantener el gasto educativo total entre 15% y 25% del ingreso familiar",
  "84 Colegios Privados, Bilingües, Concertados e Internacionales en 9 países",
  "Bachillerato Internacional (IB) · Británico IGCSE/A-Levels · Americano AP · Francés AEFE · Alemán Abitur",
  "Normativa de devolución de cuota de ingreso (Indecopi Perú) y deducciones IRPF / SAT / SRI",
  "Peso saludable de mochila pediátrica: máximo 10% a 15% del peso corporal del niño",
];

const TICKER_ROW_2 = [
  "Casio fx-CG50 (IB) · TI-Nspire CX II-T · Casio fx-991SP CW",
  "Lenovo IdeaPad Slim 3 Chromebook · MacBook Air M3 · Apple iPad 10ª Gen · Galaxy Tab S9 FE",
  "Totto Ruedas · JanSport SuperBreak Plus · Eastpak Padded Pak'r · Kipling Seoul · Satch Pack",
  "OmieBox Bento Termo · Bentgo Kids · Yumbox Panino · Thermos Funtainer · Zojirushi",
  "Epson EcoTank · HP Smart Tank · Brother P-touch PT-H110 · BenQ MindDuo 2",
  "Amazon.es (España · charlielingan-21) y Amazon.com (USA / Latinoamérica · charlielingan-20)",
];

const COMMON_MISTAKES = [
  {
    mistake: "Presupuestar solo la pensión mensual y olvidar la cuota de ingreso y extras",
    impact: "Desfase real de +28% a +45% en el Año 1",
    fix: "Suma siempre matrícula, seguro escolar, movilidad, comedor, uniformes, libros/licencias digitales y viajes pedagógicos antes de firmar.",
  },
  {
    mistake: "Ignorar la inflación educativa anual durante 11 a 14 años de escolaridad",
    impact: "Sube 5%–9% cada año por encima del IPC general",
    fix: "Proyecta al menos un incremento compuesto anual de 6% en moneda local y deja un margen de seguridad sobre tu ingreso neto mensual.",
  },
  {
    mistake: "Comprar una calculadora gráfica con CAS para el Bachillerato Internacional (IB)",
    impact: "Prohibida en los exámenes oficiales del IB",
    fix: "Verifica que sea un modelo sin CAS con Modo Examen oficial (Casio fx-CG50 o Texas Instruments TI-Nspire CX II-T sin CAS).",
  },
  {
    mistake: "Elegir una mochila pesada con carro fijo si el colegio tiene muchas escaleras",
    impact: "Fatiga lumbar y rotura prematura de ruedas",
    fix: "Si el alumno sube pisos cada día, opta por carro desmontable o mochila ergonómica con cinturón pélvico y respaldo regulable.",
  },
  {
    mistake: "Comprar una impresora barata de cartuchos en lugar de tanque continuo",
    impact: "Gasto triple en tinta desde el segundo trimestre",
    fix: "Para tareas, láminas y etiquetas escolares, una EcoTank o Smart Tank reduce el costo por página impresa en más de un 80%.",
  },
];

const HOME_FAQS = [
  {
    q: "¿Qué rubros incluye la calculadora de gasto escolar anual de CuantoCuestaElCole.com?",
    a: "Incluye los 7 rubros reales que afrontan las familias: 1) matrícula anual, 2) mensualidades (configurable en 10, 11 o 12 cuotas), 3) cuota de ingreso o bono inicial (mostrando impacto del Año 1 y costo amortizado), 4) uniformes, 5) útiles, libros y dispositivo tecnológico BYOD, 6) transporte o movilidad escolar y 7) alimentación o comedor.",
  },
  {
    q: "¿Las tarifas de los 84 colegios del buscador son oficiales?",
    a: "Recopilamos rangos referenciales a partir de portales oficiales de los colegios, registros públicos como Identicole (MINEDU Perú), guías nacionales (Micole / El Mundo en España) y reportes educativos. Como cada institución ajusta sus aranceles anualmente por grado y sede, siempre incluimos el enlace a su fuente oficial para confirmar el tarifario vigente.",
  },
  {
    q: "¿Qué porcentaje del sueldo familiar se recomienda destinar al colegio?",
    a: "En planificación financiera familiar se recomienda que la suma total de educación (pensiones más extras escolares prorrateados a 12 meses) no supere el 15%–25% del ingreso neto mensual del hogar, para absorber sin estrés los reajustes anuales y mantener fondo de emergencia.",
  },
  {
    q: "¿Cómo funcionan los enlaces a Amazon para España y Latinoamérica?",
    a: "Detectamos automáticamente tu región para abrir Amazon.es si navegas desde España/Europa o Amazon.com si estás en Latinoamérica o Estados Unidos, incluyendo además un botón en 1 clic para cambiar de tienda en cualquier momento.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const schools = getAllSchoolCards();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Guía en español para comparar costos de colegios privados, bilingües e internacionales, calcular el presupuesto escolar anual y elegir tecnología y útiles en Amazon.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. HERO SECTION: LOGIOS AI PHILOSOPHY EFFECT (motionsites.ai/design/ai-philosophy) */}
      <LogiosPhilosophyHero
        publishedCount={published.length}
        schoolsCount={schools.length}
      />

      {/* 2. DUAL-DIRECTION 60FPS MARQUEE (prunex1.com engine) */}
      <div className="border-y border-[#e4ddd1] bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-[#161311]"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#742215]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b85d10]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8c7f75]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE 7-RUBRIC ANNUAL SCHOOL COST CALCULATOR */}
      <section className="wrap py-12 sm:py-16" data-reveal>
        <SchoolCostCalculator />
      </section>

      {/* 4. INTERACTIVE SCHOOL DIRECTORY FINDER (Country / City / District / Level) */}
      <section className="border-y border-[#e4ddd1] bg-[#fcfaf6] py-14 sm:py-20" data-reveal>
        <div className="wrap">
          <SchoolFinder schools={schools} initialLimit={9} />
        </div>
      </section>

      {/* 4B. LIVE AMAZON HOME SHOWCASE (4 STAR SCHOOL EQUIPMENT PRODUCTS) */}
      <AmazonHomeShowcase />

      {/* 5. MANDATORY FEATURED PHOTO COMPARISONS GALLERY (ONLY 20 requiresImage: true .webp < 100 KB) */}
      {photoComparisons.length > 0 && (
        <section className="border-b border-[#e4ddd1] bg-white py-14 sm:py-20" data-reveal>
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#1a0c09] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f8c896]">
                  Equipamiento Escolar Estrella · {photoComparisons.length} Guías con Fotografía
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#161311] sm:text-4xl">
                  Comparativas principales de tecnología y útiles escolares
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-[#574e48] sm:text-base">
                  Nuestra selección de análisis comerciales en Amazon para ahorrar en la vuelta a clases: Chromebooks, iPads, calculadoras IB, mochilas ergonómicas, loncheras térmicas e impresoras EcoTank.
                </p>
              </div>
              <Link
                href="/guias/"
                className="rounded-xl border border-[#d6cdc0] bg-[#f7f4ee] px-4 py-2.5 font-display text-xs font-bold text-[#161311] hover:border-[#742215]"
              >
                Ver catálogo completo →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((art) => (
                <article key={art.slug} className="cole-card flex flex-col overflow-hidden">
                  <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#1a0c09]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                      {art.transactionalSubtype ? SUBTYPE_LABELS[art.transactionalSubtype] : "Comparativa"}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#161311]">
                      <Link href={`/${art.slug}/`} className="hover:text-[#742215]">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#574e48] line-clamp-2">
                      {art.metaDescription}
                    </p>
                    <Link
                      href={`/${art.slug}/`}
                      className="mt-3 inline-flex items-center font-mono text-[11px] font-bold text-[#742215] hover:underline"
                    >
                      Ver análisis →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. 8 THEMATIC SILO HUBS */}
      <section className="wrap py-14 sm:py-20" data-reveal>
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full bg-[#fae8cf] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#742215]">
            8 Categorías Especializadas
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#161311] sm:text-4xl">
            Explora por presupuesto escolar o equipamiento educativo
          </h2>
          <p className="mt-2 text-sm text-[#574e48] sm:text-base">
            Cada silo combina guías prácticas de ahorro y normativa educativa con análisis profundos de productos reales en Amazon.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/${c.id}/`}
              className="cole-card flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{c.icon}</span>
                  <span className="rounded-full bg-[#f7f4ee] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#742215]">
                    {clusterCounts.get(c.id) || 0} guías
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-extrabold text-[#161311]">
                  {c.shortName}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#574e48]">{c.tagline}</p>
              </div>
              <span className="mt-4 font-mono text-[11px] font-bold text-[#742215]">
                Entrar al hub →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. INTERACTIVE METHODOLOGY COMPARE BLOCK */}
      <section className="wrap pb-14 sm:pb-20" data-reveal>
        <MethodologyCompareBlock />
      </section>

      {/* 8. COMMON BUDGETING & GEAR MISTAKES */}
      <section className="border-y border-[#e4ddd1] bg-white py-14 sm:py-20" data-reveal>
        <div className="wrap">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#742215] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#efe3cf]">
              Evita Sobrecostos Ocultos
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#161311] sm:text-4xl">
              5 errores costosos al elegir colegio y lista escolar
            </h2>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#e4ddd1]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#1a0c09] font-mono text-xs uppercase tracking-wider text-[#efe3cf]">
                <tr>
                  <th className="px-4 py-3.5">Error frecuente</th>
                  <th className="px-4 py-3.5">Impacto en tu bolsillo</th>
                  <th className="px-4 py-3.5">Cómo evitarlo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ece5d9]">
                {COMMON_MISTAKES.map((m, i) => (
                  <tr key={m.mistake} className={i % 2 === 1 ? "bg-[#fcfaf6]" : "bg-white"}>
                    <td className="px-4 py-3.5 font-semibold text-[#161311]">{m.mistake}</td>
                    <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#742215]">
                      {m.impact}
                    </td>
                    <td className="px-4 py-3.5 text-[#4f463f]">{m.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8">
            <AmazonProductCard
              product={FEATURED_AMAZON_CATALOG["calculadoras-cientificas-y-graficas"]}
              cluster="calculadoras-cientificas-y-graficas"
            />
          </div>
        </div>
      </section>

      {/* 9. FEATURED INFORMATIONAL GUIDES + FAQS */}
      <section className="wrap py-14 sm:py-20" data-reveal>
        {featuredInfo.length > 0 && (
          <div className="mb-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#fae8cf] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#742215]">
                  Guías Informativas Destacadas
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#161311] sm:text-4xl">
                  Pensiones, leyes educativas y presupuestos por país
                </h2>
              </div>
              <Link
                href="/guias/"
                className="font-mono text-xs font-bold text-[#742215] hover:underline"
              >
                Explorar todas las guías →
              </Link>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredInfo.map((art) => (
                <article key={art.slug} className="cole-card flex flex-col justify-between p-5">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b85d10]">
                      Guía Escolar · {art.readTime}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#161311]">
                      <Link href={`/${art.slug}/`} className="hover:text-[#742215]">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#574e48] line-clamp-3">
                      {art.metaDescription}
                    </p>
                  </div>
                  <Link
                    href={`/${art.slug}/`}
                    className="mt-4 font-mono text-xs font-bold text-[#742215] hover:underline"
                  >
                    Leer guía →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}

        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-extrabold text-[#161311]">
            Preguntas frecuentes sobre {SITE_DOMAIN}
          </h2>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-2xl border border-[#e4ddd1] bg-white p-5"
              >
                <summary className="cursor-pointer list-none font-display text-base font-bold text-[#161311] flex items-center justify-between gap-3">
                  <span>{f.q}</span>
                  <span className="font-mono text-xs text-[#742215] group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#574e48]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
