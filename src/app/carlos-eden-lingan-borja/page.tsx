import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_DOMAIN}`,
  description:
    "Declaración de titularidad legal, propósito editorial en presupuestos escolares, trayectoria con You Minox, Venzzio y Proflimsa y contacto oficial de Carlos Eden Lingan Borja en CuantoCuestaElCole.com.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: PAGE_URL,
    siteName: SITE_DOMAIN,
    title: `Carlos Eden Lingan Borja — Propietario y Director Editorial de ${SITE_DOMAIN}`,
    description:
      "Conoce al fundador y responsable legal de CuantoCuestaElCole.com, guía independiente de pensiones de colegios privados, calculadora escolar anual y equipamiento educativo.",
  },
  robots: { index: true, follow: true },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": PAGE_URL,
  url: PAGE_URL,
  name: `Carlos Eden Lingan Borja — Titular y Director Editorial de ${SITE_DOMAIN}`,
  description:
    "Perfil oficial de titularidad legal, dirección editorial y contacto directo de CuantoCuestaElCole.com.",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Propietario Legal y Director Editorial",
    knowsAbout: [
      "Comparación de pensiones, matrículas y cuotas de ingreso de colegios privados e internacionales",
      "Modelado del presupuesto escolar anual para familias en España y Latinoamérica",
      "Evaluación técnica de calculadoras IB/EBAU, laptops BYOD y equipamiento educativo",
      "Edición web independiente bajo directrices Google E-E-A-T",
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
            / <span className="text-[#eb8228]">Titular de {SITE_DOMAIN}</span>
          </nav>

          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#eb8228]/40 bg-[#742215] font-display text-2xl font-extrabold text-[#efe3cf] shadow-lg">
            CL
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            CARLOS EDEN LINGAN BORJA
          </h1>
          <p className="mt-3 text-lg font-medium text-[#efe3cf] sm:text-xl">
            Más conocido como <span className="text-[#eb8228]">Charlie Lingan</span>, creador,
            titular legal y director editorial de {SITE_DOMAIN}, portal de referencia en pensiones
            de colegios y presupuesto escolar anual.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#efe3cf]">
              Estándar Google E-E-A-T
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#efe3cf]">
              Políticas de Google AdSense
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
          <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#742215]">
            Titularidad Legal y Propósito Escolar
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#161311] sm:text-3xl">
            Quién dirige {SITE_DOMAIN} y por qué ordenamos el gasto escolar familiar
          </h2>
          <div className="prose-cole mt-5">
            <p>
              La propiedad íntegra, administración legal y responsabilidad editorial de{" "}
              <strong>{SITE_DOMAIN}</strong> pertenecen a{" "}
              <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>, radicado
              en {LEGAL_OWNER.location}. Esta página pública formaliza la autoría institucional del
              sitio en consonancia con las directrices <strong>E-E-A-T de Google</strong>, las
              políticas para editores de <strong>Google AdSense</strong> y el{" "}
              <strong>Acuerdo Operativo de Amazon Afiliados</strong>, garantizando trazabilidad
              absoluta ante familias, centros educativos y lectores hispanohablantes.
            </p>
            <p>
              El proyecto nació al observar una fricción recurrente cada temporada de admisiones en
              España y Latinoamérica: los tarifarios de colegios privados, concertados, bilingües e
              internacionales suelen publicarse de forma fragmentada, y la cuota mensual rara vez
              permite anticipar el desembolso real del año lectivo cuando se suman la cuota de
              ingreso, la matrícula anual, el comedor, el transporte escolar, los manuales Cambridge
              o IB y el equipamiento tecnológico solicitado por grado.
            </p>
            <p>
              En {SITE_NAME} reunimos fichas comparativas verificadas de decenas de colegios, una
              calculadora escolar anual desglosada en siete rubros y análisis técnicos independientes
              sobre portátiles BYOD, Chromebooks, tablets con lápiz digital, calculadoras aceptadas
              en exámenes oficiales, mochilas ergonómicas, loncheras térmicas e impresoras EcoTank en
              Amazon. Así ayudamos a madres y padres a proyectar su presupuesto educativo con cifras
              realistas y elegir equipamiento duradero que ahorra tiempo y dinero a lo largo del
              ciclo escolar.
            </p>
          </div>
        </article>

        {/* Block 2: Asymmetric Split — Business Trajectory (7) + Editorial Compliance (5) */}
        <div className="grid gap-8 lg:grid-cols-12">
          <section className="cole-card p-7 sm:p-8 lg:col-span-7">
            <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#b85d10]">
              Credenciales Empresariales del Fundador
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#161311]">
              Experiencia empresarial detrás de {SITE_DOMAIN}: You Minox, Venzzio y Proflimsa
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#574e48]">
              El rigor organizativo que aplicamos al auditar pensiones escolares y listas de útiles
              se apoya en la carrera de Charlie Lingan como emprendedor digital y constructor de
              marcas consolidadas. Su recorrido combina creación de negocios en línea, gestión
              comercial y dirección de operaciones respaldadas por tres marcas clave de su historial
              empresarial:
            </p>

            <div className="mt-6 space-y-3.5">
              <div className="rounded-2xl border border-[#e4ddd1] bg-[#f7f4ee] p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold text-[#161311]">You Minox</h3>
                  <span className="rounded-full bg-[#fae8cf] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                    Ecosistema Digital
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#574e48]">
                  Iniciativa enfocada en desarrollar portales informativos, comparadores de costos y
                  calculadoras prácticas que resuelven consultas cotidianas con arquitectura limpia.
                </p>
              </div>

              <div className="rounded-2xl border border-[#e4ddd1] bg-[#f7f4ee] p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold text-[#161311]">Venzzio</h3>
                  <span className="rounded-full bg-[#fae8cf] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                    Construcción de Marca
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#574e48]">
                  Marca empresarial forjada con visión de largo plazo, atención al detalle en la
                  propuesta de valor y estándares de confianza frente al cliente final.
                </p>
              </div>

              <div className="rounded-2xl border border-[#e4ddd1] bg-[#f7f4ee] p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-extrabold text-[#161311]">Proflimsa</h3>
                  <span className="rounded-full bg-[#fae8cf] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                    Gestión Corporativa
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#574e48]">
                  Referencia de actividad empresarial consolidada que refuerza la disciplina
                  administrativa, la formalidad documental y la seriedad editorial del proyecto.
                </p>
              </div>
            </div>
          </section>

          <aside className="cole-card flex flex-col justify-between p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#742215]">
                Metodología y Financiación
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#161311]">
                Rigor editorial en nuestras fichas de colegios, calculadoras y comparativas escolares
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#574e48]">
                Ninguna institución educativa ni fabricante de papelería o tecnología paga para
                modificar las fichas o evaluaciones publicadas en {SITE_DOMAIN}. El sostenimiento
                del buscador de colegios y de la calculadora escolar se cubre mediante anuncios
                contextuales de <strong>Google AdSense</strong> y comisiones del programa de{" "}
                <strong>Amazon Afiliados</strong>, sin incrementar el precio para las familias.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#3a332e]">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#742215]" />
                  <span>Verificación periódica de pensiones y matrículas frente a fuentes oficiales.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#742215]" />
                  <span>Criterios reales de exámenes IB, EBAU/PAU y SAT al evaluar calculadoras.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#742215]" />
                  <span>Independencia editorial total respecto a colegios y marcas reseñadas.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-[#e4ddd1] pt-4 text-xs text-[#574e48]">
              Documentación complementaria:{" "}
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
              <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#eb8228]">
                Atención a Familias y Colegios
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                Canal directo para padres de familia, colegios y correcciones en {SITE_DOMAIN}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#cfc1b1]">
                Si deseas reportar la actualización anual de una pensión, sugerir la incorporación de
                un centro educativo a nuestro directorio, plantear una corrección técnica en las
                guías escolares o enviar una propuesta comercial, escribe al correo oficial del
                titular:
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
              <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#eb8228]">
                Sitio Institucional del Titular
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                Explora la red editorial de Charlie Lingan más allá del presupuesto escolar
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#cfc1b1]">
                Si te interesa conocer la historia emprendedora, el portafolio completo de marcas y
                otras publicaciones especializadas creadas por Carlos Eden Lingan Borja, visita la{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-semibold text-white underline decoration-[#eb8228] decoration-2 underline-offset-4 hover:text-[#fae8cf]"
                >
                  web oficial de Charlie Lingan
                </a>
                , espacio central donde comparte su trayectoria empresarial y sus proyectos
                digitales vigentes.
              </p>
              <div className="mt-5 font-mono text-xs text-[#a89684]">
                Responsable legal: {LEGAL_OWNER.name} · {LEGAL_OWNER.location}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
