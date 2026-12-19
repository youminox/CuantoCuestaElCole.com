import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}): Promise<Metadata> {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const p = Number(page);
  if (!cluster) return { title: "Categoría no encontrada" };
  return {
    title: `${cluster.name} — Página ${p} | ${SITE_DOMAIN}`,
    description: `${cluster.description} (Página ${p}).`,
    alternates: { canonical: `${SITE_URL}/${cluster.id}/pagina/${p}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  if (!cluster) notFound();

  const p = Number(page);
  const articles = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isInteger(p) || p < 2 || p > totalPages) notFound();

  return (
    <ClusterHubView
      cluster={cluster}
      articles={articles}
      page={p}
      basePath={`/${cluster.id}/`}
      headingOverride={`${cluster.name} — Página ${p}`}
    />
  );
}
