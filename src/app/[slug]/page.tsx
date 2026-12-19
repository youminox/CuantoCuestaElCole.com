import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import ClusterHubView from "@/components/ClusterHubView";
import {
  getAllRenderableSlugs,
  getArticleBySlug,
  getPublishedArticlesByCluster,
  getRelatedPublishedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const clusterSlugs = CLUSTERS.map((c) => ({ slug: c.id }));
  const articleSlugs = getAllRenderableSlugs().map((slug) => ({ slug }));
  return [...clusterSlugs, ...articleSlugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const cluster = getClusterById(slug);
  if (cluster) {
    return {
      title: `${cluster.name} | ${SITE_DOMAIN}`,
      description: cluster.description,
      alternates: { canonical: `${SITE_URL}/${cluster.id}/` },
      robots: { index: true, follow: true },
    };
  }

  const article = getArticleBySlug(slug);
  if (!article) return { title: "Página no encontrada" };

  const publishedNow = isArticlePublished(article);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: canonicalUrl },
    // STRICT ISR VAULT RULE: vault articles before releaseAt emit noindex, follow
    robots: publishedNow ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      ...(article.requiresImage && article.image
        ? { images: [{ url: `${SITE_URL}${article.image}`, alt: article.imageAlt || article.title }] }
        : {}),
    },
  };
}

export default async function DynamicSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const cluster = getClusterById(slug);
  if (cluster) {
    const articles = getPublishedArticlesByCluster(cluster.id);
    return (
      <ClusterHubView
        cluster={cluster}
        articles={articles}
        page={1}
        basePath={`/${cluster.id}/`}
      />
    );
  }

  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedPublishedArticles(article, 6);
  return <ArticleLayout article={article} related={related} />;
}
