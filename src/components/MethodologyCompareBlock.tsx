"use client";

import { useState } from "react";
import Link from "next/link";

const SYSTEMS = [
  {
    id: "ib",
    label: "Bachillerato Internacional (IB)",
    costLevel: "Alto (US$ 9,000 – 24,000 / año)",
    languages: "Bilingüe o Trilingüe (inglés + español + 3.º idioma)",
    exams: "Monografía, Teoría del Conocimiento (TdC), CAS y exámenes globales de 6 materias.",
    gearRequired: "Calculadora gráfica sin CAS (Casio fx-CG50 o TI-Nspire CX II-T) + laptop BYOD.",
    bestFor: "Familias que buscan acceso directo a universidades en Europa, EE. UU., Canadá o convalidación fluida si cambian de país.",
    ctaHref: "/calculadoras-cientificas-y-graficas/",
    ctaLabel: "Ver calculadoras aprobadas IB →",
  },
  {
    id: "britanico",
    label: "Sistema Británico (IGCSE / A-Levels)",
    costLevel: "Alto (US$ 10,000 – 19,000 / año)",
    languages: "Inmersión en inglés británico desde los 3 años",
    exams: "Exámenes externos Cambridge IGCSE a los 16 años y especialización profunda en 3–4 A-Levels.",
    gearRequired: "Laptop o tablet escolar + uniforme británico estricto y libros Cambridge.",
    bestFor: "Estudiantes con vocación clara temprana (ingeniería, medicina, economía) que apuntan a Reino Unido o Europa.",
    ctaHref: "/colegios/",
    ctaLabel: "Explorar colegios británicos →",
  },
  {
    id: "americano",
    label: "Sistema Americano (AP / High School)",
    costLevel: "Muy Alto (US$ 13,000 – 26,000 / año)",
    languages: "Inglés americano nativo + español",
    exams: "US High School Diploma, cursos College Board AP (Advanced Placement) y preparación SAT/ACT.",
    gearRequired: "MacBook Air o Chromebook resistente + calculadora gráfica TI-84 Plus CE / TI-Nspire.",
    bestFor: "Familias con proyección a universidades de Estados Unidos, deporte universitario y flexibilidad de créditos.",
    ctaHref: "/laptops-y-chromebooks-escolares/",
    ctaLabel: "Ver portátiles recomendados BYOD →",
  },
  {
    id: "nacional",
    label: "Bilingüe Nacional / Concertado",
    costLevel: "Moderado (US$ 2,500 – 9,500 / año)",
    languages: "Español + inglés intensivo (Cambridge B2/C1)",
    exams: "Selectividad/EBAU (España), PAES (Chile), ICFES (Colombia) o admisión universitaria local.",
    gearRequired: "Calculadora científica ClassWiz (Casio fx-991SP CW), mochila ergonómica y tablet o Chromebook económico.",
    bestFor: "Padres que buscan equilibrio entre presupuesto sostenible, inglés certificado y excelencia en pruebas nacionales.",
    ctaHref: "/pensiones-colegios-y-presupuesto-escolar/",
    ctaLabel: "Ver guías de presupuesto escolar →",
  },
];

export default function MethodologyCompareBlock() {
  const [selected, setSelected] = useState(SYSTEMS[0].id);
  const current = SYSTEMS.find((s) => s.id === selected) || SYSTEMS[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-[#dfd5c5] bg-[#1a0c09] p-6 text-[#efe3cf] sm:p-10">
      <div className="max-w-2xl">
        <span className="inline-flex rounded-full border border-[#eb8228]/50 bg-[#eb8228]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f8c896]">
          Comparador de Metodologías
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
          ¿Qué sistema educativo conviene según tu presupuesto y metas?
        </h2>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {SYSTEMS.map((sys) => (
          <button
            key={sys.id}
            type="button"
            onClick={() => setSelected(sys.id)}
            className={`cursor-pointer rounded-xl border px-4 py-2.5 font-display text-xs font-bold transition-colors sm:text-sm ${
              sys.id === selected
                ? "border-[#eb8228] bg-[#eb8228] text-[#161311]"
                : "border-white/15 bg-white/5 text-[#efe3cf] hover:border-white/40"
            }`}
          >
            {sys.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#eb8228]">
            Rango anual típico
          </span>
          <p className="mt-1 font-display text-base font-bold text-white">{current.costLevel}</p>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#eb8228]">
            Idiomas
          </span>
          <p className="mt-1 text-sm text-[#e4d7c8]">{current.languages}</p>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#eb8228]">
            Evaluación oficial
          </span>
          <p className="mt-1 text-sm text-[#e4d7c8]">{current.exams}</p>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#eb8228]">
            Equipamiento exigido
          </span>
          <p className="mt-1 text-sm text-[#e4d7c8]">{current.gearRequired}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-2xl text-sm text-[#d9cbbd]">
          <strong className="text-white">Ideal para:</strong> {current.bestFor}
        </p>
        <Link
          href={current.ctaHref}
          className="rounded-xl bg-[#efe3cf] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#5e190e] hover:bg-white"
        >
          {current.ctaLabel}
        </Link>
      </div>
    </div>
  );
}
