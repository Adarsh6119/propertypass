// IMPORTANT: This is a SERVER COMPONENT — NO 'use client' directive.
// This ensures property listing data is rendered as static HTML in the initial page response,
// making it fully visible to search engine crawlers (Googlebot, Bingbot, etc.)
// without requiring JavaScript execution.

import React from 'react'
import Link from 'next/link'
import {
    Shield,
    CheckCircle2,
    MapPin,
    Building2,
    Home,
    Eye,
    MessageCircle
} from 'lucide-react'

function formatPrice(price) {
    if (!price) return 'Price on Request'
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
    if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
    return `₹${price?.toLocaleString('en-IN')}`
}

export default function StaticPropertyList({ properties, localityName }) {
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
        <section aria-label={`Verified Catalog Index ${localityName || 'Varanasi'}`} className="mt-10 pt-8 border-t border-slate-200">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
            />
            <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <span className="text-xs font-bold text-green-700 uppercase tracking-wider bg-green-100 border border-green-200 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-600" /> 100% Verified Properties
                    </span>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-2.5 tracking-tight">
                        Verified Plots & Land for Sale — <span className="text-green-600">{localityName || 'Varanasi'}</span>
                    </h3>
                    <p className="text-sm text-gray-500 font-medium mt-1">
                        Physically inspected and legally verified property listings with complete document checks.
                    </p>
                </div>
                <span className="text-xs font-bold text-gray-600 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl self-start md:self-auto shrink-0">
                    {properties.length} Verified Properties
                </span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((prop) => (
                <article
                    key={prop.id}
                    className="group overflow-hidden border border-gray-200 hover:border-green-500 hover:shadow-2xl transition-all duration-500 flex flex-col rounded-3xl bg-white shadow-sm"
                    itemScope
                    itemType="https://schema.org/RealEstateListing"
                >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden bg-gray-100">
                        {prop.photos && prop.photos.length > 0 ? (
                            <img
                                src={prop.photos[0]}
                                alt={prop.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                loading="lazy"
                                itemProp="image"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">
                                {prop.property_type === 'flat' ? (
                                    <Building2 className="h-16 w-16 text-green-300" />
                                ) : (
                                    <Home className="h-16 w-16 text-green-300" />
                                )}
                            </div>
                        )}
                        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                            <span className="bg-gray-900/80 backdrop-blur-md text-white border-none px-3 py-1 font-bold tracking-widest text-[10px] uppercase rounded-full inline-flex items-center">
                                {prop.property_type === 'flat' ? 'FLAT' : prop.property_type === 'house' ? 'HOUSE' : 'PLOT'}
                            </span>
                            {prop.verification_status === 'verified' && (
                                <span className="bg-green-600/90 backdrop-blur-md text-white border-none px-3 py-1 font-bold tracking-widest text-[10px] uppercase rounded-full inline-flex items-center">
                                    VERIFIED
                                </span>
                            )}
                        </div>
                        <div className="absolute top-4 right-4">
                            <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-2xl shadow-xl border border-white/20">
                                <Shield className="h-5 w-5 text-green-600" />
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col space-y-4">
                        <div className="space-y-1.5">
                            <h3
                                className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors tracking-tight leading-tight line-clamp-2"
                                itemProp="name"
                            >
                                {prop.title}
                            </h3>
                            <div className="flex items-center gap-2 text-slate-500 font-medium text-xs">
                                <MapPin className="h-3.5 w-3.5 text-green-600 flex-shrink-0" />
                                <span className="truncate" itemProp="address">{prop.location}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 py-4 border-y border-slate-100">
                            <div className="space-y-0.5">
                                <p className="text-xs uppercase font-bold text-slate-500 tracking-wider">Price</p>
                                <p className="text-lg font-black text-gray-900" itemProp="price">{formatPrice(prop.price)}</p>
                            </div>
                            <div className="space-y-0.5 border-l pl-3">
                                <p className="text-xs uppercase font-bold text-slate-500 tracking-wider">Size</p>
                                <p className="text-lg font-black text-gray-900">{prop.size || 'N/A'}</p>
                            </div>
                        </div>

                        {/* VDA & Extra Info */}
                        <div className="space-y-2">
                            {prop.vda_approval_number && (
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-slate-500 font-semibold">VDA Approval:</span>
                                    <span className="text-green-600 border border-green-200 bg-green-50 font-black px-3 text-xs rounded-full py-0.5">
                                        {prop.vda_approval_number}
                                    </span>
                                </div>
                            )}
                            {prop.bedrooms && (
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-slate-500 font-semibold">Config:</span>
                                    <span className="text-gray-900 font-bold text-xs">
                                        {prop.bedrooms} BHK{prop.bathrooms ? ` / ${prop.bathrooms} Bath` : ''}
                                    </span>
                                </div>
                            )}
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-slate-500 font-semibold">Verified ID:</span>
                                <span className="text-gray-900 font-bold text-xs">PP-{prop.id?.substring(0, 8).toUpperCase()}</span>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="pt-3 flex items-center gap-2 mt-auto">
                            <Link href={`/property/${prop.id}`} className="flex-1">
                                <span className="w-full bg-green-600 hover:bg-green-700 text-white h-11 text-sm font-semibold rounded-xl gap-1.5 shadow-sm flex items-center justify-center transition-colors">
                                    <Eye className="h-4 w-4 mr-1.5" /> View Details
                                </span>
                            </Link>
                            <a
                                href={`https://wa.me/918400565666?text=${encodeURIComponent(`Hi, I am interested in: ${prop.title} (${formatPrice(prop.price)}) — ID: PP-${prop.id?.substring(0, 8).toUpperCase()}`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Enquire on WhatsApp"
                                className="h-11 w-11 border border-green-200 text-green-700 hover:bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
                            >
                                <MessageCircle className="h-5 w-5 text-green-600" />
                            </a>
                        </div>
                    </div>

                    {/* Verified Footer */}
                    <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span className="text-xs font-bold text-slate-600">PropertyPass Admin Verified</span>
                    </div>
                </article>
            ))}
        </div>
    </section>
)
}
