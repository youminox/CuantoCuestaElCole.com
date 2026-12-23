import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#3b1c15] bg-[#1a0c09] text-[#efe3cf]">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold text-white">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#742215] font-mono text-xs font-bold text-[#efe3cf]">
                CC
              </span>
              {SITE_DOMAIN}
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#cfc1b1]">
              Guía independiente en español para padres de familia de España y Latinoamérica: comparador de pensiones de colegios privados, bilingües e internacionales, calculadora escolar anual y análisis reales de equipamiento en Amazon.
            </p>
            <p className="mt-4 font-mono text-[11px] leading-relaxed text-[#a89684]">
              Contacto oficial:{" "}
              <a href="mailto:info@charlielingan.com" className="underline hover:text-white">
                info@charlielingan.com
              </a>
            </p>
          </div>

          <div className="md:col-span-5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#eb8228]">
              Categorías y Guías
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/${c.id}/`}
                    className="text-sm text-[#ddd0c0] transition-colors hover:text-white"
                  >
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#eb8228]">
              Herramientas y Legal
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#ddd0c0]">
              <li>
                <Link href="/colegios/" className="hover:text-white">
                  Buscador de Colegios (84 fichas)
                </Link>
              </li>
              <li>
                <Link href="/calculadora/" className="hover:text-white">
                  Calculadora Escolar Anual (7 rubros)
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="hover:text-white">
                  Índice Completo de Guías
                </Link>
              </li>
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-white">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-de-afiliados/" className="hover:text-white">
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-white">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-white">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-white">
                  Titular y Dirección Editorial
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-white">
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-[#a89684]">
          <p>
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables, sin coste adicional para el usuario. Las tarifas de colegios mostradas tienen carácter orientativo y editorial; consulta siempre el tarifario oficial vigente con el departamento de admisiones de cada institución.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} {SITE_DOMAIN}. Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#efe3cf] underline decoration-[#eb8228] underline-offset-4 hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
