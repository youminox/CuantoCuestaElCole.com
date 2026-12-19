"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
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
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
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
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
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
        <div className="flex h-[515px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#efe3cf]/20 bg-[#1a0c09] text-[#efe3cf] shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#742215] px-4 py-3">
            <div>
              <p className="font-display text-sm font-extrabold text-white">Asesor Escolar IA</p>
              <p className="font-mono text-[10px] text-[#efe3cf]/85">
                CuantoCuestaElCole.com · Español
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-lg border border-white/20 px-2.5 py-1 text-xs font-semibold text-[#efe3cf] hover:bg-white/10"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#eb8228] font-medium text-[#161311]"
                    : "mr-auto border border-white/10 bg-[#2b1510] text-[#f4ebe0]"
                }`}
              >
                {m.content}
              </div>
            ))}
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
