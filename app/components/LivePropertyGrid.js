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
import PropertyCard from '@/app/components/PropertyCard'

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

    const handleWhatsApp = (prop, message) => {
        trackAndOpenWhatsApp({
            sourcePage: `Locality Listing (${prop.locality || localityName || 'Public'})`,
            message,
            locality: prop.locality || localityName || 'General',
            metadata: { propertyId: prop.id, title: prop.title, price: prop.price }
        })
    }

    return (
        <section className="border-t border-gray-200 bg-gray-50 py-16">
            <div className="container mx-auto">
                {showHeading && (
                    <div className="mx-auto mb-10 max-w-2xl text-center">
                        <span className="pp-eyebrow">Admin Verified Listings</span>
                        <h2 className="pp-section-title mt-3">
                            Verified Properties in <span className="text-green-700">{localityName || 'Varanasi'}</span>
                        </h2>
                        <p className="mt-3 text-gray-600">
                            These properties have been personally verified by our team. Updated live from PropertyPass database.
                        </p>
                    </div>
                )}

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {properties.map((prop) => (
                        <PropertyCard key={prop.id} prop={prop} headingLevel="h3" onWhatsApp={handleWhatsApp} />
                    ))}
                </div>
            </div>
        </section>
    )
}
