import { contact } from './contact';
import { bookingComSearchUrl, bookingComBaseUrl as baseFromUrl, whatsAppTextUrl } from './booking-url';
import { defaultLocale, localeMeta, msg, t, type Locale } from '../i18n';
import type { PageKey } from '../i18n';

const env = import.meta.env;

export type BookingProvider = 'iframe' | 'script' | 'redirect' | 'contact';

function resolveProvider(): BookingProvider {
  if (env.PUBLIC_BOOKING_IFRAME_URL) return 'iframe';
  if (env.PUBLIC_BOOKING_SCRIPT_URL) return 'script';
  if (env.PUBLIC_BOOKING_COM_URL) return 'redirect';
  return 'contact';
}

const DEFAULT_BOOKING_URL =
  'https://www.booking.com/hotel/es/finca-los-collados-de-san-miguel-villamanrique-ciudad-real.html';

export const booking = {
  provider: resolveProvider(),

  widget: {
    iframeUrl: env.PUBLIC_BOOKING_IFRAME_URL ?? '',
    scriptUrl: env.PUBLIC_BOOKING_SCRIPT_URL ?? '',
    iframeHeight: '900px',
  },

  bookingCom: {
    enabled: true,
    propertyUrl: env.PUBLIC_BOOKING_COM_URL ?? DEFAULT_BOOKING_URL,
  },

  accommodation: {
    roomCount: 8,
    maxAdults: 16,
    maxAdultsPerRoom: 2,
  },

  whatsapp: {
    enabled: true,
    phone: contact.phone.replace('+', ''),
  },
} as const;

export type BookingSearchParams = {
  checkIn: string;
  checkOut: string;
  adults: number;
};

function bookingComBaseUrl(): URL {
  return baseFromUrl(booking.bookingCom.propertyUrl);
}

export function buildBookingComUrl(
  { checkIn, checkOut, adults }: BookingSearchParams,
  locale: Locale = defaultLocale,
): string {
  return bookingComSearchUrl(
    { checkIn, checkOut, adults },
    {
      propertyUrl: booking.bookingCom.propertyUrl,
      bookingLang: localeMeta[locale].bookingLang,
      roomCount: booking.accommodation.roomCount,
      maxAdultsPerRoom: booking.accommodation.maxAdultsPerRoom,
    },
  );
}

export function bookingComPropertyUrl(locale: Locale = defaultLocale): string {
  const url = bookingComBaseUrl();
  url.searchParams.set('lang', localeMeta[locale].bookingLang);
  return url.toString();
}

export function buildWhatsAppUrl(
  { checkIn, checkOut, adults }: Partial<BookingSearchParams>,
  locale: Locale = defaultLocale,
): string {
  const copy = msg(locale).booking as {
    whatsappDefault: string;
    whatsappCheckIn: string;
    whatsappCheckOut: string;
    whatsappAdults: string;
  };

  const lines = [
    copy.whatsappDefault,
    checkIn && checkOut ? t(locale, 'booking.whatsappCheckIn', { date: checkIn }) : '',
    checkIn && checkOut ? t(locale, 'booking.whatsappCheckOut', { date: checkOut }) : '',
    adults ? t(locale, 'booking.whatsappAdults', { count: adults }) : '',
  ].filter(Boolean);

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${booking.whatsapp.phone}?text=${text}`;
}

/** WhatsApp de reserva directa (descuento por reserva directa), con fechas si las hay. */
export function buildDirectBookingWhatsAppUrl(
  { checkIn, checkOut, adults }: Partial<BookingSearchParams>,
  locale: Locale = defaultLocale,
): string {
  const stay = (msg(locale).booking as { stay: { directRequest: string } }).stay;
  const lines = [
    stay.directRequest,
    checkIn ? t(locale, 'booking.whatsappCheckIn', { date: checkIn }) : '',
    checkOut ? t(locale, 'booking.whatsappCheckOut', { date: checkOut }) : '',
    adults ? t(locale, 'booking.whatsappAdults', { count: adults }) : '',
  ].filter(Boolean);
  return whatsAppTextUrl(booking.whatsapp.phone, lines.join('\n'));
}

export function isWidgetConfigured(): boolean {
  return booking.provider === 'iframe' || booking.provider === 'script';
}

export function buildWhatsAppTextUrl(text: string): string {
  return whatsAppTextUrl(booking.whatsapp.phone, text);
}

export function buildPageWhatsAppUrl(pageKey: PageKey, locale: Locale = defaultLocale): string {
  const copy = msg(locale).conversion as { whatsappMessages: Record<string, string> };
  const text = copy.whatsappMessages[pageKey] ?? copy.whatsappMessages.default;
  return buildWhatsAppTextUrl(text);
}
