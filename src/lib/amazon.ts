export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "ES" | "US";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate URL with automatic region support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Latin America (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinES" | "asinUS" | "queryES" | "queryUS">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(product.queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(product.queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the visitor is in Spain/Europe or Americas/Latam
 * based on browser timezone and locale.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export const FEATURED_AMAZON_CATALOG: Record<string, AmazonProductRecommendation> = {
  "pensiones-colegios-y-presupuesto-escolar": {
    id: "cambridge-murphy-english-grammar",
    badge: "📚 Esencial en Colegios Bilingües",
    title: "English Grammar in Use (5ª Ed.) — Raymond Murphy · Cambridge",
    subtitle:
      "El manual de inglés más solicitado en colegios bilingües y programas Cambridge B1/B2, con respuestas y eBook interactivo para estudiar en casa.",
    features: [
      "145 unidades claras con explicación práctica a la izquierda y ejercicios a la derecha",
      "Ideal para preparar exámenes oficiales Cambridge PET (B1) y First (B2 for Schools)",
      "Incluye edición con respuestas y audio descargable para practicar pronunciación",
    ],
    queryES: "English Grammar in Use Raymond Murphy 5th edition Cambridge",
    queryUS: "English Grammar in Use 5th Edition Raymond Murphy Cambridge",
    ctaLabel: "Ver precio en Amazon",
  },
  "laptops-y-chromebooks-escolares": {
    id: "lenovo-ideapad-slim-3-chromebook",
    badge: "💻 Referencia BYOD Calidad-Precio",
    title: "Lenovo IdeaPad Slim 3 Chromebook 14\" — Portátil Escolar Full HD",
    subtitle:
      "Arranque en 8 segundos, batería para toda la jornada escolar, integración nativa con Google Classroom y chasis ligero para la mochila.",
    features: [
      "Hasta 13 horas reales de autonomía para cubrir clases y tareas sin cargador",
      "Pantalla antirreflejos de 14 pulgadas Full HD y cámara con obturador físico de privacidad",
      "ChromeOS libre de virus con control parental Google Family Link nativo",
    ],
    queryES: "Lenovo IdeaPad Slim 3 Chromebook 14 portatil estudiante",
    queryUS: "Lenovo IdeaPad Slim 3 Chromebook 14 inch FHD student laptop",
    ctaLabel: "Ver oferta en Amazon",
  },
  "tablets-ipads-y-lectores-educativos": {
    id: "samsung-galaxy-tab-s9-fe",
    badge: "✍️ S Pen Incluido para Apuntes",
    title: "Samsung Galaxy Tab S9 FE (10,9\") — Tablet Escolar con S Pen",
    subtitle:
      "La mejor relación valor-precio para secundaria y bachillerato: incluye lápiz óptico S Pen en la caja, pantalla fluida de 90 Hz y resistencia IP68.",
    features: [
      "Incluye S Pen de baja latencia sin gasto extra para esquemas, PDFs y matemáticas",
      "Pantalla de 10,9 pulgadas con certificación de baja luz azul y modo pantalla dividida",
      "Resistencia al agua y polvo IP68 + ranura microSD hasta 1 TB para libros digitales",
    ],
    queryES: "Samsung Galaxy Tab S9 FE S Pen tablet estudiante",
    queryUS: "Samsung Galaxy Tab S9 FE 10.9 inch S Pen included",
    ctaLabel: "Ver precio en Amazon",
  },
  "calculadoras-cientificas-y-graficas": {
    id: "casio-fx-cg50-ib",
    badge: "🏆 Aprobada Oficialmente para IB",
    title: "Casio fx-CG50 — Calculadora Gráfica 3D con Modo Examen IB",
    subtitle:
      "El estándar en colegios con Bachillerato Internacional (Matemáticas AA y AI): pantalla a color de alta resolución, gráficos 3D y Modo Examen oficial.",
    features: [
      "100% permitida en exámenes oficiales del Bachillerato Internacional (sin CAS)",
      "Visualización natural de fracciones, matrices, estadística y gráficos 3D a color",
      "Incluye Python integrado, conexión USB y menús intuitivos para aula",
    ],
    queryES: "Casio fx-CG50 calculadora grafica bachillerato internacional",
    queryUS: "Casio fx-CG50 PRIZM Color Graphing Calculator IB",
    ctaLabel: "Ver disponibilidad en Amazon",
  },
  "mochilas-escolares-y-ergonomia": {
    id: "jansport-superbreak-plus",
    badge: "🎒 Durabilidad Probada en Aulas",
    title: "JanSport SuperBreak Plus — Mochila Escolar 26 L con Funda Laptop",
    subtitle:
      "Ligera (0,38 kg en vacío), con compartimento acolchado para portátil de 15 pulgadas, bolsillo lateral para botella térmica y costuras reforzadas.",
    features: [
      "Peso ultraligero que ayuda a cumplir la regla pediátrica del 10%–15% de carga máxima",
      "Funda interior acolchada para laptop/tablet de 15\" + panel organizador de útiles",
      "Poliéster reciclado 600D resistente al roce diario y correas acolchadas",
    ],
    queryES: "JanSport SuperBreak Plus mochila escolar portatil",
    queryUS: "JanSport SuperBreak Plus Backpack 15 inch laptop sleeve",
    ctaLabel: "Ver colores en Amazon",
  },
  "loncheras-bento-y-termos-escolares": {
    id: "omiebox-bento-termo",
    badge: "🍱 Bento + Termo en 1 Sola Caja",
    title: "OmieBox — Lonchera Bento Hermética con Termo de Acero Integrado",
    subtitle:
      "Permite llevar sopa, pasta o arroz caliente en su termo aislado al vacío junto a fruta fresca y sándwich frío en la misma fiambrera a prueba de fugas.",
    features: [
      "Termo extraíble de acero inoxidable 18/8 con doble pared que mantiene el calor 4–6 h",
      "Compartimentos herméticos independientes con sellos de silicona fáciles de lavar",
      "Libre de BPA y ftalatos; pestillos amplios pensados para manos de niños desde 4 años",
    ],
    queryES: "OmieBox fiambrera bento termo comida caliente ninos",
    queryUS: "OmieBox Bento Box for Kids Insulated Thermos Leakproof",
    ctaLabel: "Ver oferta en Amazon",
  },
  "impresoras-etiquetadoras-y-accesorios-estudio": {
    id: "brother-p-touch-pt-h110",
    badge: "🏷️ Marca Uniformes y Útiles Sin Perder Nada",
    title: "Brother P-touch PT-H110 — Rotuladora Portátil para Útiles y Ropa",
    subtitle:
      "Imprime etiquetas laminadas resistentes al agua para loncheras y cuadernos, además de cintas textiles termoadhesivas para uniformes que aguantan lavadora.",
    features: [
      "Compatible con cintas laminadas TZe resistentes a lavavajillas, sol y roce escolar",
      "Admite cinta textil termoadhesiva TZe-FA3 para marcar chompas, polos y batas",
      "Teclado QWERTY independiente, vista previa en pantalla y corte manual integrado",
    ],
    queryES: "Brother P-touch PT-H110 rotuladora etiquetadora escolar",
    queryUS: "Brother P-touch PT-H110 Easy Portable Label Maker",
    ctaLabel: "Ver pack en Amazon",
  },
  "utiles-escolares-y-zona-de-estudio": {
    id: "benq-mindduo-2-lamp",
    badge: "💡 Cuidado Visual en el Escritorio",
    title: "BenQ MindDuo 2 / Xiaomi Mi LED Desk Lamp 1S — Lámpara Escolar Sin Parpadeo",
    subtitle:
      "Iluminación uniforme superior a 500 luxes sin destellos ni reflejos en pantalla, con temperatura regulable (2700K–5500K) para proteger la vista al estudiar.",
    features: [
      "Alto índice cromático (CRI > 90) y tecnología sin parpadeo (Flicker-Free)",
      "Haz amplio que cubre libros, cuadernos y teclado sin generar sombras duras",
      "Regulación precisa de brillo y temperatura para lectura diurna o repaso nocturno",
    ],
    queryES: "lampara escritorio LED estudio ninos regulable CRI 95 sin parpadeo",
    queryUS: "BenQ MindDuo LED desk lamp eye care kids study",
    ctaLabel: "Ver en Amazon",
  },
};
