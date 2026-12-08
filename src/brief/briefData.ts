export const JOHELO_WHATSAPP = '573004368776';
export const JOHELO_EMAIL = 'johelo156@gmail.com';
export const STORAGE_KEY = 'johelo_brief_eduardo_zuri_v1';

export interface BriefAnswers {
  nameIdeas: string;
  nameStyle: string;
  printers: string[];
  workshopPieces: string;
  niches: string[];
  priceRange: string;
  adjectives: string[];
  likedBrands: string;
  avoidStyles: string[];
  avoidNotes: string;
  paletteMood: string;
  favoriteColors: string;
  sealSize: string;
  sealUses: string[];
  product1: string;
  product2: string;
  product3: string;
  personalTouch: string;
  answeredTogether: string;
}

export const INITIAL_ANSWERS: BriefAnswers = {
  nameIdeas: '',
  nameStyle: '',
  printers: [],
  workshopPieces: '',
  niches: [],
  priceRange: '',
  adjectives: [],
  likedBrands: '',
  avoidStyles: [],
  avoidNotes: '',
  paletteMood: '',
  favoriteColors: '',
  sealSize: '',
  sealUses: ['Relieve / marquilla impresa en 3D en las piezas'],
  product1: '',
  product2: '',
  product3: '',
  personalTouch: '',
  answeredTogether: 'Sí, lo respondimos juntos Eduardo y Zuri',
};

export const NAME_STYLES = [
  'En español',
  'En inglés',
  'Palabra corta / inventada',
  'Abiertos a propuestas de Johelo',
];

export const PRINTER_TYPES = [
  'Filamento (1 color)',
  'Filamento multicolor',
  'Resina (alto detalle)',
  'Otra / combinación',
];

export const NICHE_OPTIONS = [
  'Decoración y hogar (macetas, lámparas)',
  'Gadgets, fidgets y regalos de impulso',
  'Accesorios tech, gaming o escritorio',
  'Accesorios para autos',
  'Figuras coleccionables',
  'Pedidos personalizados a medida',
];

export const PRICE_RANGES = [
  'Accesible ($20.000 – $55.000 COP)',
  'Intermedio ($55.000 – $120.000 COP)',
  'Premium / colección (+$120.000 COP)',
  'Mezcla de varios precios',
];

export const ADJECTIVE_OPTIONS = [
  'Divertida',
  'Moderna',
  'Minimalista',
  'Elegante',
  'Creativa',
  'Confiable',
  'Juvenil',
  'Artesanal',
  'Tecnológica',
  'Cálida',
  'Llamativa',
  'Coleccionable',
];

export const AVOID_OPTIONS = [
  'Muy infantil',
  'Muy serio / corporativo',
  'Muy recargado',
  'Neón / gamer típico',
  'Cubo 3D genérico',
  'Colores muy apagados',
];

export interface PalettePreset {
  id: string;
  title: string;
  desc: string;
  swatches: string[];
}

export const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: 'Limpio y moderno',
    title: 'Limpio y moderno',
    desc: 'Neutros elegantes con un acento de color fuerte',
    swatches: ['#111827', '#F8FAFC', '#3B82F6', '#10B981'],
  },
  {
    id: 'Vibrante y divertido',
    title: 'Vibrante y divertido',
    desc: 'Colores alegres, frescos y muy visuales',
    swatches: ['#FF5A5F', '#FACC15', '#38BDF8', '#A855F7'],
  },
  {
    id: 'Oscuro y llamativo',
    title: 'Oscuro y llamativo',
    desc: 'Base oscura profunda con acentos brillantes',
    swatches: ['#0F102B', '#6D28D9', '#38BDF8', '#F472B6'],
  },
  {
    id: 'Cálido y hogar',
    title: 'Cálido y hogar',
    desc: 'Tonos naturales, terracota, salvia y crema',
    swatches: ['#2F4F4F', '#C86D51', '#E9DFD3', '#5F8D72'],
  },
  {
    id: 'Libertad total para Johelo Studio',
    title: 'Libertad total para Johelo Studio',
    desc: 'Propón tú la paleta que mejor funcione para nuestra marca',
    swatches: ['#4F46E5', '#8B5CF6', '#06B6D4', '#F59E0B'],
  },
];

export const SEAL_SIZES = [
  {
    id: 'Pequeño (~1.5 cm · moneda de $50)',
    title: 'Pequeño (~1.5 cm)',
    hint: 'Como una moneda de $50 · ideal para llaveros y fidgets',
  },
  {
    id: 'Mediano (~2.0 a 2.5 cm · moneda de $200–$500)',
    title: 'Mediano (~2.0 a 2.5 cm)',
    hint: 'Como una moneda de $200–$500 · ideal para bases de macetas y accesorios (recomendado)',
  },
  {
    id: 'Grande (+3 cm · placa visible)',
    title: 'Grande (+3 cm)',
    hint: 'Tipo placa o sello protagonista para figuras, lámparas y cajas',
  },
  {
    id: 'Aún no sabemos, recomiéndanos tú',
    title: 'Recomiéndanos tú',
    hint: 'Johelo Studio define el tamaño óptimo según las piezas',
  },
];

export const SEAL_EXTRA_USES = [
  'Relieve / marquilla impresa en 3D en las piezas',
  'Foto de perfil en Instagram, Facebook, TikTok y YouTube',
  'Stickers, etiquetas o tarjetas en los empaques',
  'Futura página web / landings',
];

function clean(val: string, fallback = 'Sin definir'): string {
  const t = val.trim();
  return t ? t : fallback;
}

function cleanList(arr: string[], fallback = 'Sin seleccionar'): string {
  return arr.length ? arr.join(', ') : fallback;
}

export function buildFormattedSummary(a: BriefAnswers): string {
  const products = [a.product1, a.product2, a.product3]
    .map((p) => p.trim())
    .filter(Boolean);

  const lines = [
    'BRIEF DE MARCA — PROYECTO IMPRESIÓN 3D (EDUARDO Y ZURI)',
    'Enviado para: Johelo Studio',
    '----------------------------------------',
    '',
    '1. NOMBRE DE LA MARCA',
    `• Ideas sueltas: ${clean(a.nameIdeas, 'Aún sin ideas definidas')}`,
    `• Estilo preferido: ${clean(a.nameStyle)}`,
    '',
    '2. TALLER Y PIEZAS ACTUALES',
    `• Impresoras / materiales: ${cleanList(a.printers)}`,
    `• Piezas favoritas que ya hacen: ${clean(a.workshopPieces)}`,
    '',
    '3. QUÉ QUIEREN VENDER Y PRECIOS',
    `• Líneas de interés: ${cleanList(a.niches)}`,
    `• Rango de precio estimado: ${clean(a.priceRange)}`,
    '',
    '4. PERSONALIDAD DE LA MARCA (HASTA 3)',
    `• Palabras clave: ${cleanList(a.adjectives)}`,
    '',
    '5. REFERENCIAS (SÍ / NO)',
    `• Marcas o estilos que SÍ gustan: ${clean(a.likedBrands)}`,
    `• Estilos a evitar: ${cleanList(a.avoidStyles, 'Ninguno marcado')}`,
    `• Qué definitivamente NO quieren: ${clean(a.avoidNotes, 'Sin restricciones extra')}`,
    '',
    '6. COLORES',
    `• Dirección de paleta: ${clean(a.paletteMood)}`,
    `• Colores favoritos específicos: ${clean(a.favoriteColors, 'Sin preferencia fija')}`,
    '',
    '7. SELLO OFICIAL EN RELIEVE 3D',
    `• Tamaño mínimo en pieza: ${clean(a.sealSize)}`,
    `• Usos del sello: ${cleanList(a.sealUses)}`,
    '',
    '8. LOS 3 PRIMEROS PRODUCTOS PARA ARRANCAR',
    ...(products.length
      ? products.map((p, idx) => `• Producto ${idx + 1}: ${p}`)
      : ['• Pendientes por definir en conjunto']),
    '',
    '9. TOQUE PERSONAL Y VALIDACIÓN',
    `• Historia / símbolo / detalle especial: ${clean(a.personalTouch, 'Sin detalle adicional')}`,
    `• Quién respondió: ${clean(a.answeredTogether)}`,
    '',
    '(Nota: adjunto en este chat 3 a 5 fotos rápidas de piezas y del taller 📸)',
  ];

  return lines.join('\n');
}
