"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PREFILL_CALC_EVENT, type CalculatorPresetPayload } from "@/lib/chat-constants";

type CurrencyCode = "PEN" | "EUR" | "MXN" | "COP" | "CLP" | "USD";

interface CurrencyPreset {
  code: CurrencyCode;
  label: string;
  symbol: string;
  countryHint: string;
  admissionFee: number;
  enrollmentFee: number;
  monthlyTuition: number;
  installments: 10 | 11 | 12;
  uniforms: number;
  supplies: number;
  transport: number;
  food: number;
  familyMonthlyIncome: number;
}

const CURRENCY_PRESETS: Record<CurrencyCode, CurrencyPreset> = {
  PEN: {
    code: "PEN",
    label: "Perú (S/ PEN)",
    symbol: "S/",
    countryHint: "Referencia colegio privado bilingüe en Lima",
    admissionFee: 18000,
    enrollmentFee: 2100,
    monthlyTuition: 2100,
    installments: 10,
    uniforms: 950,
    supplies: 1900,
    transport: 3800,
    food: 2900,
    familyMonthlyIncome: 16000,
  },
  EUR: {
    code: "EUR",
    label: "España (€ EUR)",
    symbol: "€",
    countryHint: "Referencia colegio privado bilingüe en Madrid / Barcelona",
    admissionFee: 1500,
    enrollmentFee: 850,
    monthlyTuition: 900,
    installments: 10,
    uniforms: 420,
    supplies: 680,
    transport: 1550,
    food: 1650,
    familyMonthlyIncome: 5800,
  },
  MXN: {
    code: "MXN",
    label: "México (MX$ MXN)",
    symbol: "MX$",
    countryHint: "Referencia escuela privada bilingüe en CDMX / Monterrey",
    admissionFee: 45000,
    enrollmentFee: 28000,
    monthlyTuition: 19500,
    installments: 10,
    uniforms: 8500,
    supplies: 14500,
    transport: 26000,
    food: 18000,
    familyMonthlyIncome: 110000,
  },
  COP: {
    code: "COP",
    label: "Colombia (COP$)",
    symbol: "COP$",
    countryHint: "Referencia colegio bilingüe Calendario B en Bogotá / Medellín",
    admissionFee: 22000000,
    annualEnrollmentFee: 0,
    enrollmentFee: 3400000,
    monthlyTuition: 3200000,
    installments: 10,
    uniforms: 1200000,
    supplies: 2400000,
    transport: 4500000,
    food: 3600000,
    familyMonthlyIncome: 22000000,
  } as CurrencyPreset,
  CLP: {
    code: "CLP",
    label: "Chile (CLP$)",
    symbol: "CLP$",
    countryHint: "Referencia colegio particular pagado en Santiago",
    admissionFee: 3500000,
    enrollmentFee: 780000,
    monthlyTuition: 780000,
    installments: 10,
    uniforms: 360000,
    supplies: 520000,
    transport: 1200000,
    food: 950000,
    familyMonthlyIncome: 5200000,
  },
  USD: {
    code: "USD",
    label: "Internacional / Ecuador / Panamá (US$)",
    symbol: "US$",
    countryHint: "Referencia colegio internacional en dólares",
    admissionFee: 6000,
    enrollmentFee: 1100,
    monthlyTuition: 1150,
    installments: 10,
    uniforms: 450,
    supplies: 750,
    transport: 1600,
    food: 1500,
    familyMonthlyIncome: 7500,
  },
};

export default function SchoolCostCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("PEN");
  const [schoolLabel, setSchoolLabel] = useState<string>("");
  const [children, setChildren] = useState<number>(1);
  const [siblingDiscountPct, setSiblingDiscountPct] = useState<number>(10);
  const [yearsRemaining, setYearsRemaining] = useState<number>(11);

  // The 7 mandatory rubrics requested by the user
  const [enrollmentFee, setEnrollmentFee] = useState<number>(CURRENCY_PRESETS.PEN.enrollmentFee);
  const [monthlyTuition, setMonthlyTuition] = useState<number>(CURRENCY_PRESETS.PEN.monthlyTuition);
  const [installments, setInstallments] = useState<10 | 11 | 12>(10);
  const [admissionFee, setAdmissionFee] = useState<number>(CURRENCY_PRESETS.PEN.admissionFee);
  const [uniforms, setUniforms] = useState<number>(CURRENCY_PRESETS.PEN.uniforms);
  const [supplies, setSupplies] = useState<number>(CURRENCY_PRESETS.PEN.supplies);
  const [transport, setTransport] = useState<number>(CURRENCY_PRESETS.PEN.transport);
  const [food, setFood] = useState<number>(CURRENCY_PRESETS.PEN.food);
  const [familyMonthlyIncome, setFamilyMonthlyIncome] = useState<number>(
    CURRENCY_PRESETS.PEN.familyMonthlyIncome
  );

  const applyPresetPayload = (payload: CalculatorPresetPayload) => {
    const code = payload.currency || "PEN";
    const base = CURRENCY_PRESETS[code] || CURRENCY_PRESETS.PEN;
    setCurrency(code);
    setSchoolLabel(payload.schoolName || "");
    setAdmissionFee(payload.admissionFee ?? base.admissionFee);
    setEnrollmentFee(payload.enrollmentFee ?? base.enrollmentFee);
    setMonthlyTuition(payload.monthlyTuition ?? base.monthlyTuition);
    setInstallments(payload.installments ?? base.installments);
    setUniforms(payload.uniforms ?? base.uniforms);
    setSupplies(payload.supplies ?? base.supplies);
    setTransport(payload.transport ?? base.transport);
    setFood(payload.food ?? base.food);
    setFamilyMonthlyIncome(base.familyMonthlyIncome);
  };

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("ccec_calc_preset");
      if (saved) {
        const parsed = JSON.parse(saved) as CalculatorPresetPayload;
        applyPresetPayload(parsed);
        sessionStorage.removeItem("ccec_calc_preset");
      }
    } catch {
      // ignore storage errors
    }

    const onPrefill = (ev: Event) => {
      const custom = ev as CustomEvent<CalculatorPresetPayload>;
      if (custom?.detail) {
        applyPresetPayload(custom.detail);
      }
    };
    window.addEventListener(PREFILL_CALC_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_CALC_EVENT, onPrefill);
  }, []);

  const handleCurrencyChange = (next: CurrencyCode) => {
    const p = CURRENCY_PRESETS[next];
    setCurrency(next);
    setSchoolLabel("");
    setAdmissionFee(p.admissionFee);
    setEnrollmentFee(p.enrollmentFee);
    setMonthlyTuition(p.monthlyTuition);
    setInstallments(p.installments);
    setUniforms(p.uniforms);
    setSupplies(p.supplies);
    setTransport(p.transport);
    setFood(p.food);
    setFamilyMonthlyIncome(p.familyMonthlyIncome);
  };

  const sym = CURRENCY_PRESETS[currency].symbol;
  const fmt = (val: number) => `${sym} ${Math.round(val).toLocaleString("es-ES")}`;

  const calc = useMemo(() => {
    const discountFactor =
      children === 1
        ? 1
        : 1 + (children - 1) * (1 - Math.min(40, Math.max(0, siblingDiscountPct)) / 100);

    const anualMatricula = enrollmentFee * discountFactor;
    const anualPensiones = monthlyTuition * installments * discountFactor;
    const totalIngreso = admissionFee * discountFactor;
    const ingresoAmortizado = totalIngreso / Math.max(1, yearsRemaining);
    const anualUniformes = uniforms * children;
    const anualUtiles = supplies * children;
    const anualTransporte = transport * children;
    const anualAlimentacion = food * children;

    const recurringAnnual =
      anualMatricula +
      anualPensiones +
      anualUniformes +
      anualUtiles +
      anualTransporte +
      anualAlimentacion;

    const firstYearTotal = recurringAnnual + totalIngreso;
    const monthlyEquivalentRecurring = recurringAnnual / 12;
    const monthlyEquivalentAmortized = (recurringAnnual + ingresoAmortizado) / 12;

    const effortPct =
      familyMonthlyIncome > 0
        ? (monthlyEquivalentRecurring / familyMonthlyIncome) * 100
        : 0;

    const rubros = [
      { label: "Mensualidades / Pensiones", amount: anualPensiones, color: "#742215" },
      { label: "Matrícula anual", amount: anualMatricula, color: "#a83825" },
      { label: "Transporte / Movilidad", amount: anualTransporte, color: "#eb8228" },
      { label: "Alimentación / Comedor", amount: anualAlimentacion, color: "#c96e1c" },
      { label: "Útiles, libros y tech BYOD", amount: anualUtiles, color: "#574e48" },
      { label: "Uniformes escolares", amount: anualUniformes, color: "#8c7f75" },
      { label: "Cuota de ingreso (amortizada/año)", amount: ingresoAmortizado, color: "#161311" },
    ];
    const totalAmortized = recurringAnnual + ingresoAmortizado;

    return {
      firstYearTotal,
      recurringAnnual,
      totalIngreso,
      ingresoAmortizado,
      monthlyEquivalentRecurring,
      monthlyEquivalentAmortized,
      effortPct,
      rubros,
      totalAmortized,
    };
  }, [
    children,
    siblingDiscountPct,
    yearsRemaining,
    enrollmentFee,
    monthlyTuition,
    installments,
    admissionFee,
    uniforms,
    supplies,
    transport,
    food,
    familyMonthlyIncome,
  ]);

  const effortStatus =
    calc.effortPct <= 20
      ? { label: "Presupuesto Saludable (≤ 20%)", tone: "bg-emerald-100 text-emerald-900 border-emerald-300" }
      : calc.effortPct <= 30
      ? { label: "Esfuerzo Moderado-Alto (21%–30%)", tone: "bg-amber-100 text-amber-950 border-amber-300" }
      : { label: "Alerta de Sobrecarga (> 30% del ingreso)", tone: "bg-red-100 text-red-900 border-red-300" };

  return (
    <div
      id="calculadora"
      className="overflow-hidden rounded-3xl border border-[#dfd5c5] bg-white shadow-xl shadow-[#1a0c09]/5"
    >
      <div className="border-b border-[#e4ddd1] bg-[#1a0c09] px-6 py-6 text-[#efe3cf] sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex rounded-full border border-[#eb8228]/50 bg-[#eb8228]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f8c896]">
              Calculadora Escolar Anual · 7 Rubros Reales
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Calcula cuánto cuesta el colegio al año
            </h2>
            <p className="mt-1 text-sm text-[#d1c3b4]">
              {schoolLabel
                ? `Simulación precargada para: ${schoolLabel} (ajusta cualquier rubro libremente).`
                : CURRENCY_PRESETS[currency].countryHint}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(CURRENCY_PRESETS) as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleCurrencyChange(code)}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                  currency === code
                    ? "border-[#eb8228] bg-[#eb8228] text-[#161311]"
                    : "border-white/20 bg-white/5 text-[#efe3cf] hover:border-white/40"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
        {/* INPUTS (7 Rubrics + Family Parameters) */}
        <div className="space-y-5 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#574e48]">
                Hijos en el colegio
              </span>
              <select
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cdc0] bg-[#fcfaf6] px-3 py-2.5 text-sm font-semibold text-[#161311]"
              >
                <option value={1}>1 hijo</option>
                <option value={2}>2 hijos</option>
                <option value={3}>3 hijos</option>
                <option value={4}>4 hijos</option>
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#574e48]">
                Cuotas al año
              </span>
              <select
                value={installments}
                onChange={(e) => setInstallments(Number(e.target.value) as 10 | 11 | 12)}
                className="mt-1.5 w-full rounded-xl border border-[#d6cdc0] bg-[#fcfaf6] px-3 py-2.5 text-sm font-semibold text-[#161311]"
              >
                <option value={10}>10 mensualidades</option>
                <option value={11}>11 mensualidades</option>
                <option value={12}>12 mensualidades</option>
              </select>
            </label>

            <label className="block">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#574e48]">
                Dto. hermanos (%)
              </span>
              <input
                type="number"
                min={0}
                max={40}
                value={siblingDiscountPct}
                onChange={(e) => setSiblingDiscountPct(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-xl border border-[#d6cdc0] bg-[#fcfaf6] px-3 py-2.5 text-sm font-semibold text-[#161311]"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-3.5">
              <span className="font-mono text-[11px] font-bold uppercase text-[#742215]">
                1. Matrícula anual ({sym})
              </span>
              <input
                type="number"
                min={0}
                value={enrollmentFee}
                onChange={(e) => setEnrollmentFee(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-[#d6cdc0] bg-white px-3 py-2 text-sm font-bold text-[#161311]"
              />
            </label>

            <label className="block rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-3.5">
              <span className="font-mono text-[11px] font-bold uppercase text-[#742215]">
                2. Pensión / Mensualidad ({sym})
              </span>
              <input
                type="number"
                min={0}
                value={monthlyTuition}
                onChange={(e) => setMonthlyTuition(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-[#d6cdc0] bg-white px-3 py-2 text-sm font-bold text-[#161311]"
              />
            </label>

            <label className="block rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-3.5">
              <span className="font-mono text-[11px] font-bold uppercase text-[#742215]">
                3. Cuota de ingreso / Bono ({sym})
              </span>
              <input
                type="number"
                min={0}
                value={admissionFee}
                onChange={(e) => setAdmissionFee(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-[#d6cdc0] bg-white px-3 py-2 text-sm font-bold text-[#161311]"
              />
            </label>

            <label className="block rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-3.5">
              <span className="font-mono text-[11px] font-bold uppercase text-[#574e48]">
                Años de escolaridad para amortizar ingreso
              </span>
              <input
                type="number"
                min={1}
                max={14}
                value={yearsRemaining}
                onChange={(e) => setYearsRemaining(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1.5 w-full rounded-lg border border-[#d6cdc0] bg-white px-3 py-2 text-sm font-bold text-[#161311]"
              />
            </label>

            <label className="block rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-3.5">
              <span className="font-mono text-[11px] font-bold uppercase text-[#742215]">
                4. Uniformes al año ({sym})
              </span>
              <input
                type="number"
                min={0}
                value={uniforms}
                onChange={(e) => setUniforms(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-[#d6cdc0] bg-white px-3 py-2 text-sm font-bold text-[#161311]"
              />
            </label>

            <label className="block rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-3.5">
              <span className="font-mono text-[11px] font-bold uppercase text-[#742215]">
                5. Útiles, libros y tech BYOD ({sym})
              </span>
              <input
                type="number"
                min={0}
                value={supplies}
                onChange={(e) => setSupplies(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-[#d6cdc0] bg-white px-3 py-2 text-sm font-bold text-[#161311]"
              />
            </label>

            <label className="block rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-3.5">
              <span className="font-mono text-[11px] font-bold uppercase text-[#742215]">
                6. Transporte / Movilidad anual ({sym})
              </span>
              <input
                type="number"
                min={0}
                value={transport}
                onChange={(e) => setTransport(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-[#d6cdc0] bg-white px-3 py-2 text-sm font-bold text-[#161311]"
              />
            </label>

            <label className="block rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-3.5">
              <span className="font-mono text-[11px] font-bold uppercase text-[#742215]">
                7. Alimentación / Comedor anual ({sym})
              </span>
              <input
                type="number"
                min={0}
                value={food}
                onChange={(e) => setFood(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-[#d6cdc0] bg-white px-3 py-2 text-sm font-bold text-[#161311]"
              />
            </label>
          </div>

          <label className="block rounded-xl border border-[#e4ddd1] bg-[#f7f4ee] p-3.5">
            <span className="font-mono text-[11px] font-bold uppercase text-[#574e48]">
              Ingreso neto mensual familiar ({sym}) — Opcional para medir esfuerzo %
            </span>
            <input
              type="number"
              min={0}
              value={familyMonthlyIncome}
              onChange={(e) => setFamilyMonthlyIncome(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-lg border border-[#d6cdc0] bg-white px-3 py-2 text-sm font-bold text-[#161311]"
            />
          </label>
        </div>

        {/* RESULTS PANEL */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#dfd5c5] bg-[#f7f4ee] p-6 lg:col-span-5">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#742215]">
              Resumen del Presupuesto Escolar
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl bg-[#742215] p-4 text-[#efe3cf]">
                <div className="font-mono text-[10px] uppercase tracking-wider opacity-80">
                  Desembolso Total Año 1 (incl. cuota ingreso)
                </div>
                <div className="mt-1 font-display text-3xl font-extrabold text-white">
                  {fmt(calc.firstYearTotal)}
                </div>
              </div>

              <div className="rounded-2xl border border-[#dfd5c5] bg-white p-4">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#574e48]">
                  Gasto Anual Recurrente (Año 2 en adelante)
                </div>
                <div className="mt-1 font-display text-2xl font-extrabold text-[#161311]">
                  {fmt(calc.recurringAnnual)}
                </div>
                <div className="mt-1 font-mono text-xs text-[#742215]">
                  ≈ {fmt(calc.monthlyEquivalentRecurring)} / mes prorrateado a 12 meses
                </div>
              </div>
            </div>

            {familyMonthlyIncome > 0 && (
              <div className={`mt-4 rounded-xl border px-3.5 py-2.5 text-xs font-bold ${effortStatus.tone}`}>
                Esfuerzo sobre ingreso familiar: {calc.effortPct.toFixed(1)}% · {effortStatus.label}
              </div>
            )}

            {/* Breakdown Bars */}
            <div className="mt-5 space-y-2.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e48]">
                Desglose porcentual por rubro
              </p>
              {calc.rubros.map((r) => {
                const pct =
                  calc.totalAmortized > 0 ? Math.min(100, (r.amount / calc.totalAmortized) * 100) : 0;
                return (
                  <div key={r.label}>
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-[#322b26]">{r.label}</span>
                      <span className="font-mono font-bold text-[#161311]">
                        {fmt(r.amount)} ({pct.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#e4ddd1]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: r.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 border-t border-[#dfd5c5] pt-4">
            <p className="text-xs leading-relaxed text-[#574e48]">
              ¿Quieres recortar hasta un 35% en el rubro de útiles, mochilas, loncheras y tecnología BYOD?
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href="/laptops-y-chromebooks-escolares/"
                className="rounded-lg bg-[#1a0c09] px-3 py-1.5 font-mono text-[11px] font-bold text-[#efe3cf] hover:bg-[#742215]"
              >
                Chromebooks & Laptops →
              </Link>
              <Link
                href="/calculadoras-cientificas-y-graficas/"
                className="rounded-lg border border-[#d6cdc0] bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-[#161311] hover:border-[#742215]"
              >
                Calculadoras IB →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
