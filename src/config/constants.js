// Número de respaldo si aún no carga company_info desde la BD
export const WHATSAPP_FALLBACK = '51922258033'

export const buildWhatsAppUrl = (number = WHATSAPP_FALLBACK, message = '') => {
    const clean = number.replace(/\D/g, '')
    const text = message ? `?text=${encodeURIComponent(message)}` : ''
    return `https://wa.me/${clean}${text}`
}