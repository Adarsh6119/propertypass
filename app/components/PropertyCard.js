// Shared listing card. No hooks and no 'use client', so it renders on the
// server (StaticPropertyList) and inside client grids (LivePropertyGrid) alike.

import Link from 'next/link'
import { BadgeCheck, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react'
import { getDefaultPropertyImage } from '@/lib/utils'

export function formatPrice(price) {
    if (!price) return 'Price on Request'
    const trim = (n) => String(Number(n.toFixed(2)))
    if (price >= 10000000) return `₹${trim(price / 10000000)} Cr`
    if (price >= 100000) return `₹${trim(price / 100000)} Lakh`
    return `₹${Number(price).toLocaleString('en-IN')}`
}

// Sizes are stored as a bare number of square feet ("1000"); show the unit.
export function formatArea(size) {
    if (size === undefined || size === null || String(size).trim() === '') return null
    const text = String(size).trim()
    if (/^\d+(\.\d+)?$/.test(text)) return `${Number(text).toLocaleString('en-IN')} sq.ft`
    return text
}

export function pricePerSqft(price, size) {
    const area = parseFloat(String(size || '').replace(/[^0-9.]/g, ''))
    if (!price || !area) return null
    return `₹${Math.round(price / area).toLocaleString('en-IN')}/sq.ft`
}

export function propertyCode(id) {
    return `PP-${String(id || '').substring(0, 8).toUpperCase()}`
}

const TYPE_LABEL = { flat: 'Flat', house: 'House', plot: 'Plot', commercial: 'Commercial' }

export default function PropertyCard({ prop, headingLevel = 'h3', onWhatsApp }) {
    const Heading = headingLevel
    const href = `/property/${prop.id}`
    const photoSrc = (prop.photos && prop.photos.length > 0 && prop.photos[0])
        ? prop.photos[0]
        : getDefaultPropertyImage(prop.locality || prop.property_type)
    const price = formatPrice(prop.price)
    const area = formatArea(prop.size)
    const rate = pricePerSqft(prop.price, prop.size)
    const code = propertyCode(prop.id)
    const verified = prop.verification_status === 'verified'
    const typeLabel = TYPE_LABEL[prop.property_type] || 'Plot'
    const waText = `Hi, I am interested in: ${prop.title} (${price}) — ID: ${code}`

    const facts = [
        area && { label: 'Area', value: area },
        prop.bedrooms
            ? { label: 'Config', value: `${prop.bedrooms} BHK${prop.bathrooms ? ` / ${prop.bathrooms} Bath` : ''}` }
            : rate && { label: 'Rate', value: rate },
    ].filter(Boolean)

    return (
        <article
            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-xl"
            itemScope
            itemType="https://schema.org/RealEstateListing"
        >
            <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-gray-100" tabIndex={-1} aria-hidden="true">
                <img
                    src={photoSrc}
                    alt={prop.title}
                    loading="lazy"
                    itemProp="image"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
                    {verified ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-green-800 shadow-sm">
                            <BadgeCheck className="h-3.5 w-3.5 text-green-600" /> Verified
                        </span>
                    ) : <span />}
                    <span className="rounded-full bg-gray-900/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                        {typeLabel}
                    </span>
                </span>
            </Link>

            <div className="flex flex-1 flex-col p-5">
                <p className="font-display text-[1.6rem] leading-none text-gray-900" itemProp="price">{price}</p>

                <Heading className="mt-3 text-[15px] font-semibold leading-snug text-gray-900 line-clamp-2" itemProp="name">
                    <Link href={href} className="hover:text-green-700 transition-colors">{prop.title}</Link>
                </Heading>

                <p className="mt-1.5 flex items-start gap-1.5 text-[13px] leading-snug text-gray-500">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" />
                    <span className="line-clamp-2" itemProp="address">{prop.location}</span>
                </p>

                <dl className="mt-4 border-y border-gray-100 py-3">
                    <div className="grid grid-cols-2">
                        {facts.map((fact, i) => (
                            <div key={fact.label} className={`min-w-0 ${i > 0 ? 'border-l border-gray-100 pl-4' : 'pr-4'}`}>
                                <dt className="text-[10px] font-medium uppercase text-gray-500">{fact.label}</dt>
                                <dd className="mt-1 truncate text-sm font-semibold text-gray-900" title={fact.value}>{fact.value}</dd>
                            </div>
                        ))}
                    </div>
                    {prop.vda_approval_number && (
                        <div className="mt-3 flex items-center justify-between gap-3 border-t border-gray-100 pt-3">
                            <dt className="text-[10px] font-medium uppercase text-gray-500">VDA Approval</dt>
                            <dd className="truncate text-[13px] font-semibold text-green-700" title={prop.vda_approval_number}>{prop.vda_approval_number}</dd>
                        </div>
                    )}
                </dl>

                <div className="mt-auto flex items-center gap-2 pt-4">
                    <Link
                        href={href}
                        className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-gray-900 text-sm font-semibold text-white transition-colors hover:bg-green-700"
                    >
                        View Details <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    {onWhatsApp ? (
                        <button
                            type="button"
                            onClick={() => onWhatsApp(prop, waText)}
                            aria-label="Enquire on WhatsApp"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-300 text-green-700 transition-colors hover:border-green-600 hover:bg-green-50"
                        >
                            <MessageCircle className="h-5 w-5" />
                        </button>
                    ) : (
                        <a
                            href={`https://wa.me/918400565666?text=${encodeURIComponent(waText)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Enquire on WhatsApp"
                            data-wa-property={prop.id}
                            data-wa-title={prop.title}
                            data-wa-locality={prop.locality || prop.location || 'General'}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-300 text-green-700 transition-colors hover:border-green-600 hover:bg-green-50"
                        >
                            <MessageCircle className="h-5 w-5" />
                        </a>
                    )}
                </div>

                <p className="mt-3 text-center text-[11px] text-gray-500">
                    {verified ? 'PropertyPass Admin Verified · ' : ''}Verified ID: {code}
                </p>
            </div>
        </article>
    )
}
