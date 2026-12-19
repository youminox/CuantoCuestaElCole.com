import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-20 text-center">
      <span className="inline-flex rounded-full bg-[#742215] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#efe3cf]">
        Error 404
      </span>
      <h1 className="mt-4 font-display text-4xl font-extrabold text-[#161311]">
        No encontramos esa página escolar
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-[#574e48]">
        La guía o ficha de colegio que buscas pudo haberse movido. Explora nuestro buscador de colegios o calcula el presupuesto escolar desde el inicio.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[#742215] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#efe3cf]"
        >
          Volver al Inicio
        </Link>
        <Link
          href="/colegios/"
          className="rounded-xl border border-[#d6cdc0] bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#161311]"
        >
          Buscador de Colegios
        </Link>
        <Link
          href="/calculadora/"
          className="rounded-xl border border-[#d6cdc0] bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#161311]"
        >
          Calculadora Anual
        </Link>
      </div>
    </div>
  );
}
