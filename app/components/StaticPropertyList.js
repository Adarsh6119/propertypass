// IMPORTANT: This is a SERVER COMPONENT — NO 'use client' directive.
// This ensures property listing data is rendered as static HTML in the initial page response,
// making it fully visible to search engine crawlers (Googlebot, Bingbot, etc.)
// without requiring JavaScript execution.

import React from 'react'
import { BadgeCheck } from 'lucide-react'
import PropertyCard from '@/app/components/PropertyCard'
import PropertyBrowser from '@/app/components/PropertyBrowser'

// Below this many listings, sort and filter controls are more clutter than help.
const FILTER_MIN_ITEMS = 4

// showHeader={false} is for pages that already print their own section heading above the grid.
export default function StaticPropertyList({ properties, localityName, showHeader = true }) {
    if (!properties || properties.length === 0) return null

    const schemaData = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": `Verified Properties in ${localityName || 'Varanasi'}`,
        "numberOfItems": properties.length,
        "itemListElement": properties.map((prop, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
                "@type": "RealEstateListing",
                "name": prop.title,
                "description": prop.description || `Verified plot for sale in ${prop.location}`,
                "url": `https://propertypass.in/property/${prop.id}`,
                "price": prop.price,
                "priceCurrency": "INR",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": prop.location || localityName || "Varanasi",
                    "addressRegion": "UP",
                    "addressCountry": "IN"
                }
            }
        }))
    };

    return (
        <section aria-label={`Verified Catalog Index ${localityName || 'Varanasi'}`} className={showHeader ? 'mt-10 border-t border-gray-200 pt-10' : ''}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
            />
            {showHeader && (
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                    <span className="pp-eyebrow inline-flex items-center gap-1.5">
                        <BadgeCheck className="h-3.5 w-3.5" /> 100% Verified Properties
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-gray-900 md:text-[2rem] md:leading-tight">
                        Verified Plots & Land for Sale — <span className="text-green-700">{localityName || 'Varanasi'}</span>
                    </h3>
                    <p className="mt-2 text-sm text-gray-600">
                        Physically inspected and legally verified property listings with complete document checks.
                    </p>
                </div>
                <span className="shrink-0 self-start rounded-full border border-gray-300 px-3.5 py-1.5 text-xs font-medium text-gray-700 md:self-auto">
                    {properties.length} Verified Properties
                </span>
            </div>
            )}

            {showHeader && properties.length >= FILTER_MIN_ITEMS ? (
                <PropertyBrowser properties={properties} />
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {properties.map((prop) => (
                        <PropertyCard key={prop.id} prop={prop} headingLevel="h3" />
                    ))}
                </div>
            )}
        </section>
    )
}
