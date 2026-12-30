/**
 * Catálogo de imágenes del sitio.
 * Origen principal: web actual loscolladosdesanmiguel.com (WordPress).
 * Los textos alt viven en las traducciones (`images` y páginas), no aquí.
 *
 * Fotos de banco: solo Unsplash o Pexels (licencia sin atribución obligatoria).
 * Nunca Wikimedia CC BY-SA ni otras licencias que exijan crédito.
 */
import { withBase } from '../utils/paths';

const imagesRaw = {
  brand: {
    logo: '/images/logo-finca-los-collados.png',
    header: '/images/logo-cabecera.webp',
    emblem: '/images/logo-emblem.png',
  },

  hero: {
    home: '/images/hero-entrada-atardecer.png',
    laFinca: '/images/hero-casa-panorama.png',
    laCalerilla: '/images/calerilla-hero.jpg',
    laCalerillaLoop: '/images/calerilla-hero-loop.jpg',
    alojamiento: '/images/alojamiento-dormitorio.jpg',
    gastronomia: '/images/gastronomia-hero.jpg',
    experiencias: '/images/campo-montiel.png',
    empresas: '/images/empresa-teambuilding.jpg',
    eventos: '/images/evento-celebracion.jpg',
    packs: '/images/evento-jardines.jpg',
    entorno: '/images/entorno-hero.jpg',
    contacto: '/images/porche-exterior.jpg',
    reservas: '/images/bungalow-detalle.jpg',
  },

  alojamiento: {
    habitacion: '/images/bungalow-habitacion.jpg',
    fachada: '/images/finca-exterior-principal.jpg',
    porche: '/images/alojamiento-bungalow-porche.jpg',
    suite: '/images/suite-dormitorio.jpg',
    exterior: '/images/salon-biblioteca.jpg',
    salon: '/images/finca-salon-chimenea-olivar.jpg',
    piscina: '/images/bungalow-detalle.jpg',
    caballo: '/images/finca-caballo-olivar.jpg',
    terraza: '/images/bungalow-interior.jpg',
    jardin: '/images/bungalow-exterior.png',
  },

  laCalerilla: {
    hero: '/images/calerilla-hero.jpg',
    loopPoster: '/images/calerilla-hero-loop.jpg',
    jornadaPoster: '/images/calerilla-jornada-poster.jpg',
    campo: '/images/calerilla-temporada.jpg',
    perdizRoja: '/images/perdiz-web.png',
    gastronomia: '/images/gastronomia-hero.jpg',
    /** Galería de /la-calerilla: la clave es el `id` de los textos (la-calerilla.json). */
    gallery: {
      atardecer: { src: '/images/calerilla-hero.jpg', ratio: 3 / 2, wide: true },
      valle: { src: '/images/calerilla-valle.jpg', ratio: 4 / 3 },
      camino: { src: '/images/calerilla-camino.jpg', ratio: 4 / 3 },
      cazadoras: { src: '/images/calerilla-cazadoras.jpg', ratio: 3 / 4 },
      puestos: { src: '/images/calerilla-puestos.jpg', ratio: 4 / 3 },
      cobro: { src: '/images/calerilla-perro-cobro.jpg', ratio: 3 / 4 },
      temporada: { src: '/images/calerilla-temporada.jpg', ratio: 4 / 3, position: 'center 35%' },
      grupo: { src: '/images/calerilla-grupo-casa.jpg', ratio: 8 / 5, wide: true },
      puesto: { src: '/images/calerilla-puesto-escopeta.jpg', ratio: 3 / 4 },
      percha: { src: '/images/calerilla-percha.jpg', ratio: 3 / 4 },
      comida: { src: '/images/calerilla-comida-grupo.jpg', ratio: 3 / 4 },
      plato: { src: '/images/calerilla-plato-caza.jpg', ratio: 3 / 4 },
      quesos: { src: '/images/calerilla-tabla-quesos.jpg', ratio: 3 / 4 },
      albondigas: { src: '/images/gastronomia-albondigas.jpg', ratio: 3 / 4 },
    },
  },

  laFinca: {
    culturas: '/images/finca-paisaje.jpg',
    espacios: '/images/evento-jardines.jpg',
    bungalows: '/images/bungalow-interior.jpg',
    piscina: '/images/evento-jardines.jpg',
    gallery: [
      '/images/evento-jardines.jpg',
      '/images/porche-exterior.jpg',
      '/images/salon-biblioteca.jpg',
      '/images/hero-finca.jpg',
      '/images/finca-paisaje.jpg',
      '/images/IMG_0031.JPG',
      '/images/IMG_0035.JPG',
    ],
  },

  empresas: {
    teambuilding: '/images/empresa-teambuilding.jpg',
    rodajes: '/images/rodaje-finca.jpg',
  },

  venue: {
    'finca-espacios': '/images/evento-jardines.jpg',
    'finca-completa': '/images/bungalow-detalle.jpg',
    'finca-fin-semana': '/images/venue-fin-semana-porche.png',
    'sesiones-fotograficas': '/images/empresas-rodaje-sesion.png',
  },

  eventos: {
    exterior: '/images/eventos-exterior-atardecer.png',
    azurea: '/images/azurea-catering-1.jpg',
    celebracion: '/images/azurea-catering-2.jpg',
  },

  experiencias: {
    montiel: '/images/campo-montiel.png',
    mancha: '/images/villanueva-infantes.jpg',
    gastronomia: '/images/gastronomia-hero.jpg',
    deporte: '/images/bicicleta.jpg',
    ganaderia: '/images/experiencia-ganaderia.jpg',
    cataVinos: '/images/experiencia-cata-vinos.jpg',
  },

  entorno: {
    caminos: '/images/calerilla-camino.jpg',
    'campos-de-montiel': '/images/campo-montiel.png',
    villamanrique: '/images/villamanrique-iglesia.jpg',
    'torre-de-juan-abad': '/images/torre-juan-abad.jpg',
    'villanueva-de-los-infantes': '/images/villanueva-infantes.jpg',
    patrimonio: '/images/castillo-montizon.jpg',
    lagunas: '/images/lagunas-ruidera2.jpg',
  },

  packs: {
    romantico: '/images/salon-biblioteca.jpg',
    familiar: '/images/pack-familiar.jpg',
    gastronomia: '/images/gastronomia-hero.jpg',
    rutas: '/images/castillo-montizon.jpg',
    caza: '/images/calerilla-hero.jpg',
    quijote: '/images/villanueva-infantes.jpg',
    celebracion: '/images/evento-celebracion.jpg',
    retiro: '/images/evento-jardines.jpg',
  },

  teasers: {
    'la-finca': '/images/bungalow-interior.jpg',
    'la-calerilla': '/images/calerilla-hero.jpg',
    alojamiento: '/images/bungalow-exterior.png',
    gastronomia: '/images/gastronomia-tabla-quesos.png',
    experiencias: '/images/bicicleta.jpg',
    empresas: '/images/empresas-teambuilding-campo.png',
    eventos: '/images/eventos-celebracion-campo.png',
    packs: '/images/azurea-catering-2.jpg',
    entorno: '/images/campo-montiel.png',
  },

  home: {
    intro: '/images/finca-noche.jpg',
    estancia: '/images/suite-dormitorio.jpg',
    mosaic: [
      { src: '/images/salon-chimenea.jpg', altKey: 'salon' },
      { src: '/images/bungalow-detalle.jpg', altKey: 'piscina' },
      { src: '/images/finca-paisaje.jpg', altKey: 'salonLamparas' },
      { src: '/images/hero-finca.jpg', altKey: 'entrada' },
      { src: '/images/finca-bungalow-exterior.png', altKey: 'bungalow' },
    ],
  },

  gastronomia: {
    intro: '/images/gastronomia-albondigas.jpg',
    mesa: '/images/gastronomia-mesa-vino.jpg',
    perdiz: '/images/gastronomia-perdiz.jpg',
    milhojas: '/images/gastronomia-milhojas.jpg',
    migas: '/images/gastronomia-migas.jpg',
  },

  gastronomiaMoments: {
    mesaDetalle: '/images/gastronomia-mesa-detalle.png',
    postre: '/images/gastronomia-postre.png',
    platos: [
      { src: '/images/gastronomia-galeria-01.jpg' },
      { src: '/images/gastronomia-plato-02.webp' },
      { src: '/images/gastronomia-galeria-03.jpg' },
      { src: '/images/gastronomia-galeria-04.jpg' },
      { src: '/images/gastronomia-plato-05.webp', objectPosition: 'center 55%' },
      { src: '/images/gastronomia-galeria-06.jpg' },
      { src: '/images/gastronomia-galeria-07.jpg' },
      { src: '/images/gastronomia-plato-08.webp' },
      { src: '/images/gastronomia-plato-09.webp', objectPosition: '62% 40%' },
      { src: '/images/gastronomia-galeria-10.jpg' },
    ],
  },

  videos: {
    bungalowInterior: '/videos/bungalow-exterior.mp4',
    bungalowClosing: '/videos/WhatsApp Video 2026-07-08 at 11.36.47.mp4',
    empresasShowcase: '/videos/IMG_0717.mp4',
    fincaShowcase: '/videos/IMG_0658.mp4',
    laFincaCulturas: '/videos/la-finca-culturas.mp4',
    gastronomiaMomentos: '/videos/WhatsApp Video 2026-07-07 at 13.35.28.mp4',
  },

  og: '/images/hero-finca.jpg',
} as const;

function withBaseDeep<T>(value: T): T {
  if (typeof value === 'string') {
    return withBase(value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => withBaseDeep(item)) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, nested]) => [key, withBaseDeep(nested)]),
    ) as T;
  }
  return value;
}

export const images = withBaseDeep(imagesRaw);

export type ImagePath = string;
