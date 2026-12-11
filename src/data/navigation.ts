import type { PageKey } from '../i18n';

export type NavItem = {
  pageKey: PageKey;
  /** i18n nav key when the label differs from the pageKey (e.g. Caza). */
  labelKey?: string;
  children?: PageKey[];
};

/**
 * Primer nivel: La finca, Alojamiento, Caza, Gastronomía, Eventos.
 * Experiencias y Entorno cuelgan de La finca; Packs de Alojamiento; Empresas de Eventos.
 * Contacto y Reservas van aparte en la cabecera (Header.astro).
 */
export const mainNav: NavItem[] = [
  { pageKey: 'la-finca', children: ['experiencias', 'entorno'] },
  { pageKey: 'alojamiento', children: ['packs'] },
  {
    pageKey: 'la-calerilla',
    labelKey: 'caza',
    children: ['caza-ojeo-perdiz', 'caza-en-mano', 'caza-estancia', 'caza-como-llegar'],
  },
  { pageKey: 'gastronomia' },
  { pageKey: 'eventos', children: ['empresas'] },
];

export const footerNav: PageKey[] = [
  'la-finca',
  'la-calerilla',
  'alojamiento',
  'gastronomia',
  'experiencias',
  'empresas',
  'eventos',
  'packs',
  'entorno',
  'contacto',
  'reservas-online',
];

export const legalNav = [
  'politica-de-privacidad',
  'aviso-legal',
  'politica-de-cookies',
  'politica-de-reservas',
] as const satisfies readonly PageKey[];
