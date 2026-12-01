import { scrollToId } from "./smoothScroll";

/**
 * Lets any section pre-fill the booking form (e.g. "Paket anfragen" in the
 * pricing section) without the two components knowing about each other:
 * the button fires a window event, Booking.tsx listens for it.
 */
export interface BookingPrefill {
  /** A booking service key: "web" | "sw" | "ai" | "all" */
  service: string;
  /** Text for "Worum geht es genau?" — kept only if the visitor hasn't written their own */
  message: string;
}

const EVENT = "novastack:booking-prefill";

/** Pre-fills the booking form and scrolls to it. */
export function requestBooking(prefill: BookingPrefill): void {
  window.dispatchEvent(new CustomEvent<BookingPrefill>(EVENT, { detail: prefill }));
  scrollToId("termin");
}

/** Subscribes to pre-fill requests; returns the unsubscribe function (fits useEffect). */
export function onBookingPrefill(handler: (prefill: BookingPrefill) => void): () => void {
  const listener = (event: Event) => handler((event as CustomEvent<BookingPrefill>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
