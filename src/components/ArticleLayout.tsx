import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-[#e4ddd1] bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-[#ece5d9] bg-[#f7f4ee] px-4 py-2.5 text-left font-mono text-xs font-semibold text-[#574e48]">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#1a0c09] text-xs uppercase tracking-wider text-[#efe3cf]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#ece5d9]">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-[#fcfaf6]" : "bg-white"}>
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`px-4 py-3 text-[#3a332e] ${
                    ci === 0 ? "font-semibold text-[#161311]" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto = article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon =
    FEATURED_AMAZON_CATALOG[article.cluster] ||
    FEATURED_AMAZON_CATALOG["pensiones-colegios-y-presupuesto-escolar"];

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Análisis del modelo y alternativas"
          : article.transactionalSubtype === "vs-comparison"
          ? "Comparativa cara a cara"
          : "Análisis de los modelos recomendados",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      ...(cluster
        ? [{ "@type": "ListItem", position: 2, name: cluster.shortName, item: `${SITE_URL}/${cluster.id}/` }]
        : []),
      {
        "@type": "ListItem",
        position: cluster ? 3 : 2,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  const articleJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    inLanguage: "es",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Organization",
      name: `Equipo Editorial de ${SITE_DOMAIN}`,
      url: `${SITE_URL}/sobre-nosotros/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
  };
  if (hasPhoto && article.image) {
    articleJsonLd.image = [`${SITE_URL}${article.image}`];
  }

  const itemListJsonLd =
    article.type === "transactional" && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <div className="pb-16">
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {itemListJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
      )}

      {/* DUAL HEADER: Photo (only 20 flagship transactional) vs Clean Academic Typographic (300 others) */}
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
            {cluster && (
              <>
                <Link href={`/${cluster.id}/`} className="hover:text-white">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#f8c896]">{article.title}</span>
          </nav>

          <div
            className={`mt-6 grid gap-8 ${
              hasPhoto ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"
            }`}
          >
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#eb8228]/50 bg-[#eb8228]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f8c896]">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Escolar Independiente"}
                </span>
                {cluster && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#efe3cf]">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
                <span className="font-mono text-xs text-[#cbb9a7]">{article.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#e3d5c6]">
                {article.metaDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-xs text-[#cbb9a7]">
                <span>Por Equipo Editorial de {SITE_DOMAIN}</span>
                <span>·</span>
                <time dateTime={article.publishedAt}>Actualizado: {article.updatedAt || article.publishedAt}</time>
                <span>·</span>
                <span>{article.wordCount.toLocaleString("es-ES")} palabras</span>
              </div>
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#efe3cf]/20 bg-[#1a0c09] shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* BODY + SIDEBAR */}
      <div className="wrap mt-8 grid gap-10 lg:grid-cols-12">
        <article className="prose-cole lg:col-span-8">
          {/* Transparent Amazon Affiliate Disclosure */}
          <div className="mb-6 rounded-xl border border-[#e4ddd1] bg-white px-4 py-3 text-xs leading-relaxed text-[#574e48]">
            <strong className="text-[#161311]">Transparencia editorial:</strong> {SITE_DOMAIN} participa en el Programa de Afiliados de Amazon (España y USA/Latinoamérica). Si compras a través de nuestros enlaces podemos recibir una pequeña comisión sin coste adicional para ti.{" "}
            <Link href="/aviso-de-afiliados/" className="font-semibold text-[#742215] underline">
              Leer aviso completo
            </Link>
            .
          </div>

          {/* Direct Answer / Quick Verdict (Snippet & AI Overviews Optimized) */}
          <section className="rounded-2xl border-l-4 border-[#742215] bg-white p-5 shadow-sm sm:p-6">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#742215]">
              {article.type === "transactional" ? "Veredicto Rápido" : "Respuesta Directa"}
            </span>
            <p className="mt-2 !mb-0 text-[15px] font-medium leading-relaxed text-[#161311]">
              {article.directAnswer}
            </p>
          </section>

          {/* School Spec Badge Strip when available */}
          {article.schoolSpecBadge && (
            <div className="mt-5 grid gap-3 rounded-2xl border border-[#e4ddd1] bg-[#fcfaf6] p-4 sm:grid-cols-2 lg:grid-cols-4">
              {article.schoolSpecBadge.stageRecommended && (
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#7a6c60]">Etapa sugerida</span>
                  <p className="!mb-0 mt-0.5 text-xs font-bold text-[#161311]">
                    {article.schoolSpecBadge.stageRecommended}
                  </p>
                </div>
              )}
              {article.schoolSpecBadge.budgetTier && (
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#7a6c60]">Rango presupuesto</span>
                  <p className="!mb-0 mt-0.5 text-xs font-bold text-[#161311]">
                    {article.schoolSpecBadge.budgetTier}
                  </p>
                </div>
              )}
              {article.schoolSpecBadge.compatibility && (
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#7a6c60]">Compatibilidad</span>
                  <p className="!mb-0 mt-0.5 text-xs font-bold text-[#161311]">
                    {article.schoolSpecBadge.compatibility}
                  </p>
                </div>
              )}
              {article.schoolSpecBadge.durability && (
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#7a6c60]">Vida útil estimada</span>
                  <p className="!mb-0 mt-0.5 text-xs font-bold text-[#161311]">
                    {article.schoolSpecBadge.durability}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Table of Contents (Jump Links) */}
          {tocItems.length > 0 && (
            <nav
              aria-label="Tabla de contenidos"
              className="my-6 rounded-2xl border border-[#e4ddd1] bg-white p-5"
            >
              <p className="!mb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#742215]">
                Índice de contenidos
              </p>
              <ol className="grid gap-1.5 text-sm sm:grid-cols-2">
                {tocItems.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-flex items-baseline gap-2 text-[#3a332e] hover:text-[#742215] hover:underline"
                    >
                      <span className="font-mono text-xs font-bold text-[#eb8228]">{idx + 1}.</span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Transactional Comparison Table Above the Fold */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="scroll-mt-24">
              <h2>Tabla comparativa rápida</h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Transactional Deep Product Cards */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="scroll-mt-24 space-y-6">
              <h2>
                {article.transactionalSubtype === "single-product"
                  ? "Análisis detallado del modelo y alternativas reales"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Análisis individual de los modelos enfrentados"
                  : "Análisis profundo de los mejores modelos en Amazon"}
              </h2>

              {article.products.map((prod, idx) => (
                <div
                  key={`${prod.name}-${idx}`}
                  className="rounded-2xl border border-[#dfd5c5] bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#742215] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#efe3cf]">
                      {prod.badge || `#${idx + 1} Recomendado`}
                    </span>
                    {prod.priceRange && (
                      <span className="font-mono text-xs font-bold text-[#742215]">
                        {prod.priceRange}
                      </span>
                    )}
                  </div>

                  <h3 className="!mt-3 !mb-1 font-display text-xl font-extrabold text-[#161311]">
                    {prod.name}
                  </h3>
                  <p className="!mb-3 text-xs font-semibold text-[#574e48]">
                    Ideal para: {prod.bestFor}
                    {prod.gradeLevel ? ` · Nivel: ${prod.gradeLevel}` : ""}
                  </p>

                  <p className="text-sm leading-relaxed text-[#3a332e]">{prod.analysis}</p>

                  {prod.keySpecs?.length > 0 && (
                    <div className="my-4 rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-3.5">
                      <p className="!mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e48]">
                        Especificaciones clave
                      </p>
                      <ul className="grid gap-1.5 text-xs text-[#2c241f] sm:grid-cols-2">
                        {prod.keySpecs.map((sp) => (
                          <li key={sp} className="flex items-start gap-1.5">
                            <span className="text-[#eb8228]">▪</span>
                            <span>{sp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
                      <p className="!mb-1.5 font-mono text-[10px] font-bold uppercase text-emerald-900">
                        Puntos fuertes
                      </p>
                      <ul className="space-y-1 text-xs text-emerald-950">
                        {(prod.pros || []).map((pro) => (
                          <li key={pro}>✓ {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
                      <p className="!mb-1.5 font-mono text-[10px] font-bold uppercase text-amber-950">
                        Puntos a mejorar
                      </p>
                      <ul className="space-y-1 text-xs text-amber-950">
                        {(prod.cons || []).map((con) => (
                          <li key={con}>• {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5">
                    <AmazonButton
                      queryES={prod.queryES}
                      queryUS={prod.queryUS}
                      asinES={prod.asinES}
                      asinUS={prod.asinUS}
                      label={`Ver ${prod.name.split("—")[0].trim()} en Amazon`}
                      articleSlug={article.slug}
                      productTitle={prod.name}
                      cluster={article.cluster}
                    />
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Main Editorial Sections */}
          {(article.sections || []).map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            const isH3 = sec.level === 3;
            return (
              <section key={`${secId}-${idx}`} id={secId} className="scroll-mt-24">
                {isH3 ? <h3>{sec.heading}</h3> : <h2>{sec.heading}</h2>}
                {(sec.paragraphs || []).map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="my-4 space-y-2 rounded-xl border border-[#e4ddd1] bg-white p-4 text-sm text-[#322b26]">
                    {sec.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#742215]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="my-5 rounded-xl border border-[#eb8228]/40 bg-[#fae8cf]/45 p-4 text-sm text-[#2c241f]">
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#b85d10]">
                      {sec.callout.label}
                    </span>
                    <p className="!mb-0 mt-1 text-sm">{sec.callout.text}</p>
                  </div>
                )}
                {sec.table && <DataTable table={sec.table} />}

                {/* Contextual Amazon Card mid-article for Informational pages */}
                {article.type === "informational" && idx === 1 && (
                  <AmazonProductCard
                    product={fallbackAmazon}
                    articleSlug={article.slug}
                    cluster={article.cluster}
                  />
                )}
              </section>
            );
          })}

          {/* Fallback Amazon Card if informational had fewer than 2 sections */}
          {article.type === "informational" && (article.sections?.length || 0) < 2 && (
            <AmazonProductCard
              product={fallbackAmazon}
              articleSlug={article.slug}
              cluster={article.cluster}
            />
          )}

          {/* Buyer's Guide Section (Transactional) */}
          {article.buyersGuide?.heading && (
            <section
              id="guia-de-compra"
              className="mt-8 scroll-mt-24 rounded-2xl border border-[#dfd5c5] bg-white p-6"
            >
              <h2 className="!mt-0">{article.buyersGuide.heading}</h2>
              {(article.buyersGuide.paragraphs || []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          )}

          {/* FAQs Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="mt-10 scroll-mt-24">
              <h2>Preguntas frecuentes</h2>
              <div className="space-y-3">
                {article.faqs.map((faq, i) => (
                  <details
                    key={i}
                    open={i === 0}
                    className="group rounded-2xl border border-[#e4ddd1] bg-white p-5"
                  >
                    <summary className="cursor-pointer list-none font-display text-base font-bold text-[#161311] flex items-center justify-between gap-3">
                      <span>{faq.question}</span>
                      <span className="font-mono text-xs text-[#742215] group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="!mb-0 mt-3 text-sm leading-relaxed text-[#4f463f]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Editorial Author & Methodology Box */}
          <section className="mt-10 rounded-2xl border border-[#dfd5c5] bg-[#fcfaf6] p-5">
            <p className="!mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
              Metodología Editorial E-E-A-T · {SITE_DOMAIN}
            </p>
            <p className="!mb-2 text-xs leading-relaxed text-[#4f463f]">
              Este análisis ha sido investigado y revisado por el equipo editorial de{" "}
              <strong>{SITE_DOMAIN}</strong> (proyecto independiente de {LEGAL_OWNER.name}, {LEGAL_OWNER.location}) cruzando fichas técnicas de fabricantes, normativas escolares oficiales y opiniones verificadas de familias en España y Latinoamérica.
            </p>
            <Link href="/sobre-nosotros/" className="font-mono text-xs font-bold text-[#742215] underline">
              Cómo investigamos tarifas y productos →
            </Link>
          </section>
        </article>

        {/* STICKY SIDEBAR */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-22 space-y-6">
            <div className="rounded-2xl border border-[#dfd5c5] bg-[#1a0c09] p-5 text-[#efe3cf]">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#eb8228]">
                Herramientas Gratuitas
              </p>
              <h3 className="mt-1.5 font-display text-lg font-extrabold text-white">
                Planifica tu presupuesto escolar real
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#d1c3b4]">
                Estima matrícula, mensualidades, cuota de ingreso, uniformes, útiles, transporte y alimentación en menos de 1 minuto.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href="/calculadora/"
                  className="rounded-xl bg-[#eb8228] px-4 py-2.5 text-center font-mono text-xs font-bold uppercase tracking-wider text-[#161311] hover:bg-[#f49642]"
                >
                  Abrir Calculadora (7 rubros)
                </Link>
                <Link
                  href="/colegios/"
                  className="rounded-xl border border-white/20 px-4 py-2.5 text-center font-mono text-xs font-bold uppercase tracking-wider text-[#efe3cf] hover:border-white"
                >
                  Buscador de Colegios (84 fichas)
                </Link>
              </div>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-[#e4ddd1] bg-white p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                  Guías y Comparativas Relacionadas
                </p>
                <ul className="mt-3 divide-y divide-[#ece5d9]">
                  {related.map((rel) => (
                    <li key={rel.slug} className="py-3 first:pt-1 last:pb-0">
                      <Link
                        href={`/${rel.slug}/`}
                        className="block font-display text-sm font-bold leading-snug text-[#161311] hover:text-[#742215]"
                      >
                        {rel.title}
                      </Link>
                      <span className="mt-1 block font-mono text-[10px] text-[#7a6c60]">
                        {rel.type === "transactional" && rel.transactionalSubtype
                          ? SUBTYPE_LABELS[rel.transactionalSubtype]
                          : "Guía Informativa"}{" "}
                        · {rel.readTime}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
