"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAtEs,
  type AmazonLiveItem,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

export default function AmazonProductCard({
  product,
  articleSlug,
  cluster,
}: {
  product: AmazonProductRecommendation;
  articleSlug?: string;
  cluster?: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveItem, setLiveItem] = useState<AmazonLiveItem | null>(null);
  const [alternatives, setAlternatives] = useState<AmazonLiveItem[]>([]);
  const [variations, setVariations] = useState<AmazonLiveVariation[]>([]);
  const [selectedVariation, setSelectedVariation] = useState<AmazonLiveVariation | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  useEffect(() => {
    if (region !== "ES") return;
    let active = true;

    (async () => {
      const res = await fetchAmazonBundle({
        asins: product.asinES ? [product.asinES] : undefined,
        searchQueries: [product.queryES],
        variationAsin: product.asinES || undefined,
      });
      if (!active || !res.ok) return;

      const byAsin = product.asinES ? res.items[product.asinES.toUpperCase()] : undefined;
      const searchHits = res.searches[product.queryES] || [];
      const primary = byAsin || searchHits.find((x) => x.in_stock) || searchHits[0] || null;

      if (primary) {
        setLiveItem(primary);
        setImgFailed(false);
        const altInStock = searchHits
          .filter((x) => x.asin !== primary.asin && x.in_stock)
          .slice(0, 2);
        setAlternatives(altInStock);

        if (res.variations.length > 1) {
          setVariations(res.variations);
        } else if (primary.asin && !product.asinES) {
          const varRes = await fetchAmazonVariations(primary.asin);
          if (active && varRes.variations.length > 1) {
            setVariations(varRes.variations);
          }
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [region, product.asinES, product.queryES]);

  const isEsLive = region === "ES" && Boolean(liveItem);
  const activePrice = isEsLive
    ? selectedVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPrice = isEsLive
    ? selectedVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavings = isEsLive
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isEsLive
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = isEsLive
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeImage =
    isEsLive && !imgFailed
      ? selectedVariation?.image_url ||
        liveItem?.image_large_url ||
        liveItem?.image_medium_url ||
        null
      : null;
  const activeUrl = isEsLive
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const fetchedLabel = isEsLive && activePrice ? formatAmazonFetchedAtEs(liveItem?.fetched_at) : null;

  const trackAlternativeClick = (alt: AmazonLiveItem) => {
    try {
      const visitorId = localStorage.getItem("ccec_visitor_id") || "ccec-anon";
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          visitor_id: visitorId,
          article_slug: articleSlug || null,
          article_title: alt.title || product.title,
          category: cluster || null,
          target_url: alt.detail_page_url || "",
          page_url: window.location.href,
        }),
      }).catch(() => {});
    } catch {
      // ignore
    }
  };

  return (
    <aside className="my-7 overflow-hidden rounded-2xl border border-[#dfd5c5] bg-gradient-to-br from-white via-[#fcfaf6] to-[#f7efe3] p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex rounded-full bg-[#742215] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#efe3cf]">
          {product.badge}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#7a6c60]">
          Enlace de afiliado Amazon
        </span>
      </div>

      <div className="mt-4 grid gap-5 sm:grid-cols-12 sm:items-start">
        <div className="sm:col-span-4">
          <div className="flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-[#e4ddd1] bg-white p-3">
            {activeImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={activeImage}
                alt={selectedVariation?.title || liveItem?.title || product.title}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center text-[#7a6c60]">
                <span className="text-3xl" aria-hidden="true">
                  🎒
                </span>
                <span className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                  Equipamiento Escolar
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="sm:col-span-8">
          <h3 className="font-display text-xl font-extrabold text-[#161311]">
            {product.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4f463f]">{product.subtitle}</p>

          {/* STRICT HYBRID MODE: Live price/discount/stock ONLY in ES when live price exists */}
          {region === "ES" && activePrice && (
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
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
            <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
              <p className="!mb-1 font-bold">⚠️ Temporalmente sin stock en Amazon.es</p>
              {alternatives.length > 0 ? (
                <div className="mt-2 space-y-1.5">
                  <p className="!mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-900">
                    Alternativas disponibles ahora en stock:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {alternatives.map((alt) => (
                      <a
                        key={alt.asin}
                        href={alt.detail_page_url || "#"}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        onClick={() => trackAlternativeClick(alt)}
                        className="flex items-center gap-2.5 rounded-lg border border-amber-200 bg-white p-2 transition-colors hover:border-[#742215]"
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
                              <span className="font-bold text-[#742215]">{alt.price_display}</span>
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
                  Puedes consultar disponibilidad en vendedores alternativos o revisar modelos similares en Amazon.
                </p>
              )}
            </div>
          )}

          {/* GetVariations interactive selector when >1 variation */}
          {region === "ES" && variations.length > 1 && (
            <div className="mt-3">
              <p className="!mb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e48]">
                Opciones y versiones disponibles:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {variations.slice(0, 6).map((v) => {
                  const isSelected = selectedVariation?.asin === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => {
                        setSelectedVariation(isSelected ? null : v);
                        setImgFailed(false);
                      }}
                      className={`cursor-pointer rounded-lg border px-2.5 py-1 text-left font-mono text-[10px] transition-colors ${
                        isSelected
                          ? "border-[#742215] bg-[#742215] font-bold text-[#efe3cf]"
                          : "border-[#d6cdc0] bg-white text-[#3a332e] hover:border-[#742215]"
                      }`}
                    >
                      <span>{v.label}</span>
                      {v.price_display ? ` · ${v.price_display}` : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <ul className="mt-4 space-y-1.5 text-sm text-[#322b26]">
            {product.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[#eb8228]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <AmazonButton
              queryES={product.queryES}
              queryUS={product.queryUS}
              asinES={selectedVariation?.asin || liveItem?.asin || product.asinES}
              asinUS={product.asinUS}
              liveUrl={activeUrl}
              region={region}
              onRegionChange={setRegion}
              label={product.ctaLabel}
              articleSlug={articleSlug}
              productTitle={product.title}
              cluster={cluster}
            />
          </div>

          {fetchedLabel && (
            <p className="!mb-0 mt-3 font-mono text-[10px] text-[#7a6c60]">
              Precio y disponibilidad en Amazon.es actualizados el {fetchedLabel} (sujetos a cambios).
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
