import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { CLUSTERS, ITEMS_PER_HUB_PAGE, SITE_URL, type ClusterMeta } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  cluster,
  articles,
  page,
  basePath,
  headingOverride,
  descriptionOverride,
}: {
  cluster?: ClusterMeta;
  articles: ArticleCardDTO[];
  page: number;
  basePath: string;
  headingOverride?: string;
  descriptionOverride?: string;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = articles.slice(start, start + ITEMS_PER_HUB_PAGE);

  const featuredAmazon =
    (cluster && FEATURED_AMAZON_CATALOG[cluster.id]) ||
    FEATURED_AMAZON_CATALOG["pensiones-colegios-y-presupuesto-escolar"];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: headingOverride || cluster?.name || "Guías",
        item: `${SITE_URL}${basePath}`,
      },
    ],
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="academic-stage py-12 sm:py-16">
        <div className="academic-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex items-center gap-2 font-mono text-xs text-[#cbb9a7]" aria-label="Migas de pan">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#f8c896]">{headingOverride || cluster?.shortName || "Guías"}</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-flex rounded-full border border-[#eb8228]/50 bg-[#eb8228]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f8c896]">
              {cluster ? `${cluster.icon} Silo Temático` : "📚 Biblioteca Escolar"} · {articles.length} guías activas
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
              {headingOverride || cluster?.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#e3d5c6]">
              {descriptionOverride || cluster?.description}
            </p>
          </div>
        </div>
      </header>

      <div className="wrap mt-8">
        {/* Category Quick Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          <Link
            href="/guias/"
            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-bold ${
              !cluster
                ? "border-[#742215] bg-[#742215] text-[#efe3cf]"
                : "border-[#d6cdc0] bg-white text-[#574e48] hover:border-[#742215]"
            }`}
          >
            Todas las guías
          </Link>
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/${c.id}/`}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-bold ${
                cluster?.id === c.id
                  ? "border-[#742215] bg-[#742215] text-[#efe3cf]"
                  : "border-[#d6cdc0] bg-white text-[#574e48] hover:border-[#742215]"
              }`}
            >
              {c.icon} {c.shortName}
            </Link>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((art) => (
            <article key={art.slug} className="cole-card flex flex-col overflow-hidden">
              {art.type === "transactional" && art.requiresImage && art.image && (
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#1a0c09]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                    {art.type === "transactional" && art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía Informativa"}
                  </span>
                  <span className="font-mono text-[10px] text-[#7a6c60]">{art.readTime}</span>
                </div>
                <h2 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#161311]">
                  <Link href={`/${art.slug}/`} className="hover:text-[#742215]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#574e48] line-clamp-3">
                  {art.metaDescription}
                </p>
                <Link
                  href={`/${art.slug}/`}
                  className="mt-4 inline-flex items-center font-mono text-xs font-bold text-[#742215] hover:underline"
                >
                  Leer guía completa →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Crawl-Friendly HTML Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Paginación"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {safePage > 1 && (
              <Link
                href={safePage === 2 ? basePath : `${basePath}pagina/${safePage - 1}/`}
                className="rounded-xl border border-[#d6cdc0] bg-white px-4 py-2 font-mono text-xs font-bold text-[#161311] hover:border-[#742215]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }).map((_, idx) => {
              const p = idx + 1;
              const href = p === 1 ? basePath : `${basePath}pagina/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-bold ${
                    p === safePage
                      ? "border-[#742215] bg-[#742215] text-[#efe3cf]"
                      : "border-[#d6cdc0] bg-white text-[#161311] hover:border-[#742215]"
                  }`}
                >
                  {p}
                </Link>
              );
            })}
            {safePage < totalPages && (
              <Link
                href={`${basePath}pagina/${safePage + 1}/`}
                className="rounded-xl border border-[#d6cdc0] bg-white px-4 py-2 font-mono text-xs font-bold text-[#161311] hover:border-[#742215]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}

        <div className="mt-10">
          <AmazonProductCard product={featuredAmazon} cluster={cluster?.id} />
        </div>
      </div>
    </div>
  );
}
