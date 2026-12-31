import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  ok: boolean;
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8500;
const MAX_ASINS_PER_CALL = 10;
const MAX_QUERIES_PER_CALL = 6;

const itemCache = new Map<string, CacheEntry<AmazonLiveItem>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();
const inflightRequests = new Map<string, Promise<AmazonBundleResult>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | null {
  const entry = map.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return null;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
}

function normalizeAsin(asin: string): string {
  return asin.trim().toUpperCase();
}

function isValidAsin(asin: string): boolean {
  return /^[A-Z0-9]{10}$/.test(asin);
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

async function postAmazonEndpoint(
  payload: Record<string, unknown>
): Promise<Record<string, unknown> | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchAmazonBundle(params: {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  partnerTag?: string;
}): Promise<AmazonBundleResult> {
  const partnerTag = (params.partnerTag || AMAZON_TAG_ES).trim();
  const cleanAsins = Array.from(
    new Set((params.asins || []).map(normalizeAsin).filter(isValidAsin))
  );
  const cleanQueries = Array.from(
    new Set((params.searchQueries || []).map((q) => q.trim()).filter(Boolean))
  );
  const cleanVarAsin = params.variationAsin
    ? normalizeAsin(params.variationAsin)
    : "";
  const validVarAsin = isValidAsin(cleanVarAsin) ? cleanVarAsin : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const a of cleanAsins) {
    const hit = getCached(itemCache, `${partnerTag}:${a}`);
    if (hit) items[a] = hit;
    else missingAsins.push(a);
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const hit = getCached(searchCache, `${partnerTag}:${q.toLowerCase()}`);
    if (hit) searches[q] = hit;
    else missingQueries.push(q);
  }

  let needVarAsin = "";
  if (validVarAsin) {
    const hit = getCached(variationCache, `${partnerTag}:${validVarAsin}`);
    if (hit) {
      dimensions = hit.dimensions;
      variations = hit.variations;
    } else {
      needVarAsin = validVarAsin;
    }
  }

  if (missingAsins.length === 0 && missingQueries.length === 0 && !needVarAsin) {
    const hasLive =
      Object.keys(items).length > 0 ||
      Object.values(searches).some((arr) => arr.length > 0) ||
      variations.length > 0;
    return { ok: true, live: hasLive, items, searches, dimensions, variations };
  }

  const requestKey = JSON.stringify({
    partnerTag,
    asins: missingAsins.slice().sort(),
    queries: missingQueries.slice().sort(),
    varAsin: needVarAsin,
  });

  const existing = inflightRequests.get(requestKey);
  if (existing) {
    const shared = await existing;
    return {
      ok: shared.ok,
      live:
        shared.live ||
        Object.keys(items).length > 0 ||
        Object.values(searches).some((arr) => arr.length > 0) ||
        variations.length > 0,
      items: { ...items, ...shared.items },
      searches: { ...searches, ...shared.searches },
      dimensions: dimensions.length ? dimensions : shared.dimensions,
      variations: variations.length ? variations : shared.variations,
      reason: shared.reason,
    };
  }

  const runner = (async (): Promise<AmazonBundleResult> => {
    const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CALL);
    const queryChunks = chunkArray(missingQueries, MAX_QUERIES_PER_CALL);
    const callCount = Math.max(asinChunks.length, queryChunks.length, needVarAsin ? 1 : 0);

    const fetchedItems: Record<string, AmazonLiveItem> = {};
    const fetchedSearches: Record<string, AmazonLiveItem[]> = {};
    let fetchedDimensions: string[] = [];
    let fetchedVariations: AmazonLiveVariation[] = [];
    let anyOk = false;
    let firstReason: string | undefined;

    const tasks = Array.from({ length: callCount }, async (_, idx) => {
      const batchAsins = asinChunks[idx] || [];
      const batchQueries = queryChunks[idx] || [];
      const batchVar = idx === 0 ? needVarAsin : "";

      const payload: Record<string, unknown> = {
        action: "bundle",
        country: "ES",
        partner_tag: partnerTag,
      };
      if (batchAsins.length > 0) payload.asins = batchAsins;
      if (batchQueries.length > 0) payload.search_queries = batchQueries;
      if (batchVar) payload.variation_asin = batchVar;

      const data = await postAmazonEndpoint(payload);
      if (!data || !data.ok) {
        if (!firstReason) firstReason = String(data?.reason || data?.error || "unavailable");
        return;
      }
      anyOk = true;
      if (!firstReason && typeof data.reason === "string") {
        firstReason = data.reason;
      }

      const rawItems = (data.items || {}) as Record<string, AmazonLiveItem>;
      for (const [k, v] of Object.entries(rawItems)) {
        if (v && v.asin) {
          const norm = normalizeAsin(k);
          fetchedItems[norm] = v;
          setCached(itemCache, `${partnerTag}:${norm}`, v);
        }
      }

      const rawSearches = (data.searches || {}) as Record<string, AmazonLiveItem[]>;
      for (const [q, arr] of Object.entries(rawSearches)) {
        const list = Array.isArray(arr) ? arr : [];
        fetchedSearches[q] = list;
        setCached(searchCache, `${partnerTag}:${q.toLowerCase()}`, list);
        for (const it of list) {
          if (it?.asin) {
            setCached(itemCache, `${partnerTag}:${normalizeAsin(it.asin)}`, it);
          }
        }
      }

      if (batchVar) {
        const dims = Array.isArray(data.dimensions) ? (data.dimensions as string[]) : [];
        const vars = Array.isArray(data.variations)
          ? (data.variations as AmazonLiveVariation[])
          : [];
        fetchedDimensions = dims;
        fetchedVariations = vars;
        setCached(variationCache, `${partnerTag}:${batchVar}`, {
          dimensions: dims,
          variations: vars,
        });
      }
    });

    await Promise.all(tasks);

    const hasLive =
      Object.keys(fetchedItems).length > 0 ||
      Object.values(fetchedSearches).some((arr) => arr.length > 0) ||
      fetchedVariations.length > 0;

    return {
      ok: anyOk,
      live: hasLive,
      items: fetchedItems,
      searches: fetchedSearches,
      dimensions: fetchedDimensions,
      variations: fetchedVariations,
      reason: hasLive ? undefined : firstReason,
    };
  })();

  inflightRequests.set(requestKey, runner);
  try {
    const res = await runner;
    return {
      ok: res.ok,
      live:
        res.live ||
        Object.keys(items).length > 0 ||
        Object.values(searches).some((arr) => arr.length > 0) ||
        variations.length > 0,
      items: { ...items, ...res.items },
      searches: { ...searches, ...res.searches },
      dimensions: dimensions.length ? dimensions : res.dimensions,
      variations: variations.length ? variations : res.variations,
      reason: res.reason,
    };
  } finally {
    inflightRequests.delete(requestKey);
  }
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  const norm = normalizeAsin(asin);
  if (!isValidAsin(norm)) return { dimensions: [], variations: [] };
  const cached = getCached(variationCache, `${partnerTag}:${norm}`);
  if (cached) return cached;

  const res = await fetchAmazonBundle({ variationAsin: norm, partnerTag });
  return { dimensions: res.dimensions, variations: res.variations };
}

export async function fetchAmazonSearchAlternatives(
  query: string,
  limit = 3,
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonLiveItem[]> {
  const clean = query.trim();
  if (!clean) return [];
  const cached = getCached(searchCache, `${partnerTag}:${clean.toLowerCase()}`);
  if (cached) return cached.slice(0, limit);

  const data = await postAmazonEndpoint({
    action: "search",
    country: "ES",
    partner_tag: partnerTag,
    keywords: clean,
    limit: Math.min(Math.max(limit, 1), 6),
  });
  const results = Array.isArray(data?.results)
    ? (data.results as AmazonLiveItem[])
    : [];
  setCached(searchCache, `${partnerTag}:${clean.toLowerCase()}`, results);
  return results.slice(0, limit);
}

export function formatAmazonFetchedAtEs(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      timeZone: "Europe/Madrid",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(dt);
  } catch {
    return null;
  }
}
