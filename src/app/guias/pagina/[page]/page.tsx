import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const p = Number(page);
  return {
    title: `Guías Escolares — Página ${p} | ${SITE_DOMAIN}`,
    description: `Página ${p} del archivo de guías de pensiones escolares y comparativas de equipamiento educativo en ${SITE_DOMAIN}.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${p}/` },
    robots: { index: true, follow: true },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const p = Number(page);
  const articles = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(p) || p < 2 || p > totalPages) notFound();

  return (
    <ClusterHubView
      articles={articles}
      page={p}
      basePath="/guias/"
      headingOverride={`Todas las Guías y Comparativas — Página ${p}`}
      descriptionOverride="Archivo paginado con todas las guías activas sobre costos de colegios y comparativas de equipamiento escolar."
    />
  );
}
