'use client'

// Sends a WhatsApp lead to the admin panel (POST /api/leads/whatsapp).
//
// The request has to survive the page being backgrounded: the very next thing
// that happens is WhatsApp opening, and on phones that used to cancel an ordinary
// fetch before it reached the server. sendBeacon is queued by the browser and
// delivered even if the page goes away; fetch with keepalive is the fallback.
export function logWhatsAppLead({
    sourcePage = 'Website',
    message = 'WhatsApp Enquiry',
    locality = 'General',
    phone = '',
    visitorName = '',
    metadata = {}
} = {}) {
    if (typeof window === 'undefined') return
    const payload = JSON.stringify({
        source_page: sourcePage,
        intent_message: message,
        locality,
        phone: phone || 'Not Captured',
        visitor_name: visitorName,
        metadata
    })
    try {
        if (navigator.sendBeacon) {
            const queued = navigator.sendBeacon('/api/leads/whatsapp', new Blob([payload], { type: 'application/json' }))
            if (queued) return
        }
    } catch (e) {
        // fall through to fetch
    }
    try {
        fetch('/api/leads/whatsapp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: payload,
            keepalive: true
        }).catch(err => console.warn('Lead logging error:', err))
    } catch (e) {
        // never block the visitor from reaching WhatsApp
    }
}

/**
 * Logs a WhatsApp lead in the admin panel and opens the WhatsApp chat.
 * @param {Object} options
 * @param {string} options.sourcePage - Page/Component where click occurred (e.g., 'Circle Rate Guide 2026')
 * @param {string} options.message - The text message sent to WhatsApp
 * @param {string} [options.locality] - Associated locality (e.g., 'Shivpur')
 * @param {string} [options.waNumber] - Target WhatsApp number (default: '918400565666')
 * @param {string} [options.phone] - Visitor's phone number (captured from form)
 * @param {string} [options.visitorName] - Visitor's name if provided
 * @param {Object} [options.metadata] - Extra contextual data
 */
export async function trackAndOpenWhatsApp({
    sourcePage = 'Website',
    message = 'Hi PropertyPass, I need property verification assistance',
    locality = 'General',
    waNumber = '918400565666',
    phone = '',
    visitorName = '',
    metadata = {}
}) {
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`

    logWhatsAppLead({ sourcePage, message, locality, phone, visitorName, metadata })

    // Open WhatsApp
    window.open(waUrl, '_blank')
}
