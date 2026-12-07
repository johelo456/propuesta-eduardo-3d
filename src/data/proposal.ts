export const CLIENT_NAME = 'Eduardo';
export const STUDIO_NAME = 'Johelo Studio';
export const WHATSAPP_NUMBER = '573004368776';
export const WHATSAPP_DISPLAY = '+57 300 436 8776';
export const TRM_REFERENCE = 3523;

export const CORE_PILLARS = [
  {
    step: '01',
    title: 'Una marca sin encasillarte',
    text: 'Todavía no tienes que casarte con un solo nicho. Creamos una marca moderna con su sello (para tus cajas, tarjetas y páginas web) y probamos 3 productos distintos para ver cuál se vende mejor.',
  },
  {
    step: '02',
    title: 'Videos hechos para entretener',
    text: 'Grabamos videos llamativos que la gente disfruta ver, sin logos encima ni cara de comercial. Publicamos en Instagram, Facebook, TikTok y YouTube para medir qué gusta más en cada red.',
  },
  {
    step: '03',
    title: 'Páginas directas para comprar ya',
    text: 'Si a alguien le gusta un producto del video, entra directo a su página, elige color o tamaño, paga y deja su dirección. Si quiere algo diferente a medida, un botón lo lleva a tu WhatsApp.',
  },
];

export const FOUR_NETWORKS = [
  {
    name: 'Instagram y Facebook',
    note: 'Se conectan en espejo: lo que subimos a Instagram sale igual en Facebook automáticamente.',
  },
  {
    name: 'TikTok y YouTube',
    note: 'Subimos los mismos videos entretenidos para llegar a gente nueva todos los días sin trabajo extra.',
  },
];

export const FOUR_WEEKS = [
  {
    week: 'Semana 1',
    title: 'Base lista',
    desc: 'Elegimos los 3 primeros productos, diseñamos tu marca y sello, y abrimos las 4 redes.',
  },
  {
    week: 'Semana 2',
    title: 'Web y primer rodaje',
    desc: 'Dejamos listas tus páginas con pagos activos y hacemos la primera grabación en tu taller.',
  },
  {
    week: 'Semana 3',
    title: 'Lanzamiento',
    desc: 'Empezamos a publicar los videos en las 4 redes y a recibir visitas, mensajes y pedidos.',
  },
  {
    week: 'Semana 4',
    title: 'Decisiones con datos',
    desc: 'Vemos qué video gustó más y qué producto vendió mejor para enfocar el segundo mes.',
  },
];

export const BASE_SETUP_COP = 700000;
export const BASE_SETUP_USD = 200;

export interface WebOption {
  id: 'A' | 'B';
  label: string;
  title: string;
  recommended?: boolean;
  usdMin: number;
  usdMax: number;
  copMin: number;
  copMax: number;
  bullets: string[];
}

export const WEB_OPTIONS: WebOption[] = [
  {
    id: 'A',
    label: 'Opción A',
    title: '3 páginas web (una para cada producto)',
    usdMin: 280,
    usdMax: 280,
    copMin: 990000,
    copMax: 990000,
    bullets: [
      '3 páginas listas: una por cada producto inicial que grabemos.',
      'Color, tamaño, texto corto opcional, pago en línea y botón a WhatsApp.',
      'Ideal para empezar con menor inversión y probar los primeros 3 productos.',
    ],
  },
  {
    id: 'B',
    label: 'Opción B',
    title: 'Sistema reutilizable + estadísticas',
    recommended: true,
    usdMin: 450,
    usdMax: 550,
    copMin: 1590000,
    copMax: 1940000,
    bullets: [
      'Un solo sistema para montar nuevos productos en minutos sin volver a pagar desarrollo.',
      'Te muestra qué video y qué producto recibe más visitas y ventas.',
      'Color, tamaño, texto corto opcional, pago en línea y botón a WhatsApp.',
    ],
  },
];

export interface MonthlyPlan {
  id: 'arranque' | 'crecimiento';
  name: string;
  tag: string;
  videosPerMonth: number;
  postsPerMonth: number;
  shootSummary: string;
  cop: number;
  usdApprox: number;
}

export const MONTHLY_PLANS: MonthlyPlan[] = [
  {
    id: 'arranque',
    name: 'Plan Arranque',
    tag: 'Ideal para empezar',
    videosPerMonth: 8,
    postsPerMonth: 32,
    shootSummary: '1 tarde de grabación presencial al mes (4 h) en tu taller',
    cop: 950000,
    usdApprox: 270,
  },
  {
    id: 'crecimiento',
    name: 'Plan Crecimiento',
    tag: 'Más velocidad',
    videosPerMonth: 12,
    postsPerMonth: 48,
    shootSummary: '2 tardes de grabación presencial al mes (3–4 h c/u) en tu taller',
    cop: 1350000,
    usdApprox: 383,
  },
];

export function formatCOP(value: number): string {
  return '$' + Math.round(value).toLocaleString('es-CO') + ' COP';
}

export function formatUSD(value: number): string {
  return '$' + Math.round(value).toLocaleString('en-US') + ' USD';
}
