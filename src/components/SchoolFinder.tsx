"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { SchoolCardDTO } from "@/lib/types";
import { scrollToCalculator } from "@/lib/chat-constants";

function formatMoney(amount: number, sym: string) {
  return `${sym} ${Math.round(amount).toLocaleString("es-ES")}`;
}

export default function SchoolFinder({
  schools,
  initialLimit = 12,
  showFullHeader = true,
}: {
  schools: SchoolCardDTO[];
  initialLimit?: number;
  showFullHeader?: boolean;
}) {
  const [country, setCountry] = useState<string>("TODOS");
  const [city, setCity] = useState<string>("TODAS");
  const [district, setDistrict] = useState<string>("TODOS");
  const [level, setLevel] = useState<string>("TODOS");
  const [query, setQuery] = useState<string>("");
  const [showAll, setShowAll] = useState<boolean>(initialLimit >= schools.length);

  const countries = useMemo(
    () => Array.from(new Set(schools.map((s) => s.country))).sort(),
    [schools]
  );

  const cities = useMemo(() => {
    const base = country === "TODOS" ? schools : schools.filter((s) => s.country === country);
    return Array.from(new Set(base.map((s) => s.city))).sort();
  }, [schools, country]);

  const districts = useMemo(() => {
    const base = schools.filter(
      (s) =>
        (country === "TODOS" || s.country === country) &&
        (city === "TODAS" || s.city === city)
    );
    return Array.from(new Set(base.map((s) => s.district))).sort();
  }, [schools, country, city]);

  const levels = ["Inicial / Infantil", "Primaria / Básica", "Secundaria / Bachillerato / IB"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return schools.filter((s) => {
      if (country !== "TODOS" && s.country !== country) return false;
      if (city !== "TODAS" && s.city !== city) return false;
      if (district !== "TODOS" && s.district !== district) return false;
      if (level !== "TODOS") {
        const joined = s.levels.join(" ").toLowerCase();
        if (level.startsWith("Inicial") && !/inicial|infantil|preescolar/.test(joined)) return false;
        if (level.startsWith("Primaria") && !/primaria|básica/.test(joined)) return false;
        if (
          level.startsWith("Secundaria") &&
          !/secundaria|eso|media|bachillerato|ib|preparatoria/.test(joined)
        ) {
          return false;
        }
      }
      if (q) {
        const hay = `${s.name} ${s.country} ${s.city} ${s.district} ${s.methodology} ${s.typeLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [schools, country, city, district, level, query]);

  const displayed = showAll ? filtered : filtered.slice(0, initialLimit);

  return (
    <div id="buscador-colegios">
      {showFullHeader && (
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex rounded-full bg-[#742215] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#efe3cf]">
              Directorio Interactivo · {schools.length} Colegios en 9 Países
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#161311] sm:text-4xl">
              Buscador de colegios privados, bilingües e internacionales
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#574e48] sm:text-base">
              Filtra por país, ciudad, distrito y nivel educativo para comparar pensiones, matrículas, cuota de ingreso y metodología de cada institución.
            </p>
          </div>
          <Link
            href="/colegios/"
            className="rounded-xl border border-[#d6cdc0] bg-white px-4 py-2.5 font-display text-xs font-bold text-[#161311] hover:border-[#742215]"
          >
            Ver los {schools.length} colegios →
          </Link>
        </div>
      )}

      {/* FILTER BAR */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-[#dfd5c5] bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">
        <label className="block">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e48]">
            País
          </span>
          <select
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              setCity("TODAS");
              setDistrict("TODOS");
            }}
            className="mt-1 w-full rounded-xl border border-[#d6cdc0] bg-[#fcfaf6] px-3 py-2 text-sm font-semibold text-[#161311]"
          >
            <option value="TODOS">Todos los países ({countries.length})</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e48]">
            Ciudad
          </span>
          <select
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setDistrict("TODOS");
            }}
            className="mt-1 w-full rounded-xl border border-[#d6cdc0] bg-[#fcfaf6] px-3 py-2 text-sm font-semibold text-[#161311]"
          >
            <option value="TODAS">Todas las ciudades</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e48]">
            Distrito / Zona
          </span>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#d6cdc0] bg-[#fcfaf6] px-3 py-2 text-sm font-semibold text-[#161311]"
          >
            <option value="TODOS">Todos los distritos</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e48]">
            Nivel Educativo
          </span>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#d6cdc0] bg-[#fcfaf6] px-3 py-2 text-sm font-semibold text-[#161311]"
          >
            <option value="TODOS">Todos los niveles</option>
            {levels.map((lv) => (
              <option key={lv} value={lv}>
                {lv}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#574e48]">
            Buscar colegio o método
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ej. Markham, IB, Británico..."
            className="mt-1 w-full rounded-xl border border-[#d6cdc0] bg-[#fcfaf6] px-3 py-2 text-sm text-[#161311]"
          />
        </label>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#574e48]">
        <span>
          Mostrando <strong className="text-[#161311]">{displayed.length}</strong> de{" "}
          <strong className="text-[#161311]">{filtered.length}</strong> colegios coincidentes
        </span>
        {(country !== "TODOS" || city !== "TODAS" || district !== "TODOS" || level !== "TODOS" || query) && (
          <button
            type="button"
            onClick={() => {
              setCountry("TODOS");
              setCity("TODAS");
              setDistrict("TODOS");
              setLevel("TODOS");
              setQuery("");
            }}
            className="cursor-pointer font-bold text-[#742215] underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* RESULTS GRID */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((s) => (
          <article key={s.slug} className="cole-card flex flex-col justify-between p-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#f7efe3] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#742215]">
                  {s.country} · {s.city}
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#574e48]">
                  {s.typeLabel}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-[#161311]">
                <Link href={`/colegios/${s.slug}/`} className="hover:text-[#742215]">
                  {s.name}
                </Link>
              </h3>
              <p className="mt-1 font-mono text-[11px] text-[#574e48]">
                📍 {s.district}
              </p>
              <p className="mt-2 text-xs font-medium text-[#3b332d]">
                🎓 {s.methodology}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-[#ece5d9] bg-[#fcfaf6] p-3 text-xs">
                <div>
                  <span className="block font-mono text-[10px] uppercase text-[#7a6c60]">
                    Pensión mensual
                  </span>
                  <strong className="font-display text-sm font-extrabold text-[#161311]">
                    {formatMoney(s.monthlyTuition, s.currencySymbol)}
                  </strong>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase text-[#7a6c60]">
                    Cuota ingreso
                  </span>
                  <strong className="font-display text-sm font-extrabold text-[#742215]">
                    {s.admissionFee > 0 ? formatMoney(s.admissionFee, s.currencySymbol) : "Sin cuota"}
                  </strong>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#ece5d9] pt-3.5">
              <Link
                href={`/colegios/${s.slug}/`}
                className="font-mono text-xs font-bold text-[#742215] hover:underline"
              >
                Ver ficha completa →
              </Link>
              <button
                type="button"
                onClick={() =>
                  scrollToCalculator({
                    schoolName: `${s.name} (${s.city})`,
                    currency: s.currency,
                    admissionFee: s.admissionFee,
                    enrollmentFee: s.annualEnrollmentFee,
                    monthlyTuition: s.monthlyTuition,
                    installments: s.installmentsPerYear,
                  })
                }
                className="cursor-pointer rounded-lg bg-[#1a0c09] px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#efe3cf] hover:bg-[#742215]"
              >
                Simular
              </button>
            </div>
          </article>
        ))}
      </div>

      {filtered.length > displayed.length && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="cursor-pointer rounded-xl border border-[#742215] bg-white px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#742215] hover:bg-[#742215] hover:text-[#efe3cf]"
          >
            Mostrar los {filtered.length} colegios encontrados
          </button>
        </div>
      )}
    </div>
  );
}
