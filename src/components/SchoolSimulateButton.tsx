"use client";

import { scrollToCalculator, type CalculatorPresetPayload } from "@/lib/chat-constants";

export default function SchoolSimulateButton({
  preset,
}: {
  preset: CalculatorPresetPayload;
}) {
  return (
    <button
      type="button"
      onClick={() => scrollToCalculator(preset)}
      className="cursor-pointer rounded-xl bg-[#eb8228] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#161311] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#f49642]"
    >
      Simular este colegio en la Calculadora Anual →
    </button>
  );
}
