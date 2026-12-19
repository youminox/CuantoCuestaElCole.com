"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE_DOMAIN } from "@/lib/site";

const NAV_ITEMS = [
  { href: "/colegios/", label: "Colegios" },
  { href: "/calculadora/", label: "Calculadora" },
  { href: "/pensiones-colegios-y-presupuesto-escolar/", label: "Pensiones" },
  { href: "/laptops-y-chromebooks-escolares/", label: "Laptops" },
  { href: "/calculadoras-cientificas-y-graficas/", label: "Calculadoras" },
  { href: "/mochilas-escolares-y-ergonomia/", label: "Mochilas" },
  { href: "/guias/", label: "Todas las Guías" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Home page displays the integrated Logios Philosophy Hero top navbar
  if (pathname === "/" || pathname === "") {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#e4ddd1] bg-[#f7f4ee]/95 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-[#161311] sm:text-lg"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#742215] font-mono text-xs font-bold text-[#efe3cf]">
            CC
          </span>
          <span>{SITE_DOMAIN}</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-display text-sm font-semibold transition-colors ${
                  active ? "text-[#742215]" : "text-[#574e48] hover:text-[#161311]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/calculadora/"
            className="hidden rounded-lg bg-[#742215] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#efe3cf] transition-colors hover:bg-[#5e190e] sm:inline-flex"
          >
            Calcular Año Escolar
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-[#d6cdc0] px-2.5 py-1.5 font-mono text-xs font-bold text-[#161311] lg:hidden"
            aria-label="Abrir navegación"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#e4ddd1] bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-sm font-bold text-[#161311] hover:text-[#742215]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
