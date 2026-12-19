import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías Escolares y Comparativas | ${SITE_DOMAIN}`,
  description:
    "Explora todas las guías activas de pensiones de colegios, presupuestos educativos y análisis de laptops, tablets, calculadoras IB, mochilas y útiles en Amazon.",
  alternates: { canonical: `${SITE_URL}/guias/` },
  robots: { index: true, follow: true },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex();
  return (
    <ClusterHubView
      articles={articles}
      page={1}
      basePath="/guias/"
      headingOverride="Todas las Guías y Comparativas Escolares"
      descriptionOverride="Archivo editorial actualizado con análisis de pensiones por país y ciudad, normativa educativa y comparativas técnicas de tecnología y útiles escolares."
    />
  );
}
