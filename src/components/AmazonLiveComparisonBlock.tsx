"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAtEs,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";
import type { ArticleProduct, TransactionalSubtype } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  articleSlug: string;
  cluster: string;
  transactionalSubtype: TransactionalSubtype | null;
}

export default function AmazonLiveComparisonBlock({
  products,
  articleSlug,
  cluster,
  transactionalSubtype,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveByIndex, setLiveByIndex] = useState<Record<number, AmazonLiveItem>>({});
  const [altsByIndex, setAltsByIndex] = useState<Record<number, AmazonLiveItem[]>>({});
  const [varsByIndex, setVarsByIndex] = useState<Record<number, AmazonLiveVariation[]>>({});
  const [selectedVarByIndex, setSelectedVarByIndex] = useState<
    Record<number, AmazonLiveVariation | null>
  >({});
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [loadingVariations, setLoadingVariations] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  useEffect(() => {
    if (region !== "ES" || products.length === 0) return;
    let active = true;

    (async () => {
      const asins = products.map((p) => p.asinES).filter(Boolean) as string[];
      const searchQueries = products.map((p) => p.queryES).filter(Boolean);
      const firstAsin = products[0]?.asinES;

      const res = await fetchAmazonBundle({
        asins,
        searchQueries,
        variationAsin: firstAsin || undefined,
      });
      if (!active || !res.ok) return;

      const nextLive: Record<number, AmazonLiveItem> = {};
      const nextAlts: Record<number, AmazonLiveItem[]> = {};
      const nextVars: Record<number, AmazonLiveVariation[]> = {};

      products.forEach((prod, idx) => {
        const byAsin = prod.asinES ? res.items[prod.asinES.toUpperCase()] : undefined;
        const hits = res.searches[prod.queryES] || [];
        const primary = byAsin || hits.find((h) => h.in_stock) || hits[0];
        if (primary) {
          nextLive[idx] = primary;
          const alts = hits
            .filter((h) => h.asin !== primary.asin && h.in_stock)
            .slice(0, 2);
          if (alts.length > 0) nextAlts[idx] = alts;
        }
      });

      if (firstAsin && res.variations.length > 1) {
        nextVars[0] = res.variations;
      }

      setLiveByIndex(nextLive);
      setAltsByIndex(nextAlts);
      if (Object.keys(nextVars).length > 0) {
        setVarsByIndex((prev) => ({ ...prev, ...nextVars }));
      }

      // Auto-load variations for the first resolved product ASIN if not already loaded
      const firstResolvedAsin = nextLive[0]?.asin;
      if (firstResolvedAsin && !nextVars[0]) {
        const vRes = await fetchAmazonVariations(firstResolvedAsin);
        if (active && vRes.variations.length > 1) {
          setVarsByIndex((prev) => ({ ...prev, 0: vRes.variations }));
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [region, products]);

  const latestFetchedLabel = useMemo(() => {
    if (region !== "ES") return null;
    const timestamps = Object.values(liveByIndex)
      .filter((item) => Boolean(item.price_display))
      .map((item) => item.fetched_at)
      .filter(Boolean);
    if (timestamps.length === 0) return null;
    timestamps.sort();
    return formatAmazonFetchedAtEs(timestamps[timestamps.length - 1]);
  }, [region, liveByIndex]);

  const loadVariationsForIndex = async (idx: number, asin: string) => {
    if (varsByIndex[idx] || loadingVariations[idx]) return;
    setLoadingVariations((prev) => ({ ...prev, [idx]: true }));
    try {
      const res = await fetchAmazonVariations(asin);
      setVarsByIndex((prev) => ({ ...prev, [idx]: res.variations }));
    } finally {
      setLoadingVariations((prev) => ({ ...prev, [idx]: false }));
    }
  };

  const trackAlternativeClick = (alt: AmazonLiveItem, fallbackTitle: string) => {
    try {
      const visitorId = localStorage.getItem("ccec_visitor_id") || "ccec-anon";
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          visitor_id: visitorId,
          article_slug: articleSlug,
          article_title: alt.title || fallbackTitle,
          category: cluster,
          target_url: alt.detail_page_url || "",
          page_url: window.location.href,
        }),
      }).catch(() => {});
    } catch {
      // ignore
    }
  };

  const heading =
    transactionalSubtype === "single-product"
      ? "Análisis detallado del modelo y alternativas reales"
      : transactionalSubtype === "vs-comparison"
      ? "Análisis individual de los modelos enfrentados"
      : "Análisis profundo de los mejores modelos en Amazon";

  return (
    <section id="modelos-analizados" className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="!mb-0">{heading}</h2>

        <div className="flex flex-wrap items-center gap-2">
          {/* Tarjetas / Tabla Comparativa toggle */}
          <div
            className="inline-flex rounded-xl border border-[#d6cdc0] bg-white p-1"
            role="tablist"
            aria-label="Cambiar vista de productos"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`cursor-pointer rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                viewMode === "cards"
                  ? "bg-[#742215] text-[#efe3cf]"
                  : "text-[#574e48] hover:text-[#161311]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`cursor-pointer rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                viewMode === "table"
                  ? "bg-[#742215] text-[#efe3cf]"
                  : "text-[#574e48] hover:text-[#161311]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>

          <button
            type="button"
            onClick={() => setRegion((r) => (r === "ES" ? "US" : "ES"))}
            className="cursor-pointer rounded-xl border border-[#d6cdc0] bg-white px-3 py-2 font-mono text-[11px] font-semibold text-[#574e48] transition-colors hover:border-[#742215] hover:text-[#742215]"
          >
            {region === "ES" ? "🇪🇸 Amazon.es · Cambiar a USA/LatAm" : "🌎 Amazon.com · Cambiar a España"}
          </button>
        </div>
      </div>

      {viewMode === "table" ? (
        <div className="overflow-x-auto rounded-2xl border border-[#dfd5c5] bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-[#1a0c09] font-mono text-[11px] uppercase tracking-wider text-[#efe3cf]">
              <tr>
                <th className="px-4 py-3">Modelo</th>
                <th className="px-4 py-3">Ideal para</th>
                <th className="px-4 py-3">Destacado</th>
                <th className="px-4 py-3">
                  {region === "ES" ? "Precio / Stock" : "Disponibilidad"}
                </th>
                <th className="px-4 py-3 text-right">Enlace</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ece5d9]">
              {products.map((prod, idx) => {
                const live = region === "ES" ? liveByIndex[idx] : undefined;
                const selVar = region === "ES" ? selectedVarByIndex[idx] : null;
                const price = selVar?.price_display ?? live?.price_display ?? null;
                const listPrice = selVar?.list_price_display ?? live?.list_price_display ?? null;
                const savings = selVar?.savings_percentage ?? live?.savings_percentage ?? null;
                const inStock = selVar ? selVar.in_stock : Boolean(live?.in_stock);
                const outOfStock = selVar ? selVar.is_out_of_stock : Boolean(live?.is_out_of_stock);
                const img =
                  region === "ES" && !failedImages[idx]
                    ? selVar?.image_url || live?.image_large_url || live?.image_medium_url || null
                    : null;
                const liveUrl =
                  region === "ES"
                    ? selVar?.detail_page_url || live?.detail_page_url || null
                    : null;

                return (
                  <tr key={`${prod.name}-${idx}`} className={idx % 2 === 1 ? "bg-[#fcfaf6]" : "bg-white"}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#e4ddd1] bg-white p-1.5">
                          {img ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={img}
                              alt={prod.name}
                              loading="lazy"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [idx]: true }))
                              }
                              className="max-h-full max-w-full object-contain"
                            />
                          ) : (
                            <span className="text-lg" aria-hidden="true">
                              📚
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="inline-block rounded-full bg-[#742215] px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#efe3cf]">
                            {prod.badge || `#${idx + 1}`}
                          </span>
                          <p className="!mb-0 mt-1 font-display text-sm font-extrabold text-[#161311]">
                            {prod.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#4f463f]">{prod.bestFor}</td>
                    <td className="px-4 py-3.5 text-xs text-[#322b26]">
                      {prod.keySpecHighlight || prod.keySpecs?.[0] || "—"}
                    </td>
                    <td className="px-4 py-3.5">
                      {region === "ES" && price ? (
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-display text-base font-extrabold text-[#161311]">
                              {price}
                            </span>
                            {typeof savings === "number" && savings > 0 && (
                              <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                                -{savings}%
                              </span>
                            )}
                          </div>
                          {listPrice && listPrice !== price && (
                            <div className="font-mono text-[10px] text-[#7a6c60] line-through">
                              {listPrice}
                            </div>
                          )}
                          {inStock && (
                            <div className="font-mono text-[10px] font-semibold text-emerald-700">
                              ✓ En stock
                            </div>
                          )}
                          {outOfStock && (
                            <div className="font-mono text-[10px] font-semibold text-amber-800">
                              Sin stock
                            </div>
                          )}
                        </div>
                      ) : region === "ES" && outOfStock ? (
                        <span className="font-mono text-[11px] font-semibold text-amber-800">
                          Temporalmente sin stock
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] text-[#7a6c60]">
                          Consultar en Amazon
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <AmazonButton
                        queryES={prod.queryES}
                        queryUS={prod.queryUS}
                        asinES={selVar?.asin || live?.asin || prod.asinES}
                        asinUS={prod.asinUS}
                        liveUrl={liveUrl}
                        region={region}
                        onRegionChange={setRegion}
                        showRegionSwitch={false}
                        compact
                        label="Ver en Amazon"
                        articleSlug={articleSlug}
                        productTitle={prod.name}
                        cluster={cluster}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-6">
          {products.map((prod, idx) => {
            const live = region === "ES" ? liveByIndex[idx] : undefined;
            const selVar = region === "ES" ? selectedVarByIndex[idx] : null;
            const alts = region === "ES" ? altsByIndex[idx] || [] : [];
            const vars = region === "ES" ? varsByIndex[idx] || [] : [];

            const activePrice =
              region === "ES" ? selVar?.price_display ?? live?.price_display ?? null : null;
            const activeListPrice =
              region === "ES"
                ? selVar?.list_price_display ?? live?.list_price_display ?? null
                : null;
            const activeSavings =
              region === "ES"
                ? selVar?.savings_percentage ?? live?.savings_percentage ?? null
                : null;
            const activeInStock =
              region === "ES"
                ? selVar
                  ? selVar.in_stock
                  : Boolean(live?.in_stock)
                : false;
            const activeOutOfStock =
              region === "ES"
                ? selVar
                  ? selVar.is_out_of_stock
                  : Boolean(live?.is_out_of_stock)
                : false;
            const activeImage =
              region === "ES" && !failedImages[idx]
                ? selVar?.image_url || live?.image_large_url || live?.image_medium_url || null
                : null;
            const activeUrl =
              region === "ES"
                ? selVar?.detail_page_url || live?.detail_page_url || null
                : null;
            const resolvedAsin = selVar?.asin || live?.asin || prod.asinES;

            return (
              <div
                key={`${prod.name}-${idx}`}
                className="rounded-2xl border border-[#dfd5c5] bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#742215] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#efe3cf]">
                    {prod.badge || `#${idx + 1} Recomendado`}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#7a6c60]">
                    {region === "ES" ? "Amazon.es" : "Amazon.com"}
                  </span>
                </div>

                <div className="mt-4 grid gap-5 sm:grid-cols-12 sm:items-start">
                  {/* Product HD photo in crisp white frame */}
                  <div className="min-w-0 sm:col-span-4">
                    <div className="flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-[#e4ddd1] bg-white p-3">
                      {activeImage ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={activeImage}
                          alt={selVar?.title || live?.title || prod.name}
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [idx]: true }))
                          }
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center text-[#7a6c60]">
                          <span className="text-3xl" aria-hidden="true">
                            🎓
                          </span>
                          <span className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                            {prod.name.split(" ")[0]}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="min-w-0 sm:col-span-8">
                    <h3 className="!mt-0 !mb-1 font-display text-xl font-extrabold text-[#161311]">
                      {prod.name}
                    </h3>
                    <p className="!mb-3 text-xs font-semibold text-[#574e48]">
                      Ideal para: {prod.bestFor}
                      {prod.gradeLevel ? ` · Nivel: ${prod.gradeLevel}` : ""}
                    </p>

                    {/* STRICT HYBRID MODE: Live price/discount/stock ONLY in ES with live price */}
                    {region === "ES" && activePrice && (
                      <div className="mb-3 flex flex-wrap items-center gap-2.5">
                        <span className="font-display text-2xl font-extrabold text-[#161311]">
                          {activePrice}
                        </span>
                        {activeListPrice && activeListPrice !== activePrice && (
                          <span className="font-mono text-xs text-[#7a6c60] line-through">
                            {activeListPrice}
                          </span>
                        )}
                        {typeof activeSavings === "number" && activeSavings > 0 && (
                          <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                            -{activeSavings}%
                          </span>
                        )}
                        {activeInStock && (
                          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800">
                            ✓ En stock
                          </span>
                        )}
                      </div>
                    )}

                    {/* Out-of-stock amber alert + SearchItems alternatives */}
                    {region === "ES" && activeOutOfStock && (
                      <div className="mb-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
                        <p className="!mb-1 font-bold">⚠️ Temporalmente sin stock en Amazon.es</p>
                        {alts.length > 0 ? (
                          <div className="mt-2 space-y-1.5">
                            <p className="!mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-900">
                              Alternativas en stock ahora:
                            </p>
                            <div className="grid gap-2 sm:grid-cols-2">
                              {alts.map((alt) => (
                                <a
                                  key={alt.asin}
                                  href={alt.detail_page_url || "#"}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackAlternativeClick(alt, prod.name)}
                                  className="flex items-center gap-2 rounded-lg border border-amber-200 bg-white p-2 transition-colors hover:border-[#742215]"
                                >
                                  {(alt.image_medium_url || alt.image_large_url) && (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img
                                      src={alt.image_medium_url || alt.image_large_url || ""}
                                      alt={alt.title || "Alternativa en stock"}
                                      loading="lazy"
                                      className="h-10 w-10 shrink-0 rounded bg-white object-contain"
                                    />
                                  )}
                                  <div className="min-w-0 flex-1">
                                    <p className="!mb-0 truncate text-[11px] font-bold text-[#161311]">
                                      {alt.title || "Ver alternativa"}
                                    </p>
                                    <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px]">
                                      {alt.price_display && (
                                        <span className="font-bold text-[#742215]">
                                          {alt.price_display}
                                        </span>
                                      )}
                                      <span className="text-emerald-700">✓ En stock</span>
                                    </div>
                                  </div>
                                </a>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <p className="!mb-0 text-[11px]">
                            Revisa opciones similares disponibles directamente en Amazon.
                          </p>
                        )}
                      </div>
                    )}

                    {/* GetVariations selector */}
                    {region === "ES" && vars.length > 1 && (
                      <div className="mb-3">
                        <p className="!mb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e48]">
                          Versiones / colores disponibles:
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {vars.slice(0, 6).map((v) => {
                            const isSelected = selVar?.asin === v.asin;
                            return (
                              <button
                                key={v.asin}
                                type="button"
                                onClick={() => {
                                  setSelectedVarByIndex((prev) => ({
                                    ...prev,
                                    [idx]: isSelected ? null : v,
                                  }));
                                  setFailedImages((prev) => ({ ...prev, [idx]: false }));
                                }}
                                className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                                  isSelected
                                    ? "border-[#742215] bg-[#742215] font-bold text-[#efe3cf]"
                                    : "border-[#d6cdc0] bg-white text-[#3a332e] hover:border-[#742215]"
                                }`}
                              >
                                {v.label}
                                {v.price_display ? ` · ${v.price_display}` : ""}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {region === "ES" &&
                      live?.asin &&
                      !varsByIndex[idx] &&
                      idx > 0 && (
                        <button
                          type="button"
                          onClick={() => loadVariationsForIndex(idx, live.asin)}
                          disabled={loadingVariations[idx]}
                          className="mb-3 cursor-pointer rounded-lg border border-[#dfd5c5] bg-[#fcfaf6] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#742215] hover:border-[#742215]"
                        >
                          {loadingVariations[idx]
                            ? "Cargando versiones..."
                            : "Ver versiones / colores en Amazon.es"}
                        </button>
                      )}

                    <p className="text-sm leading-relaxed text-[#3a332e]">{prod.analysis}</p>
                  </div>
                </div>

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
                    asinES={resolvedAsin}
                    asinUS={prod.asinUS}
                    liveUrl={activeUrl}
                    region={region}
                    onRegionChange={setRegion}
                    label={`Ver ${prod.name.split("—")[0].trim()} en Amazon`}
                    articleSlug={articleSlug}
                    productTitle={prod.name}
                    cluster={cluster}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {latestFetchedLabel && (
        <p className="!mb-0 font-mono text-[11px] text-[#7a6c60]">
          Precios y disponibilidad de Amazon.es actualizados el {latestFetchedLabel} (sujetos a cambios). Enlaces de afiliado Amazon.
        </p>
      )}
    </section>
  );
}
