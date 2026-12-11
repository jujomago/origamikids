export const WHATSAPP_NUMBER = '59167967091'
export const WHATSAPP_DISPLAY = '679 67091'

// Segundo número disponible como contacto alternativo
export const WHATSAPP_ALT_NUMBER = '59172948528'
export const WHATSAPP_ALT_DISPLAY = '729 48528'

export const WA_MESSAGES = {
  general:
    'Hola, quisiera información e inscribir a mi hijo/a en el taller de origami de diciembre.',
  taller:
    'Hola, quisiera información e inscribir a mi hijo/a en el taller de origami de diciembre. Me interesa la opción de Bs 80.',
  merienda:
    'Hola, quisiera información e inscribir a mi hijo/a en el taller de origami de diciembre con merienda (Bs 90).',
}

/**
 * Builds a wa.me deep link with a pre-filled message.
 * @param {string} message
 * @param {string} [number] - optional WhatsApp number, defaults to the main one
 */
export function waLink(message = WA_MESSAGES.general, number = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const WA_GENERAL_LINK = waLink()
export const WA_ALT_LINK = waLink(WA_MESSAGES.general, WHATSAPP_ALT_NUMBER)
