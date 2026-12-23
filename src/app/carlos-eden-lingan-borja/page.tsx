import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce la titularidad legal, el propósito editorial, las credenciales empresariales y el contacto oficial de CuantoCuestaElCole.com, proyecto propiedad de Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: PAGE_URL,
    siteName: SITE_DOMAIN,
    title: `Carlos Eden Lingan Borja — Titular y Director Editorial de ${SITE_DOMAIN}`,
    description:
      "Declaración de propiedad, transparencia E-E-A-T y contacto oficial de Carlos Eden Lingan Borja (Charlie Lingan) en CuantoCuestaElCole.com.",
  },
  robots: { index: true, follow: true },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": PAGE_URL,
  url: PAGE_URL,
  name: `Carlos Eden Lingan Borja — Titular y Responsable Editorial de ${SITE_DOMAIN}`,
  description:
    "Página oficial de identificación del propietario, trayectoria empresarial y dirección editorial de CuantoCuestaElCole.com.",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Titular Legal y Director Editorial",
    knowsAbout: [
      "Planificación del presupuesto escolar familiar",
      "Comparación de pensiones y matrículas de colegios privados e internacionales",
      "Selección técnica de equipamiento educativo y tecnología escolar",
      "Edición digital independiente bajo estándares E-E-A-T",
    ],
    affiliation: [
      { "@type": "Organization", name: "You Minox" },
      { "@type": "Organization", name: "Venzzio" },
      { "@type": "Organization", name: "Proflimsa" },
    ],
  },
};

export default function OwnerProfilePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Layout Variant 3: Centered Academic Monograph Header */}
      <section className="academic-stage border-b border-[#3b1c15] py-14 sm:py-20">
        <div className="academic-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl text-center">
          <nav className="mb-6 font-mono text-xs text-[#cfc1b1]">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>{" "}
            / <span className="text-[#eb8228]">Titular y Dirección Editorial</span>
          </nav>

          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#eb8228]/40 bg-[#742215] font-display text-2xl font-extrabold text-[#efe3cf] shadow-lg">
            CL
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            CARLOS EDEN LINGAN BORJA
          </h1>
          <p className="mt-3 text-lg font-medium text-[#efe3cf] sm:text-xl">
            Más conocido como <span className="text-[#eb8228]">Charlie Lingan</span> — Fundador,
            Propietario Legal y Director Editorial de {SITE_DOMAIN}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#efe3cf]">
              Google E-E-A-T
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#efe3cf]">
              Google AdSense
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#efe3cf]">
              Acuerdo Operativo de Amazon Afiliados
            </span>
          </div>
        </div>
      </section>

      {/* Main Centered Editorial Dossier */}
      <div className="wrap max-w-5xl py-12 sm:py-16 space-y-10">
        {/* Block 1: Clear Identity + Real Niche Purpose */}
        <article className="cole-card p-7 sm:p-10">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#742215]">
            Identidad Legal y Misión Educativa
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#161311] sm:text-3xl">
            Transparencia financiera para familias que eligen colegio y equipamiento escolar
          </h2>
          <div className="prose-cole mt-5">
            <p>
              <strong>{SITE_DOMAIN}</strong> es un proyecto editorial independiente cuya titularidad
              legal, operación y dirección de contenidos recaen directamente en{" "}
              <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>, con sede
              en {LEGAL_OWNER.location}. Publicamos esta ficha verificada para que padres de
              familia, instituciones educativas y plataformas colaboradoras conozcan con exactitud
              quién responde por cada dato, cálculo y guía de compra del portal.
            </p>
            <p>
              Elegir un colegio privado, concertado, bilingüe o internacional en Latinoamérica o
              España implica una de las decisiones presupuestarias más exigentes de un hogar. Sin
              embargo, comparar el costo real del año escolar suele ser complicado: la pensión
              mensual rara vez refleja por sí sola el peso de la cuota de ingreso, la matrícula
              anual, los seguros, la movilidad, el comedor, los textos oficiales de Cambridge o IB y
              el equipamiento obligatorio por grado.
            </p>
            <p>
              {SITE_NAME} existe para ordenar esa información en un solo lugar con datos claros y
              herramientas útiles: fichas comparativas de colegios, una calculadora anual de siete
              rubros y análisis honestos de portátiles BYOD, tablets con lápiz óptico, calculadoras
              aprobadas para exámenes oficiales, mochilas ergonómicas y útiles escolares en Amazon.
              Nuestro propósito es ayudar a las familias a planificar con tranquilidad, evitar
              gastos imprevistos y comprar equipamiento duradero sin pagar de más.
            </p>
          </div>
        </article>

        {/* Block 2: Asymmetric Split — Business Trajectory (7) + Editorial Compliance (5) */}
        <div className="grid gap-8 lg:grid-cols-12">
          <section className="cole-card p-7 sm:p-8 lg:col-span-7">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#b85d10]">
              Trayectoria Empresarial
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#161311]">
              Respaldo emprendedor y marcas consolidadas
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#574e48]">
              Además de dirigir proyectos editoriales enfocados en decisiones prácticas del
              consumidor, Charlie Lingan es un emprendedor digital y constructor de marcas
              consolidadas. Su recorrido empresarial integra operación comercial, creación de
              productos digitales y gestión orientada al largo plazo a través de referencias como:
            </p>

            <div className="mt-6 space-y-3.5">
              <div className="rounded-2xl border border-[#e4ddd1] bg-[#f7f4ee] p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold text-[#161311]">You Minox</h3>
                  <span className="rounded-full bg-[#fae8cf] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                    Proyectos Digitales
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#574e48]">
                  Estructura emprendedora dedicada a idear, lanzar y escalar plataformas web útiles,
                  calculadoras especializadas y medios temáticos independientes.
                </p>
              </div>

              <div className="rounded-2xl border border-[#e4ddd1] bg-[#f7f4ee] p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold text-[#161311]">Venzzio</h3>
                  <span className="rounded-full bg-[#fae8cf] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                    Marca Comercial
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#574e48]">
                  Marca consolidada dentro de su portafolio emprendedor, orientada a calidad
                  percibida, confianza del cliente y ejecución comercial disciplinada.
                </p>
              </div>

              <div className="rounded-2xl border border-[#e4ddd1] bg-[#f7f4ee] p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold text-[#161311]">Proflimsa</h3>
                  <span className="rounded-full bg-[#fae8cf] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                    Trayectoria Corporativa
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#574e48]">
                  Referente empresarial de operación consolidada que respalda el criterio de rigor,
                  formalidad y cumplimiento aplicado en cada publicación del sitio.
                </p>
              </div>
            </div>
          </section>

          <aside className="cole-card flex flex-col justify-between p-7 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#742215]">
                Política de Transparencia
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#161311]">
                Criterio Editorial e Independencia
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#574e48]">
                {SITE_DOMAIN} opera de forma completamente independiente de los centros educativos y
                fabricantes reseñados. Nuestros ingresos provienen exclusivamente de{" "}
                <strong>Google AdSense</strong> y del programa de{" "}
                <strong>Amazon Afiliados</strong> (bajo el Acuerdo Operativo vigente), lo que nos
                permite ofrecer calculadoras y comparativas gratuitas sin comprometer la
                imparcialidad de nuestros análisis.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#3a332e]">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#742215]" />
                  <span>Contraste de tarifas escolares con fuentes institucionales públicas.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#742215]" />
                  <span>Revisión de normativas reales de exámenes (IB, EBAU/PAU, SAT).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#742215]" />
                  <span>Cero pagos de colegios o marcas por posicionamiento en rankings.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-[#e4ddd1] pt-4 text-xs text-[#574e48]">
              Consulta también:{" "}
              <Link href="/sobre-nosotros/" className="font-semibold text-[#742215] underline">
                Metodología
              </Link>
              ,{" "}
              <Link href="/aviso-de-afiliados/" className="font-semibold text-[#742215] underline">
                Aviso de Afiliados
              </Link>{" "}
              y{" "}
              <Link href="/aviso-legal/" className="font-semibold text-[#742215] underline">
                Aviso Legal
              </Link>
              .
            </div>
          </aside>
        </div>

        {/* Block 3: Bottom Dual-Action Official Contact + Official Website (Single Dofollow Link) */}
        <section className="overflow-hidden rounded-[24px] border border-[#3b1c15] bg-[#1a0c09] text-[#efe3cf] shadow-md">
          <div className="grid divide-y divide-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-7 sm:p-9">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#eb8228]">
                Contacto Oficial Directo
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                Escríbenos directamente
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#cfc1b1]">
                Si eres padre de familia, representante de admisiones de un colegio o tienes una
                sugerencia editorial, actualización de tarifario o consulta comercial, puedes
                contactar directamente con el propietario y equipo editorial en:
              </p>
              <div className="mt-5">
                <a
                  href="mailto:info@charlielingan.com"
                  className="inline-flex items-center rounded-xl border border-[#eb8228]/50 bg-[#742215] px-5 py-3 font-mono text-sm font-bold text-white transition hover:bg-[#5e190e]"
                >
                  info@charlielingan.com
                </a>
              </div>
            </div>

            <div className="bg-[#25100c] p-7 sm:p-9">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#eb8228]">
                Portal del Fundador
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                Más proyectos y perfil profesional
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#cfc1b1]">
                Para conocer en profundidad la trayectoria emprendedora, los proyectos web en
                marcha y la visión editorial de Carlos Eden Lingan Borja, puedes visitar la{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-semibold text-white underline decoration-[#eb8228] decoration-2 underline-offset-4 hover:text-[#fae8cf]"
                >
                  web oficial de Charlie Lingan
                </a>
                , donde se centraliza su actividad profesional y su red de publicaciones digitales.
              </p>
              <p className="mt-5 font-mono text-xs text-[#a89684]">
                Titular: {LEGAL_OWNER.name} · {LEGAL_OWNER.location}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
