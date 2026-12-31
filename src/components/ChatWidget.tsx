"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatRecommendedProduct {
  id: string;
  asin?: string | null;
  badge?: string;
  title: string;
  subtitle?: string;
  category?: string;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean;
  is_out_of_stock?: boolean;
  fetched_at?: string | null;
  live?: boolean;
  region?: AmazonStoreRegion;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor escolar de CuantoCuestaElCole.com. Cuéntame en qué país o ciudad buscas colegio, qué presupuesto anual quieres calcular o qué laptop, tablet, calculadora o mochila escolar necesitas, y te ayudo al instante.";

const INITIAL_SUGGESTIONS = [
  "¿Cuánto cuesta un colegio bilingüe privado en Lima o Madrid?",
  "¿Qué calculadora gráfica está aprobada para el Bachillerato Internacional (IB)?",
  "¿Qué laptop o tablet conviene para secundaria (BYOD)?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("ccec-visitor");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    try {
      let vid = localStorage.getItem("ccec_visitor_id");
      if (!vid) {
        vid = `ccec-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("ccec_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const trackProductClick = (prod: ChatRecommendedProduct) => {
    try {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: visitorId,
          article_slug: prod.id || prod.asin || "chat-product",
          article_title: prod.title,
          category: prod.category || "chat-amazon",
          target_url: prod.url,
          page_url: window.location.href,
        }),
      }).catch(() => {});
    } catch {
      // ignore tracking errors
    }
  };

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este momento. Intenta de nuevo en unos segundos o usa nuestra Calculadora Escolar Anual.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error de conexión temporal. Puedes explorar el Buscador de Colegios y la Calculadora de 7 Rubros directamente en la página.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[560px] w-[385px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#efe3cf]/20 bg-[#1a0c09] text-[#efe3cf] shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#742215] px-4 py-3">
            <div>
              <p className="font-display text-sm font-extrabold text-white">Asesor Escolar IA</p>
              <p className="font-mono text-[10px] text-[#efe3cf]/85">
                CuantoCuestaElCole.com · {region === "ES" ? "Amazon.es" : "Amazon.com"}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setRegion((r) => (r === "ES" ? "US" : "ES"))}
                className="cursor-pointer rounded-lg border border-white/20 px-2 py-1 font-mono text-[10px] font-semibold text-[#efe3cf] hover:bg-white/10"
                title="Cambiar tienda Amazon"
              >
                {region === "ES" ? "🇪🇸 ES" : "🌎 US"}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-lg border border-white/20 px-2.5 py-1 text-xs font-semibold text-[#efe3cf] hover:bg-white/10"
                aria-label="Cerrar chat"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
            {messages.map((m, i) => {
              const products = m.recommended_products || [];
              const hasAnyLiveEsPrice = products.some(
                (p) => (p.region || region) === "ES" && p.live === true && Boolean(p.price_display)
              );
              return (
                <div key={i} className="space-y-2">
                  <div
                    className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      m.role === "user"
                        ? "ml-auto bg-[#eb8228] font-medium text-[#161311]"
                        : "mr-auto border border-white/10 bg-[#2b1510] text-[#f4ebe0]"
                    }`}
                  >
                    {m.content}
                  </div>

                  {m.role === "assistant" && products.length > 0 && (
                    <div className="mr-auto max-w-[95%] space-y-2 pt-0.5">
                      {products.map((prod, pi) => {
                        const imgKey = `${i}-${pi}-${prod.id}`;
                        const prodRegion = prod.region || region;
                        const showLivePrice =
                          prodRegion === "ES" && prod.live === true && Boolean(prod.price_display);
                        const showImg =
                          Boolean(prod.image_url) && !failedImages[imgKey];

                        return (
                          <div
                            key={imgKey}
                            className="flex items-start gap-2.5 rounded-xl border border-[#efe3cf]/15 bg-[#25120d] p-2.5"
                          >
                            {showImg && (
                              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1.5">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={prod.image_url!}
                                  alt={prod.title}
                                  loading="lazy"
                                  onError={() =>
                                    setFailedImages((prev) => ({ ...prev, [imgKey]: true }))
                                  }
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              {prod.badge && (
                                <span className="inline-block rounded-full bg-[#742215] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#f8c896]">
                                  {prod.badge}
                                </span>
                              )}
                              <p className="mt-1 line-clamp-2 font-display text-xs font-bold leading-snug text-white">
                                {prod.title}
                              </p>

                              {showLivePrice && (
                                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                  <span className="font-display text-sm font-extrabold text-[#f8c896]">
                                    {prod.price_display}
                                  </span>
                                  {prod.list_price_display &&
                                    prod.list_price_display !== prod.price_display && (
                                      <span className="font-mono text-[10px] text-[#cbb9a7] line-through">
                                        {prod.list_price_display}
                                      </span>
                                    )}
                                  {typeof prod.savings_percentage === "number" &&
                                    prod.savings_percentage > 0 && (
                                      <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-300">
                                        -{prod.savings_percentage}%
                                      </span>
                                    )}
                                  {prod.in_stock && (
                                    <span className="font-mono text-[9px] font-semibold text-emerald-300">
                                      ✓ En stock
                                    </span>
                                  )}
                                </div>
                              )}

                              {prodRegion === "ES" && prod.is_out_of_stock && (
                                <p className="mt-1 font-mono text-[10px] text-amber-300">
                                  Temporalmente sin stock
                                </p>
                              )}

                              <a
                                href={prod.url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                onClick={() => trackProductClick(prod)}
                                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#eb8228] px-2.5 py-1 font-mono text-[10px] font-bold text-[#161311] transition-colors hover:bg-[#f49642]"
                              >
                                <span>Ver en {prodRegion === "ES" ? "Amazon.es" : "Amazon.com"}</span>
                                <span aria-hidden="true">→</span>
                              </a>
                            </div>
                          </div>
                        );
                      })}
                      {hasAnyLiveEsPrice && (
                        <p className="px-1 font-mono text-[9px] text-[#b6a596]">
                          Precios en Amazon.es sujetos a cambios · Enlaces de afiliado.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {loading && (
              <div className="mr-auto rounded-2xl border border-white/10 bg-[#2b1510] px-3.5 py-2 font-mono text-xs text-[#efe3cf]/80">
                Calculando respuesta...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && !loading && (
            <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#22100c] px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="cursor-pointer rounded-full border border-[#efe3cf]/20 bg-white/5 px-2.5 py-1 text-left text-[11px] text-[#efe3cf] hover:border-[#eb8228]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-[#1a0c09] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta por colegios, costos o útiles..."
              className="flex-1 rounded-xl border border-white/15 bg-[#2b1510] px-3 py-2 text-xs text-white placeholder-[#b6a596] focus:border-[#eb8228] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="cursor-pointer rounded-xl bg-[#eb8228] px-3.5 py-2 font-mono text-xs font-bold text-[#161311] disabled:opacity-40"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cursor-pointer flex items-center gap-2.5 rounded-full border border-[#efe3cf]/30 bg-[#742215] px-4 py-3 font-display text-sm font-bold text-[#efe3cf] shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-[#5e190e]"
          aria-label="Abrir chat asesor escolar"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#eb8228]" />
          <span>Asesor Escolar IA</span>
        </button>
      )}
    </div>
  );
}
