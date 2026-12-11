/**
 * Constructores de URL sin dependencias (sin i18n ni import.meta.env), para
 * poder usarlos tanto en el servidor (booking.ts) como en los scripts del
 * navegador (buscador de fechas de portada y alojamiento).
 */
export type StayDates = {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
};

export type BookingComOptions = {
  propertyUrl: string;
  bookingLang: string;
  roomCount: number;
  maxAdultsPerRoom: number;
};

export function bookingComBaseUrl(propertyUrl: string): URL {
  const url = new URL(propertyUrl);
  url.pathname = url.pathname.replace(/\.(es|en-gb|en|fr)\.html$/i, '.html');
  return url;
}

export function bookingComSearchUrl(
  { checkIn, checkOut, adults }: StayDates,
  { propertyUrl, bookingLang, roomCount, maxAdultsPerRoom }: BookingComOptions,
): string {
  const url = bookingComBaseUrl(propertyUrl);
  url.searchParams.set('lang', bookingLang);
  if (checkIn) url.searchParams.set('checkin', checkIn);
  if (checkOut) url.searchParams.set('checkout', checkOut);
  if (adults && adults > 0) {
    url.searchParams.set('group_adults', String(adults));
    url.searchParams.set('no_rooms', String(Math.min(roomCount, Math.ceil(adults / maxAdultsPerRoom))));
  }
  return url.toString();
}

export function whatsAppTextUrl(phone: string, text: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
