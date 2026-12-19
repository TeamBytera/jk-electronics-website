// The shop's WhatsApp number, digits only (country code, no +), as wa.me wants it.
// NEXT_PUBLIC_WHATSAPP_NUMBER overrides it per build, e.g. a test phone on staging.
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '94770383637'

/** A wa.me link to the shop, with an optional pre-filled message. */
export function whatsappTo(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}
