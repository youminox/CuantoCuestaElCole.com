export const SITE_DOMAIN = "CuantoCuestaElCole.com";
export const SITE_NAME = "CuantoCuestaElCole";
export const SITE_URL = "https://cuantocuestaelcole.com";
export const SITE_TAGLINE = "Guía de Pensiones de Colegios, Calculadora Escolar Anual y Equipamiento";
export const LAUNCH_DATE_ISO = "2026-12-19";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Perú",
  email: "info@charlielingan.com",
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  tagline: string;
  description: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "pensiones-colegios-y-presupuesto-escolar",
    name: "Pensiones de Colegios y Presupuesto Escolar",
    shortName: "Pensiones y Presupuesto",
    icon: "🏛️",
    tagline: "Costos reales en España y LatAm, deducciones fiscales y libros oficiales",
    description:
      "Tarifas de colegios privados, concertados, bilingües e internacionales por país y distrito, normativa de cuotas de ingreso, deducciones educativas y manuales oficiales Cambridge, Oxford e IB.",
  },
  {
    id: "laptops-y-chromebooks-escolares",
    name: "Laptops y Chromebooks Escolares (BYOD)",
    shortName: "Laptops y Chromebooks",
    icon: "💻",
    tagline: "Portátiles resistentes para aula, programas BYOD y estudio diario",
    description:
      "Comparativas y análisis de Chromebooks, portátiles Windows y MacBook Air recomendados por colegios privados y bilingües para primaria alta, secundaria y bachillerato.",
  },
  {
    id: "tablets-ipads-y-lectores-educativos",
    name: "Tablets Educativas, iPads y Lectores",
    shortName: "Tablets e iPads",
    icon: "📱",
    tagline: "iPad, Galaxy Tab con S Pen, Kindle Kids y lápices digitales",
    description:
      "Guías técnicas de tablets con lápiz óptico para apuntes digitales, libros electrónicos sin fatiga visual, control parental escolar y comparativas reales en Amazon.",
  },
  {
    id: "calculadoras-cientificas-y-graficas",
    name: "Calculadoras Científicas y Gráficas (IB / EBAU)",
    shortName: "Calculadoras IB y ESO",
    icon: "🧮",
    tagline: "Modelos Casio, Texas Instruments y HP aprobados para exámenes oficiales",
    description:
      "Análisis de calculadoras científicas ClassWiz y gráficas con Modo Examen aceptadas en el Bachillerato Internacional (IB), Selectividad/EBAU, SAT y secundaria.",
  },
  {
    id: "mochilas-escolares-y-ergonomia",
    name: "Mochilas Escolares y Ergonomía",
    shortName: "Mochilas y Ruedas",
    icon: "🎒",
    tagline: "Mochilas con ruedas, respaldo anatómico y salud postural infantil",
    description:
      "Comparativas de mochilas Totto, JanSport, Eastpak, Kipling, Samsonite, Satch y Deuter, además de guías pediátricas de peso máximo, ajuste lumbar y durabilidad.",
  },
  {
    id: "loncheras-bento-y-termos-escolares",
    name: "Loncheras Bento y Termos Escolares",
    shortName: "Loncheras y Termos",
    icon: "🍱",
    tagline: "Fiambreras herméticas, acero inoxidable y retención térmica real",
    description:
      "Análisis de loncheras OmieBox, Bentgo, Yumbox, LunchBots y termos Thermos, Zojirushi y Stanley para llevar comida caliente y segura al colegio sin fugas.",
  },
  {
    id: "impresoras-etiquetadoras-y-accesorios-estudio",
    name: "Impresoras EcoTank, Etiquetadoras y Accesorios",
    shortName: "Impresoras y Etiquetas",
    icon: "🖨️",
    tagline: "Ahorro en tinta escolar, marcado de uniformes y audífonos 85 dB",
    description:
      "Guías de impresoras de tanque continuo Epson, HP y Canon, rotuladoras térmicas Brother y DYMO para uniformes y útiles, plastificadoras y auriculares infantiles seguros.",
  },
  {
    id: "utiles-escolares-y-zona-de-estudio",
    name: "Útiles Escolares y Zona de Estudio en Casa",
    shortName: "Útiles y Escritorio",
    icon: "✏️",
    tagline: "Papelería duradera, dibujo técnico, lámparas LED y mobiliario evolutivo",
    description:
      "Comparativas de lápices Faber-Castell y Prismacolor, compases Staedtler, cuadernos Oxford, lámparas BenQ MindDuo y escritorios regulables para rendir mejor en casa.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
