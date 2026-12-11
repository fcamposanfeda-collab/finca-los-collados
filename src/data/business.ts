import { contact } from './contact';
import { site } from './site';
import { booking } from './booking';

/**
 * NAP canónico — usar exactamente este nombre y dirección en pie, contacto,
 * aviso legal, JSON-LD, Google Business Profile y directorios.
 */
export const business = {
  name: 'Finca Los Collados de San Miguel',
  streetAddress: 'Camino de los Collados, km 4,4',
  postalCode: '13343',
  addressLocality: 'Villamanrique',
  addressRegion: 'Ciudad Real',
  addressCountry: 'ES',
  telephone: contact.phone,
  telephoneDisplay: '+34 608 543 681',
  email: contact.email,
  numberOfRooms: 8,
  maxAdults: 16,
  petsAllowed: true,
  huntingOrganizer: 'Alectoris Ibérica SL',
  logoPath: '/images/logo-finca-los-collados.png',
  geo: {
    latitude: 38.521513,
    longitude: -3.057985,
  },
  checkinTime: null as string | null,
  checkoutTime: null as string | null,
  priceRange: null as string | null,
  tourismRegistry: '13012120204',
  bookingRating: {
    value: '9.7',
    count: '105',
    date: '2026-10-19',
    source: 'Booking.com vía ViaMichelin',
  },
  sameAs: [contact.facebook, contact.instagram, booking.bookingCom.propertyUrl, contact.mapsUrl],
} as const;

export const todosDato = [
  'TODO_DATO: hora de check-in y check-out',
  'TODO_DATO: priceRange (p. ej. €€) o tarifa orientativa de bungalow',
  'TODO_DATO: número de puestos / tiradores por jornada en La Calerilla',
  'TODO_DATO: horario de la jornada de caza (ojeo y caza en mano); hoy la web remite al dossier',
  'TODO_DATO: idiomas que habla el equipo de caza; hoy la web pide indicar el idioma en la solicitud',
  'TODO_DATO: tramo de altitud del reclamo que corresponde a Villamanrique (hunting.reclamoMale.villamanriqueBand)',
  'TODO_DATO: aforo exacto de salas y exteriores; hoy la FAQ remite al presupuesto',
  'TODO_DATO: precios o tarifas «desde»; hoy la FAQ dice que el precio se confirma al pedir fechas',
] as const;

export function formattedAddress(_includeCountry = false): string {
  return contact.address;
}

export function canonicalSiteUrl(): string {
  return site.url;
}
