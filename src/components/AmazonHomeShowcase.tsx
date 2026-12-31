"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAtEs,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";

interface ShowcaseItem {
  id: string;
  badge: string;
  category: string;
  title: string;
  highlight: string;
  queryES: string;
  queryUS: string;
  icon: string;
}

const HOME_STAR_PRODUCTS: ShowcaseItem[] = [
  {
    id: "mochila-ergonomica-escolar",
    badge: "🎒 Mochila Ergonómica",
    category: "mochilas-escolares-y-ergonomia",
    title: "JanSport SuperBreak Plus — Mochila Escolar con Funda 15\"",
    highlight: "Ultraligera (0,38 kg) para respetar el 10%–15% de peso escolar recomendado.",
    queryES: "JanSport SuperBreak Plus mochila escolar",
    queryUS: "JanSport SuperBreak Plus Backpack 15 inch laptop",
    icon: "🎒",
  },
  {
    id: "calculadora-casio-classwiz",
    badge: "🧮 Calculadora Oficial",
    category: "calculadoras-cientificas-y-graficas",
    title: "Casio fx-991SP CW ClassWiz — Científica Solar",
    highlight: "Más de 540 funciones, menú en español y permitida en exámenes oficiales.",
    queryES: "Casio fx-991SP CW calculadora cientifica",
    queryUS: "Casio fx-991CW ClassWiz scientific calculator",
    icon: "🧮",
  },
  {
    id: "tablet-educativa-spen",
    badge: "✍️ Tablet con Lápiz",
    category: "tablets-ipads-y-lectores-educativos",
    title: "Samsung Galaxy Tab S6 Lite / S9 FE — Con S Pen",
    highlight: "Lápiz óptico incluido sin costo extra para apuntes, PDFs y Google Classroom.",
    queryES: "Samsung Galaxy Tab S6 Lite S Pen tablet",
    queryUS: "Samsung Galaxy Tab S6 Lite S Pen tablet",
    icon: "📱",
  },
  {
    id: "lampara-led-estudio",
    badge: "💡 Estudio Sin Fatiga",
    category: "utiles-escolares-y-zona-de-estudio",
    title: "Lámpara de Escritorio LED Regulable para Estudio",
    highlight: "Luz sin parpadeo y temperatura regulable para lectura y tareas nocturnas.",
    queryES: "lampara escritorio LED estudio regulable cuidado ocular",
    queryUS: "LED desk lamp eye caring study dimmable",
    icon: "💡",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveItem>>({});
  const [altMap, setAltMap] = useState<Record<string, AmazonLiveItem>>({});
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  useEffect(() => {
    if (region !== "ES") return;
    let active = true;

    (async () => {
      const res = await fetchAmazonBundle({
        searchQueries: HOME_STAR_PRODUCTS.map((p) => p.queryES),
      });
      if (!active || !res.ok) return;

      const nextLive: Record<string, AmazonLiveItem> = {};
      const nextAlt: Record<string, AmazonLiveItem> = {};

      for (const prod of HOME_STAR_PRODUCTS) {
        const hits = res.searches[prod.queryES] || [];
        const primary = hits.find((h) => h.in_stock) || hits[0];
        if (primary) {
          nextLive[prod.id] = primary;
          const alt = hits.find((h) => h.asin !== primary.asin && h.in_stock);
          if (alt) nextAlt[prod.id] = alt;
        }
      }

      setLiveMap(nextLive);
      setAltMap(nextAlt);
    })();

    return () => {
      active = false;
    };
  }, [region]);

  const latestFetched = useMemo(() => {
    if (region !== "ES") return null;
    const dates = Object.values(liveMap)
      .filter((x) => Boolean(x.price_display))
      .map((x) => x.fetched_at)
      .filter(Boolean)
      .sort();
    return dates.length > 0 ? formatAmazonFetchedAtEs(dates[dates.length - 1]) : null;
  }, [region, liveMap]);

  return (
    <section className="border-b border-[#e4ddd1] bg-[#fcfaf6] py-14 sm:py-16" data-reveal>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#742215] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#efe3cf]">
              Vitrina Escolar Amazon · Equipamiento Estrella
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#161311] sm:text-4xl">
              4 esenciales de la lista escolar con disponibilidad en Amazon
            </h2>
            <p className="mt-2 text-sm text-[#574e48] sm:text-base">
              Complementa el presupuesto del colegio con equipamiento duradero para primaria, secundaria y bachillerato.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setRegion((r) => (r === "ES" ? "US" : "ES"))}
            className="cursor-pointer rounded-xl border border-[#d6cdc0] bg-white px-3.5 py-2 font-mono text-xs font-semibold text-[#574e48] transition-colors hover:border-[#742215] hover:text-[#742215]"
          >
            {region === "ES"
              ? "🇪🇸 Amazon.es · Cambiar a USA/LatAm"
              : "🌎 Amazon.com · Cambiar a España"}
          </button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_STAR_PRODUCTS.map((item) => {
            const live = region === "ES" ? liveMap[item.id] : undefined;
            const alt = region === "ES" ? altMap[item.id] : undefined;
            const img =
              region === "ES" && !failedImgs[item.id]
                ? live?.image_large_url || live?.image_medium_url || null
                : null;
            const price = region === "ES" ? live?.price_display || null : null;
            const listPrice = region === "ES" ? live?.list_price_display || null : null;
            const savings = region === "ES" ? live?.savings_percentage ?? null : null;
            const inStock = region === "ES" && Boolean(live?.in_stock);
            const outOfStock = region === "ES" && Boolean(live?.is_out_of_stock);

            return (
              <article
                key={item.id}
                className="cole-card flex flex-col justify-between overflow-hidden p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#fae8cf] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#742215]">
                      {item.badge}
                    </span>
                    {region === "ES" && typeof savings === "number" && savings > 0 && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                        -{savings}%
                      </span>
                    )}
                  </div>

                  {/* White-frame HD product photo */}
                  <div className="mt-3 flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-[#ece5d9] bg-white p-3">
                    {img ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={img}
                        alt={live?.title || item.title}
                        loading="lazy"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <span className="text-4xl" aria-hidden="true">
                        {item.icon}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-base font-extrabold leading-snug text-[#161311]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#574e48]">
                    {item.highlight}
                  </p>

                  {/* STRICT HYBRID MODE: Live price ONLY in ES with live price_display */}
                  {region === "ES" && price && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-xl font-extrabold text-[#161311]">
                        {price}
                      </span>
                      {listPrice && listPrice !== price && (
                        <span className="font-mono text-[11px] text-[#7a6c60] line-through">
                          {listPrice}
                        </span>
                      )}
                      {inStock && (
                        <span className="font-mono text-[10px] font-semibold text-emerald-700">
                          ✓ En stock
                        </span>
                      )}
                    </div>
                  )}

                  {outOfStock && (
                    <div className="mt-2.5 rounded-lg border border-amber-300 bg-amber-50 p-2 text-[11px] text-amber-950">
                      <p className="font-semibold">Temporalmente sin stock</p>
                      {alt?.detail_page_url && (
                        <a
                          href={alt.detail_page_url}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="mt-1 inline-block font-mono text-[10px] font-bold text-[#742215] underline"
                        >
                          Ver alternativa en stock →
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4">
                  <AmazonButton
                    queryES={item.queryES}
                    queryUS={item.queryUS}
                    asinES={live?.asin}
                    liveUrl={region === "ES" ? live?.detail_page_url : null}
                    region={region}
                    onRegionChange={setRegion}
                    showRegionSwitch={false}
                    compact
                    label="Ver en Amazon"
                    articleSlug="home-showcase"
                    productTitle={item.title}
                    cluster={item.category}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {latestFetched && (
          <p className="mt-5 font-mono text-[11px] text-[#7a6c60]">
            Precios y disponibilidad de Amazon.es actualizados el {latestFetched} (sujetos a cambios). Enlaces de afiliado Amazon.
          </p>
        )}
      </div>
    </section>
  );
}
