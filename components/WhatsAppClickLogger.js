'use client'

// Most WhatsApp buttons on the site are plain links (wa.me/...), including the
// ones inside blog articles. A plain link opens WhatsApp without telling the
// server, so those enquiries never reached the admin panel. This component is
// mounted once in the root layout and logs a lead for every click on a WhatsApp
// link, on any page, without changing or delaying the link itself.
//
// Buttons that already log their own lead (trackAndOpenWhatsApp) open WhatsApp
// with window.open, not a link, so nothing is recorded twice. A link can opt out
// with data-wa-notrack (used where a lead was saved a moment earlier).

import { useEffect } from 'react'
import { logWhatsAppLead } from '@/app/components/WhatsAppTracker'

const WHATSAPP_LINK = /(^|\/\/)(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)\b|^whatsapp:/i
const PRIVATE_AREAS = /^\/(admin|dashboard)(\/|$)/

const titleCase = (text) => text.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

// A short, readable label for the admin "Source" column.
function describePage(pathname) {
    if (pathname === '/' || pathname === '') return 'Homepage'
    const parts = pathname.split('/').filter(Boolean)
    const last = parts[parts.length - 1] || ''
    if (parts[0] === 'property') return 'Property Detail'
    if (parts[0] === 'blog') return parts[1] ? `Blog: ${titleCase(last).slice(0, 60)}` : 'Blog'
    if (parts[0] === 'guides' && last.startsWith('circle-rate-')) return `Circle Rate Guide: ${titleCase(last.replace('circle-rate-', ''))}`
    if (parts[0] === 'guides') return `Guide: ${titleCase(last)}`
    if (parts[0] === 'tools') return titleCase(last)
    if (parts[0] === 'plot-verification') return `Plot Verification: ${titleCase(last.replace(/-varanasi$/, ''))}`
    if (parts[0] === 'vda-approved-properties') return `VDA Approved: ${titleCase(last)}`
    return titleCase(last)
}

function guessLocality(pathname) {
    const match =
        pathname.match(/plots?-for-sale-in-(.+?)(-varanasi)?$/) ||
        pathname.match(/^\/plot-verification\/(.+?)(-varanasi)?$/) ||
        pathname.match(/^\/vda-approved-properties\/(.+?)(-varanasi)?$/) ||
        pathname.match(/^\/guides\/circle-rate-(?!varanasi-2026)(.+)$/)
    return match ? titleCase(match[1]) : 'General'
}

function prefilledText(href) {
    try {
        const url = new URL(href, window.location.href)
        return (url.searchParams.get('text') || '').trim()
    } catch {
        return ''
    }
}

export default function WhatsAppClickLogger() {
    useEffect(() => {
        const onClick = (event) => {
            const link = event.target?.closest?.('a[href]')
            if (!link) return
            const href = link.getAttribute('href') || ''
            if (!WHATSAPP_LINK.test(href)) return
            if (link.hasAttribute('data-wa-notrack')) return
            const pathname = window.location.pathname
            if (PRIVATE_AREAS.test(pathname)) return

            // innerText keeps the spaces between a button's stacked label and value.
            const label = (link.getAttribute('aria-label') || link.innerText || link.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80)
            const message = prefilledText(href) || label || 'WhatsApp link clicked'
            const propertyId = link.getAttribute('data-wa-property') || ''

            logWhatsAppLead({
                sourcePage: `${describePage(pathname)} — WhatsApp link`,
                message,
                locality: link.getAttribute('data-wa-locality') || guessLocality(pathname),
                metadata: {
                    path: pathname,
                    button: label,
                    ...(propertyId ? { propertyId, title: link.getAttribute('data-wa-title') || '' } : {}),
                },
            })
        }

        // Capture phase, so a handler that stops propagation cannot hide the click.
        document.addEventListener('click', onClick, true)
        // Middle-click / "open in new tab" on desktop.
        document.addEventListener('auxclick', onClick, true)
        return () => {
            document.removeEventListener('click', onClick, true)
            document.removeEventListener('auxclick', onClick, true)
        }
    }, [])

    return null
}
