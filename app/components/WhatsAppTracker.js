'use client'

/**
 * Tracks a WhatsApp click event into the database and opens the WhatsApp link.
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

    try {
        // Log telemetry to backend (non-blocking)
        fetch('/api/leads/whatsapp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                source_page: sourcePage,
                intent_message: message,
                locality,
                phone: phone || 'Not Captured',
                visitor_name: visitorName,
                metadata
            })
        }).catch(err => console.warn('Telemetry logging error:', err))
    } catch (e) {
        // Non-blocking catch
    }

    // Open WhatsApp
    window.open(waUrl, '_blank')
}
