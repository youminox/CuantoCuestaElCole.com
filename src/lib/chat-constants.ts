export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/cuantocuestaelcole-chat";

export const OPEN_CHAT_EVENT = "ccec-open-chat";
export const PREFILL_CALC_EVENT = "ccec-prefill-calc";

export interface CalculatorPresetPayload {
  schoolName?: string;
  currency?: "PEN" | "EUR" | "MXN" | "COP" | "CLP" | "USD";
  admissionFee?: number;
  enrollmentFee?: number;
  monthlyTuition?: number;
  installments?: 10 | 11 | 12;
  uniforms?: number;
  supplies?: number;
  transport?: number;
  food?: number;
}

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToCalculator(preset?: CalculatorPresetPayload) {
  if (typeof window === "undefined") return;
  if (preset) {
    try {
      sessionStorage.setItem("ccec_calc_preset", JSON.stringify(preset));
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(PREFILL_CALC_EVENT, { detail: preset }));
  }
  const el = document.getElementById("calculadora");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/calculadora/";
  }
}

export function scrollToSchoolFinder() {
  if (typeof window === "undefined") return;
  const el = document.getElementById("buscador-colegios");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/colegios/";
  }
}
