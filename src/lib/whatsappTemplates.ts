import { getOwnerDisplayName } from './listingFilters.ts';

export interface TemplateContext {
  firstName: string;
  ownerFirstName: string;
  neighborhood: string;
  street?: string;
  city: string;
  price: number;
}

export interface IcebreakerTemplate {
  id: string;
  label: string;
  score: number | null;
  rankLabel?: string;
  rankReason: string;
  build: (ctx: TemplateContext) => string;
}

function greetHola(ownerFirstName: string): string {
  return ownerFirstName ? `Hola, ${ownerFirstName}.` : 'Hola.';
}

function greetHolaExcl(ownerFirstName: string): string {
  return ownerFirstName ? `¡Hola, ${ownerFirstName}!` : '¡Hola!';
}

function greetBuenas(ownerFirstName: string): string {
  return ownerFirstName ? `Buenas, ${ownerFirstName}.` : 'Buenas.';
}

export const ICEBREAKER_TEMPLATES: ReadonlyArray<IcebreakerTemplate> = [
  {
    id: 'rental-option-a',
    label: 'TOP 1 · 9,8/10 — Alquiler · Directa y resolutiva (Opción A)',
    score: 9.8,
    rankLabel: 'TOP 1',
    rankReason: 'Solvencia, perfil y fecha de visita en 3 líneas.',
    build: ({ firstName, ownerFirstName, neighborhood, street }) => {
      const zone = street ? `${neighborhood} (${street})` : neighborhood;
      const greeting = ownerFirstName
        ? `Hola ${ownerFirstName}, ¿qué tal?`
        : 'Hola, ¿qué tal?';
      return `${greeting} Soy ${firstName}, me interesa mucho el piso de ${zone}.\n\nTrabajo de [profesión] con ingresos estables y busco alquiler de [larga duración / X tiempo], persona tranquila, ordenada y sin fumadores. Puedo pasar documentación de solvencia cuando quieras.\n\n¿Sigue disponible? Si te cuadra, dime qué día te viene bien verlo. ¡Un saludo!`;
    },
  },
  {
    id: 'rental-option-c',
    label: 'TOP 2 · 9,4/10 — Alquiler · Corta al grano (Opción C)',
    score: 9.4,
    rankLabel: 'TOP 2',
    rankReason: 'Ultra rápida para responder anuncios recién publicados.',
    build: ({ firstName, ownerFirstName, neighborhood, street }) => {
      const zone = street ? `${neighborhood} (${street})` : neighborhood;
      const greeting = ownerFirstName
        ? `Hola ${ownerFirstName}, buenas.`
        : 'Hola, buenas.';
      return `${greeting} Soy ${firstName}, me interesa el alquiler de ${zone}. Perfil solvente y estable ([profesión]), no fumador/a y con ganas de larga estancia.\n\n¿Está libre aún? Si quieres te mando datos/documentación y vemos cuándo cuadrar visita. ¡Gracias!`;
    },
  },
  {
    id: 'rental-option-b',
    label: 'TOP 3 · 9,2/10 — Alquiler · Cercana y cuidada (Opción B)',
    score: 9.2,
    rankLabel: 'TOP 3',
    rankReason: 'Tono cálido ideal para propietarios particulares.',
    build: ({ firstName, ownerFirstName, neighborhood, street }) => {
      const zone = street ? `${neighborhood} (${street})` : neighborhood;
      const greeting = ownerFirstName
        ? `¡Hola ${ownerFirstName}! Qué tal,`
        : '¡Hola! Qué tal,';
      return `${greeting} soy ${firstName}. He visto el anuncio de ${zone} y me ha encajado muchísimo.\n\nBusco un sitio para estar a gusto a largo plazo, cuidando mucho la vivienda y sin dar problemas. Tengo estabilidad laboral como [profesión] y solvencia demostrable.\n\n¿Cuándo podrías enseñarlo? Me adapto sin problema a tu horario. ¡Gracias!`;
    },
  },
  {
    id: 'full-presentation',
    label: '#4 · 8,9/10 — Presentación completa (alquiler / dossier)',
    score: 8.9,
    rankReason: 'Máxima credibilidad para viviendas muy demandadas.',
    build: ({ firstName, ownerFirstName, neighborhood, street }) => {
      const zone = street ? `${street} (${neighborhood})` : neighborhood;
      const greeting = ownerFirstName
        ? `Hola ${ownerFirstName}, ¿qué tal?`
        : 'Hola, ¿qué tal?';
      return `${greeting} Me llamo ${firstName} y estoy muy interesado/a en el alquiler de la vivienda en ${zone}.\n\nBusco un hogar para una estancia [larga / de medio plazo], cuidando el piso como si fuera mío y manteniendo una comunicación clara y respetuosa. Actualmente trabajo como [tu profesión/puesto] en [empresa/sector] con contrato [indefinido / antigüedad / actividad estable], y cuento con ingresos demostrables y solvencia para afrontar la renta sin ningún problema.\n\nNo fumo [y no tengo mascotas / tengo una mascota tranquila y educada]. Si te encaja el perfil, puedo enviarte la documentación habitual (nóminas/contrato/declaración o avales) y adaptarme al horario que mejor te venga para hacer la visita.\n\nMuchas gracias por tu tiempo y un saludo.`;
    },
  },
  {
    id: 'long-stay',
    label: '#5 · 8,4/10 — Estancia larga',
    score: 8.4,
    rankReason: 'Buena intención de permanencia y llamada a visita.',
    build: ({ firstName, ownerFirstName, neighborhood, city }) =>
      `${greetHolaExcl(ownerFirstName)} Soy ${firstName}. Busco habitación para larga estancia en ${neighborhood} (${city}) y me ha gustado mucho tu anuncio. ¿Podríamos concretar visita?`,
  },
  {
    id: 'responsible-intro',
    label: '#6 · 8,2/10 — Presentación responsable',
    score: 8.2,
    rankReason: 'Destaca convivencia tranquila y limpieza.',
    build: ({ firstName, ownerFirstName, neighborhood }) =>
      `${greetHolaExcl(ownerFirstName)} Soy ${firstName}, una persona tranquila, limpia y responsable. Me encantaría saber si la habitación en ${neighborhood} sigue libre para ir a verla.`,
  },
  {
    id: 'quick-movein',
    label: '#7 · 8,0/10 — Entrada próxima',
    score: 8.0,
    rankReason: 'Urgencia clara para cerrar visita esta semana.',
    build: ({ firstName, ownerFirstName, neighborhood }) =>
      `${greetBuenas(ownerFirstName)} Soy ${firstName}. Acabo de ver tu anuncio en ${neighborhood}. ¿Está disponible para entrar pronto y se puede visitar esta semana?`,
  },
  {
    id: 'friendly-available',
    label: '#8 · 7,8/10 — Amable y breve',
    score: 7.8,
    rankReason: 'Educada y menciona barrio y precio.',
    build: ({ firstName, ownerFirstName, neighborhood, price }) =>
      `${greetHola(ownerFirstName)} Soy ${firstName}. He visto tu habitación en ${neighborhood} (${price} €/mes) y me interesa mucho. ¿Sigue disponible?`,
  },
  {
    id: 'zone-match',
    label: '#9 · 7,5/10 — Interés por la zona',
    score: 7.5,
    rankReason: 'Personaliza el barrio, pero falta perfil laboral.',
    build: ({ firstName, ownerFirstName, neighborhood }) =>
      `${greetHola(ownerFirstName)} Soy ${firstName}. Estoy buscando habitación por ${neighborhood} y la tuya encaja genial con lo que busco. ¿Cuándo te vendría bien una visita?`,
  },
  {
    id: 'expenses-check',
    label: '#10 · 7,0/10 — Pregunta por gastos',
    score: 7.0,
    rankReason: 'Útil, aunque conviene presentarse mejor antes.',
    build: ({ firstName, ownerFirstName, price }) =>
      `${greetHola(ownerFirstName)} Soy ${firstName}. ¿El precio de ${price} €/mes incluye gastos? Si te viene bien, me gustaría pasar a verla.`,
  },
  {
    id: 'direct-visit',
    label: '#11 · 6,4/10 — Directo para visita',
    score: 6.4,
    rankReason: 'Demasiado escueto; destaca menos entre muchos.',
    build: ({ firstName, ownerFirstName }) =>
      ownerFirstName
        ? `Hola, ${ownerFirstName}. Soy ${firstName}, ¿se puede visitar?`
        : `Hola, soy ${firstName}, ¿se puede visitar?`,
  },
  {
    id: 'custom-free',
    label: 'Mensaje libre (escribe lo que quieras)',
    score: null,
    rankReason: 'Redacta tu propio mensaje desde cero.',
    build: () => '',
  },
];

const GENERIC_OWNER_WORDS = new Set([
  'particular',
  'propietario',
  'propietaria',
  'anunciante',
  'usuario',
  'desconocido',
  'sin',
  'hola',
  'inmobiliaria',
  'agencia',
  'piso',
  'habitacion',
  'habitación',
  'alquiler',
]);

export function extractFirstName(fullName?: string | null): string {
  const cleaned = (fullName || '').trim();
  if (!cleaned) return '';
  return cleaned.split(/\s+/)[0] || '';
}

export function extractOwnerFirstName(rawName?: string | null): string {
  const display = getOwnerDisplayName(rawName || undefined);
  if (!display || display === 'Propietario') return '';
  const firstToken = display.split(/\s+/)[0]?.toLowerCase() || '';
  if (firstToken.length < 2 || GENERIC_OWNER_WORDS.has(firstToken)) return '';
  return display;
}

export function buildWhatsAppDigits(rawPhone?: string | null): string {
  const digits = (rawPhone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) return digits.slice(2);
  if (digits.length === 9 && /^[6789]/.test(digits)) return `34${digits}`;
  return digits;
}

export interface RankedMessagePreview {
  id: string;
  rankLabel: string;
  scoreLabel: string;
  shortReason: string;
  text: string;
}

export function buildTopRankedIcebreakerPreviews(input: {
  userDisplayName?: string | null;
  ownerRawName?: string | null;
  neighborhood?: string | null;
  street?: string | null;
  city: string;
  price: number;
  limit?: number;
}): RankedMessagePreview[] {
  const firstName = extractFirstName(input.userDisplayName) || 'tu nombre';
  const ownerFirstName = extractOwnerFirstName(input.ownerRawName);
  const neighborhood = input.neighborhood || input.city;
  const limit = Math.max(1, input.limit ?? 3);

  return ICEBREAKER_TEMPLATES.filter((t) => t.score !== null)
    .slice(0, limit)
    .map((t, idx) => ({
      id: t.id,
      rankLabel: t.rankLabel || `#${idx + 1}`,
      scoreLabel: `${t.score!.toFixed(1).replace('.', ',')}/10`,
      shortReason: t.rankReason,
      text: t.build({
        firstName,
        ownerFirstName,
        neighborhood,
        street: input.street || undefined,
        city: input.city,
        price: input.price,
      }),
    }));
}
