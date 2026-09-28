'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
    Shield,
    CheckCircle2,
    MapPin,
    MessageCircle,
    Navigation,
    Phone,
    Building2,
    Home,
    Loader2,
    Eye
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { trackAndOpenWhatsApp } from '@/app/components/WhatsAppTracker'

export default function LivePropertyGrid({ locality, localityName, maxPrice, showHeading = true, featuredOnly = false, initialProperties = null }) {
    // CRITICAL FOR SEO: Never show loading state when initialProperties are provided.
    // Googlebot must always see the server-rendered property listings in the initial HTML.
    // The useEffect only silently refreshes data in the background without disrupting visible content.
    const hasInitial = initialProperties && initialProperties.length > 0
    const [properties, setProperties] = useState(initialProperties || [])
    const [loading, setLoading] = useState(hasInitial ? false : true)
    const hasFetchedRef = useRef(false)

    useEffect(() => {
        // Skip duplicate fetches on re-render
        if (hasFetchedRef.current) return
        hasFetchedRef.current = true
        fetchProperties()
    }, [locality, featuredOnly, maxPrice])

    const fetchProperties = async () => {
        try {
            let url = featuredOnly
                ? `/api/properties/public?featured=true`
                : `/api/properties/public?locality=${encodeURIComponent(locality || '')}`
            if (maxPrice && !featuredOnly) url += `&maxPrice=${maxPrice}`

            const res = await fetch(url)
            if (res.ok) {
                const data = await res.json()
                let list = data.properties || []
                // Fallback: If no properties found for specific locality filter, load all published properties
                if (list.length === 0 && locality && locality !== 'all' && !featuredOnly) {
                    let fallbackUrl = `/api/properties/public`
                    if (maxPrice) fallbackUrl += `?maxPrice=${maxPrice}`
                    const fallbackRes = await fetch(fallbackUrl)
                    if (fallbackRes.ok) {
                        const fallbackData = await fallbackRes.json()
                        list = fallbackData.properties || []
                    }
                }

                // Only update state if we got real data — never clear existing server-rendered properties
                if (list.length > 0) {
                    if (initialProperties && initialProperties.length > 0) {
                        const fetchedIds = new Set(list.map(p => p.id))
                        const extraInitial = initialProperties.filter(p => !fetchedIds.has(p.id))
                        setProperties([...list, ...extraInitial])
                    } else {
                        setProperties(list)
                    }
                }
                // If API returned empty but we have initialProperties, keep showing them
            }
        } catch (err) {
            // On error, keep showing whatever we already have (initialProperties or previously fetched)
            console.error('Failed to fetch live properties:', err)
        } finally {
            setLoading(false)
        }
    }

    const formatPrice = (price) => {
        if (!price) return 'Price on Request'
        if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
        if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
        return `₹${price?.toLocaleString('en-IN')}`
    }

    // CRITICAL SEO FIX: Only show loading spinner if we have NO initial server-rendered data.
    // If initialProperties were provided (SSR), we ALWAYS render them immediately — 
    // Googlebot and other crawlers will see full property listings in the initial HTML.
    if (loading && !hasInitial) {
        return (
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4 flex justify-center">
                    <div className="flex items-center gap-3 text-gray-400">
                        <Loader2 className="h-5 w-5 animate-spin text-green-600" />
                        <span className="text-sm font-medium">Loading verified properties...</span>
                    </div>
                </div>
            </section>
        )
    }

    if (properties.length === 0) {
        return null // Don't render anything if no live properties
    }

    return (
        <section className="py-16 bg-gradient-to-b from-green-50/50 to-white border-t border-green-100">
            <div className="container mx-auto px-4">
                {showHeading && (
                    <div className="text-center mb-12 space-y-3">
                        <Badge className="bg-green-100 text-green-700 border-none px-4 py-1.5 font-bold tracking-widest text-[10px] uppercase rounded-full">
                            ✅ Admin Verified Listings
                        </Badge>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                            Verified Properties in <span className="text-green-600">{localityName || 'Varanasi'}</span>
                        </h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            These properties have been personally verified by our team. Updated live from PropertyPass database.
                        </p>
                    </div>
                )}

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((prop) => (
                        <Card key={prop.id} className="group overflow-hidden border border-gray-100 hover:border-green-500 hover:shadow-2xl transition-all duration-500 flex flex-col rounded-3xl bg-white shadow-sm" itemScope itemType="https://schema.org/RealEstateListing">
                            {/* Image */}
                            <div className="relative h-56 overflow-hidden bg-gray-100">
                                {prop.photos && prop.photos.length > 0 ? (
                                    <img
                                        src={prop.photos[0]}
                                        alt={prop.title}
                                        itemProp="image"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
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
                                    <Badge className="bg-gray-900/80 backdrop-blur-md text-white border-none px-3 py-1 font-bold tracking-widest text-[10px] uppercase rounded-full">
                                        {prop.property_type === 'flat' ? 'FLAT' : prop.property_type === 'house' ? 'HOUSE' : 'PLOT'}
                                    </Badge>
                                    {prop.verification_status === 'verified' && (
                                        <Badge className="bg-green-600/90 backdrop-blur-md text-white border-none px-3 py-1 font-bold tracking-widest text-[10px] uppercase rounded-full">
                                            VERIFIED
                                        </Badge>
                                    )}
                                </div>
                                <div className="absolute top-4 right-4">
                                    <div className="bg-white/90 backdrop-blur-md p-2.5 rounded-2xl shadow-xl border border-white/20">
                                        <Shield className="h-5 w-5 text-green-600" />
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <CardContent className="p-6 flex-1 flex flex-col space-y-4">
                                <div className="space-y-1.5">
                                    <h2 itemProp="name" className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors tracking-tight leading-tight line-clamp-2">
                                        {prop.title}
                                    </h2>
                                    <div className="flex items-center gap-2 text-slate-500 font-medium text-xs">
                                        <MapPin className="h-3.5 w-3.5 text-green-600 flex-shrink-0" />
                                        <span itemProp="address" className="truncate">{prop.location}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 py-4 border-y border-slate-100">
                                    <div className="space-y-0.5">
                                        <p className="text-xs uppercase font-bold text-slate-500 tracking-wider">Price</p>
                                        <p itemProp="price" className="text-lg font-black text-gray-900">{formatPrice(prop.price)}</p>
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
                                            <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 font-black px-3 text-xs">
                                                {prop.vda_approval_number}
                                            </Badge>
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

                                {/* CTA Buttons - De-cluttered side by side */}
                                <div className="pt-3 flex items-center gap-2 mt-auto">
                                    <Link href={`/property/${prop.id}`} className="flex-1">
                                        <Button
                                            className="w-full bg-green-600 hover:bg-green-700 text-white h-11 text-sm font-semibold rounded-xl gap-1.5 shadow-sm"
                                        >
                                            <Eye className="h-4 w-4" /> View Details
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        aria-label="Enquire on WhatsApp"
                                        className="h-11 w-11 border-green-200 text-green-700 hover:bg-green-50 rounded-xl flex-shrink-0"
                                        onClick={() => {
                                            const msg = `Hi, I'm interested in: ${prop.title} (${formatPrice(prop.price)}) — ID: PP-${prop.id?.substring(0, 8).toUpperCase()}`
                                            trackAndOpenWhatsApp({
                                                sourcePage: `Locality Listing (${prop.locality || localityName || 'Public'})`,
                                                message: msg,
                                                locality: prop.locality || localityName || 'General',
                                                metadata: { propertyId: prop.id, title: prop.title, price: prop.price }
                                            })
                                        }}
                                    >
                                        <MessageCircle className="h-5 w-5" />
                                    </Button>
                                </div>
                            </CardContent>

                            {/* Verified Footer */}
                            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                <span className="text-xs font-bold text-slate-600">PropertyPass Admin Verified</span>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
