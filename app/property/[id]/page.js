import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
    Shield, CheckCircle2, MapPin, MessageCircle, Phone, Building2, Home,
    ArrowLeft, IndianRupee, Ruler, BedDouble, Bath, Share2,
    Calendar, Star, FileCheck2, Navigation
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import PropertyGallery from '@/components/property/PropertyGallery'
import { getPropertyById, staticFeaturedProperties } from '@/app/data/properties-data'

export const revalidate = 3600
export const dynamicParams = true

export async function generateStaticParams() {
    // Use only static properties for build — DB properties render on-demand via ISR
    return staticFeaturedProperties.map((prop) => ({
        id: String(prop.id),
    }))
}

export async function generateMetadata({ params }) {
    const property = await getPropertyById(params?.id)

    if (!property) {
        return {
            title: 'Property Not Found | PropertyPass',
            description: 'This property may have been removed or is no longer available.',
        }
    }

    const formatPrice = (price) => {
        if (!price) return 'Price on Request'
        if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
        if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`
        return `₹${price?.toLocaleString('en-IN')}`
    }

    return {
        title: `${property.title} — ${formatPrice(property.price)} | PropertyPass Verified`,
        description: `${property.title} for sale in ${property.location || 'Varanasi'}. ${property.size || ''} ${property.property_type || 'plot'} at ${formatPrice(property.price)}. VDA approved & document verified by PropertyPass.`,
        alternates: {
            canonical: `https://propertypass.in/property/${property.id}`,
        },
        openGraph: {
            title: `${property.title} — ${formatPrice(property.price)}`,
            description: `${property.size || ''} verified ${property.property_type || 'plot'} in ${property.location || 'Varanasi'}. ${property.verification_status === 'verified' ? '✅ PropertyPass Verified' : ''}`,
            url: `https://propertypass.in/property/${property.id}`,
            images: property.photos && property.photos.length > 0
                ? [{ url: property.photos[0], width: 1200, height: 630 }]
                : [{ url: '/og-image.jpg', width: 1200, height: 630 }],
        },
    }
}

export default async function PropertyDetailPage({ params }) {
    const property = await getPropertyById(params?.id)

    if (!property) {
        notFound()
    }

    const formatPrice = (price) => {
        if (!price) return 'Price on Request'
        if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
        if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`
        return `₹${price?.toLocaleString('en-IN')}`
    }

    const photos = property.photos && property.photos.length > 0 ? property.photos : []
    const propertyType = property.property_type || 'plot'

    const productSchema = {
        "@context": "https://schema.org",
        "@type": "RealEstateListing",
        "name": property.title,
        "description": property.description || `${property.title} in ${property.location || 'Varanasi'}`,
        "url": `https://propertypass.in/property/${property.id}`,
        "image": photos[0] || "https://propertypass.in/og-image.jpg",
        "offers": {
            "@type": "Offer",
            "price": property.price || 0,
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock"
        },
        "address": {
            "@type": "PostalAddress",
            "addressLocality": property.locality || "Varanasi",
            "addressRegion": "Uttar Pradesh",
            "addressCountry": "IN"
        }
    }

    // Build WhatsApp URL server-side
    const whatsappMsg = encodeURIComponent(
        `Hi PropertyPass, I'm interested in: ${property.title} (${formatPrice(property.price)}) in ${property.location || 'Varanasi'}. Property ID: PP-${property.id?.substring(0, 8).toUpperCase()}. Please share more details and arrange a site visit.`
    )
    const whatsappUrl = `https://wa.me/918400565666?text=${whatsappMsg}`

    return (
        <main className="bg-gray-50 min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
            />
            <Header />

            <div className="pt-20">
                {/* Breadcrumb */}
                <div className="bg-white border-b border-gray-100">
                    <div className="container mx-auto px-4 sm:px-6 py-3 max-w-6xl">
                        <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                            <Link href="/" className="hover:text-green-600 transition-colors">Home</Link>
                            <span>/</span>
                            <Link href="/vda-approved-hub" className="hover:text-green-600 transition-colors">Properties</Link>
                            <span>/</span>
                            <span className="text-gray-700 truncate max-w-[200px]">{property.title}</span>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 sm:px-6 py-6 max-w-6xl">
                    {/* Back Button */}
                    <Link
                        href="/vda-approved-hub"
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 font-semibold mb-6 transition-colors w-fit"
                    >
                        <ArrowLeft className="h-4 w-4" /> Back to listings
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column — Images + Details */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Photo Gallery (Client Component) */}
                            <PropertyGallery
                                photos={photos}
                                title={property.title}
                                verificationStatus={property.verification_status}
                                propertyType={propertyType}
                            />

                            {/* Property Title & Location */}
                            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-4">
                                <div className="space-y-2">
                                    <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight">
                                        {property.title}
                                    </h1>
                                    <div className="flex items-center gap-2 text-gray-500 font-medium text-sm">
                                        <MapPin className="h-4 w-4 text-red-500 flex-shrink-0" />
                                        <span>{property.location || 'Varanasi, Uttar Pradesh'}</span>
                                    </div>
                                </div>

                                {/* Key Stats Grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                                    <div className="space-y-1 p-3 bg-green-50 rounded-2xl">
                                        <p className="text-[10px] uppercase font-black text-green-600 tracking-widest">Price</p>
                                        <p className="text-xl font-black text-gray-900">{formatPrice(property.price)}</p>
                                    </div>
                                    <div className="space-y-1 p-3 bg-blue-50 rounded-2xl">
                                        <p className="text-[10px] uppercase font-black text-blue-600 tracking-widest">Size</p>
                                        <p className="text-xl font-black text-gray-900">{property.size || 'N/A'}</p>
                                    </div>
                                    {property.bedrooms && (
                                        <div className="space-y-1 p-3 bg-purple-50 rounded-2xl">
                                            <p className="text-[10px] uppercase font-black text-purple-600 tracking-widest">Config</p>
                                            <p className="text-xl font-black text-gray-900">{property.bedrooms} BHK</p>
                                        </div>
                                    )}
                                    <div className="space-y-1 p-3 bg-amber-50 rounded-2xl">
                                        <p className="text-[10px] uppercase font-black text-amber-600 tracking-widest">Type</p>
                                        <p className="text-xl font-black text-gray-900 capitalize">{propertyType}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            {property.description && (
                                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-4">
                                    <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
                                        <FileCheck2 className="h-5 w-5 text-green-600" /> About This Property
                                    </h2>
                                    <p className="text-gray-600 leading-relaxed whitespace-pre-line">{property.description}</p>
                                </div>
                            )}

                            {/* Property Details Table */}
                            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-4">
                                <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
                                    <Shield className="h-5 w-5 text-green-600" /> Property Details
                                </h2>
                                <div className="divide-y divide-gray-100">
                                    {[
                                        { label: 'Property ID', value: `PP-${property.id?.substring(0, 8).toUpperCase()}`, icon: '🆔' },
                                        { label: 'Property Type', value: propertyType.charAt(0).toUpperCase() + propertyType.slice(1), icon: '🏠' },
                                        { label: 'Price', value: formatPrice(property.price), icon: '💰' },
                                        { label: 'Size / Area', value: property.size || 'Not specified', icon: '📐' },
                                        property.bedrooms && { label: 'Bedrooms', value: property.bedrooms, icon: '🛏️' },
                                        property.bathrooms && { label: 'Bathrooms', value: property.bathrooms, icon: '🚿' },
                                        { label: 'Location', value: property.location || 'Varanasi', icon: '📍' },
                                        property.locality && { label: 'Locality', value: property.locality.charAt(0).toUpperCase() + property.locality.slice(1), icon: '🗺️' },
                                        property.vda_approval_number && { label: 'VDA Approval No.', value: property.vda_approval_number, icon: '✅' },
                                        { label: 'Verification Status', value: property.verification_status === 'verified' ? '✅ Admin Verified' : property.verification_status === 'pending' ? '⏳ Pending' : property.verification_status, icon: '🔍' },
                                        property.created_at && { label: 'Listed On', value: new Date(property.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }), icon: '📅' },
                                        { label: 'Listed By', value: property.agent_name || 'PropertyPass Team', icon: '👤' },
                                    ].filter(Boolean).map((row, idx) => (
                                        <div key={idx} className="flex items-center justify-between py-3.5 gap-4">
                                            <span className="text-sm text-gray-500 font-medium flex items-center gap-2">
                                                <span className="text-base">{row.icon}</span> {row.label}
                                            </span>
                                            <span className="text-sm font-bold text-gray-900 text-right">{row.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Verification Trust Strip */}
                            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center flex-shrink-0">
                                        <Shield className="h-7 w-7 text-white" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="font-black text-lg">PropertyPass Verified</h3>
                                        <p className="text-green-100 text-sm leading-relaxed">
                                            This property has been verified by our team. We check Sale Deed, Khatauni,
                                            VDA Master Plan 2031 alignment, and RERA registration status for every listing.
                                        </p>
                                        <div className="flex flex-wrap gap-3 pt-2">
                                            <Badge className="bg-white/20 text-white border-none text-xs font-bold px-3 py-1">Title Verified</Badge>
                                            <Badge className="bg-white/20 text-white border-none text-xs font-bold px-3 py-1">Document Check</Badge>
                                            <Badge className="bg-white/20 text-white border-none text-xs font-bold px-3 py-1">Site Inspected</Badge>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Sidebar — Contact & CTA */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="lg:sticky lg:top-24 space-y-6">
                                {/* Price Card */}
                                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-5">
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-400 uppercase font-black tracking-widest">Asking Price</p>
                                        <p className="text-3xl font-black text-gray-900">{formatPrice(property.price)}</p>
                                        {property.size && property.price && (
                                            <p className="text-xs text-gray-400 font-medium">
                                                ≈ ₹{Math.round(property.price / parseFloat((property.size || '1').replace(/[^0-9.]/g, '') || 1)).toLocaleString('en-IN')} per sq.ft (approx)
                                            </p>
                                        )}
                                    </div>

                                    {/* Primary CTA — WhatsApp */}
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full bg-green-600 hover:bg-green-700 h-14 text-base font-black rounded-2xl gap-3 shadow-lg shadow-green-500/20 flex items-center justify-center text-white transition-colors"
                                    >
                                        <MessageCircle className="h-5 w-5" /> WhatsApp Enquiry
                                    </a>

                                    {/* Secondary CTA — Call */}
                                    {property.owner_contact && (
                                        <a
                                            href={`tel:${property.owner_contact}`}
                                            className="w-full border border-gray-200 hover:bg-gray-50 h-12 text-sm font-bold rounded-2xl gap-2 flex items-center justify-center text-gray-700 transition-colors"
                                        >
                                            <Phone className="h-4 w-4 text-green-600" /> Call Now — {property.owner_contact}
                                        </a>
                                    )}

                                    <p className="text-[10px] text-gray-400 text-center font-medium">
                                        By contacting, you agree to PropertyPass Terms of Service
                                    </p>
                                </div>

                                {/* Quick Info Card */}
                                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
                                    <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest">Quick Info</h3>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-900">Admin Verified</p>
                                                <p className="text-[10px] text-gray-400">Documents personally checked</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                                <Navigation className="h-4 w-4 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-900">Site Visit Available</p>
                                                <p className="text-[10px] text-gray-400">Free physical inspection on request</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                                <Star className="h-4 w-4 text-amber-500" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-900">Premium Listing</p>
                                                <p className="text-[10px] text-gray-400">Featured on PropertyPass</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}
