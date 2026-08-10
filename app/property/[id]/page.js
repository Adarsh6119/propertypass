'use client'

import React, { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
    Shield, CheckCircle2, MapPin, MessageCircle, Phone, Building2, Home,
    Loader2, ArrowLeft, IndianRupee, Ruler, BedDouble, Bath, Share2,
    Calendar, ChevronLeft, ChevronRight, Star, FileCheck2, Navigation
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { trackAndOpenWhatsApp } from '@/app/components/WhatsAppTracker'

export default function PropertyDetailPage() {
    const params = useParams()
    const [property, setProperty] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [activePhoto, setActivePhoto] = useState(0)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        fetchProperty()
    }, [params.id])

    const fetchProperty = async () => {
        setLoading(true)
        try {
            const res = await fetch(`/api/properties/${params.id}`)
            if (res.ok) {
                const data = await res.json()
                setProperty(data.property)
            } else {
                setError('Property not found')
            }
        } catch (err) {
            setError('Failed to load property')
        } finally {
            setLoading(false)
        }
    }

    const formatPrice = (price) => {
        if (!price) return 'Price on Request'
        if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
        if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`
        return `₹${price?.toLocaleString('en-IN')}`
    }

    const handleShare = async () => {
        const url = window.location.href
        if (navigator.share) {
            try {
                await navigator.share({ title: property?.title, url })
            } catch {}
        } else {
            navigator.clipboard.writeText(url)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    const handleWhatsAppEnquiry = () => {
        const msg = `Hi PropertyPass, I'm interested in: ${property.title} (${formatPrice(property.price)}) in ${property.location || 'Varanasi'}. Property ID: PP-${property.id?.substring(0, 8).toUpperCase()}. Please share more details and arrange a site visit.`
        trackAndOpenWhatsApp({
            sourcePage: `Property Detail Page`,
            message: msg,
            locality: property.locality || 'General',
            metadata: { propertyId: property.id, title: property.title, price: property.price }
        })
    }

    if (loading) {
        return (
            <main className="bg-white min-h-screen">
                <Header />
                <div className="pt-24 flex items-center justify-center min-h-[60vh]">
                    <div className="text-center space-y-4">
                        <Loader2 className="h-10 w-10 animate-spin text-green-600 mx-auto" />
                        <p className="text-gray-500 font-medium">Loading property details...</p>
                    </div>
                </div>
                <Footer />
            </main>
        )
    }

    if (error || !property) {
        return (
            <main className="bg-white min-h-screen">
                <Header />
                <div className="pt-24 flex items-center justify-center min-h-[60vh]">
                    <div className="text-center space-y-4">
                        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto">
                            <Home className="h-10 w-10 text-red-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900">Property Not Found</h2>
                        <p className="text-gray-500">This property may have been removed or is no longer available.</p>
                        <Link href="/">
                            <Button className="bg-green-600 hover:bg-green-700 mt-4">
                                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
                            </Button>
                        </Link>
                    </div>
                </div>
                <Footer />
            </main>
        )
    }

    const photos = property.photos && property.photos.length > 0
        ? property.photos
        : []
    const hasPhotos = photos.length > 0
    const propertyType = property.property_type || 'plot'

    return (
        <main className="bg-gray-50 min-h-screen">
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
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 font-semibold mb-6 transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" /> Back to listings
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column — Images + Details */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Photo Gallery */}
                            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                                {hasPhotos ? (
                                    <div className="relative">
                                        <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                                            <img
                                                src={photos[activePhoto]}
                                                alt={`${property.title} — Photo ${activePhoto + 1}`}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        {/* Navigation Arrows */}
                                        {photos.length > 1 && (
                                            <>
                                                <button
                                                    onClick={() => setActivePhoto(prev => prev === 0 ? photos.length - 1 : prev - 1)}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
                                                >
                                                    <ChevronLeft className="h-5 w-5 text-gray-700" />
                                                </button>
                                                <button
                                                    onClick={() => setActivePhoto(prev => prev === photos.length - 1 ? 0 : prev + 1)}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
                                                >
                                                    <ChevronRight className="h-5 w-5 text-gray-700" />
                                                </button>
                                            </>
                                        )}
                                        {/* Photo Counter */}
                                        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-full">
                                            {activePhoto + 1} / {photos.length}
                                        </div>
                                        {/* Status Badges */}
                                        <div className="absolute top-4 left-4 flex gap-2">
                                            {property.verification_status === 'verified' && (
                                                <Badge className="bg-green-600 text-white border-none px-3 py-1 font-bold text-xs shadow-lg">
                                                    <CheckCircle2 className="h-3 w-3 mr-1" /> VERIFIED
                                                </Badge>
                                            )}
                                            <Badge className="bg-white/90 backdrop-blur text-gray-900 border-none px-3 py-1 font-bold text-xs shadow-lg uppercase">
                                                {propertyType}
                                            </Badge>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="aspect-[16/10] bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
                                        {propertyType === 'flat' || propertyType === 'house' ? (
                                            <Building2 className="h-24 w-24 text-green-300" />
                                        ) : (
                                            <Home className="h-24 w-24 text-green-300" />
                                        )}
                                    </div>
                                )}

                                {/* Thumbnail Strip */}
                                {photos.length > 1 && (
                                    <div className="flex gap-2 p-4 overflow-x-auto">
                                        {photos.map((photo, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => setActivePhoto(idx)}
                                                className={`w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                                                    activePhoto === idx
                                                        ? 'border-green-500 shadow-md scale-105'
                                                        : 'border-transparent opacity-60 hover:opacity-100'
                                                }`}
                                            >
                                                <img src={photo} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Property Title & Location */}
                            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-4">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="space-y-2 flex-1">
                                        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight">
                                            {property.title}
                                        </h1>
                                        <div className="flex items-center gap-2 text-gray-500 font-medium text-sm">
                                            <MapPin className="h-4 w-4 text-red-500 flex-shrink-0" />
                                            <span>{property.location || 'Varanasi, Uttar Pradesh'}</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleShare}
                                        className="p-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors flex-shrink-0"
                                        title="Share Property"
                                    >
                                        <Share2 className="h-5 w-5 text-gray-500" />
                                    </button>
                                </div>
                                {copied && (
                                    <p className="text-xs text-green-600 font-bold">✓ Link copied to clipboard!</p>
                                )}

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
                            {/* Sticky Contact Card */}
                            <div className="lg:sticky lg:top-24 space-y-6">
                                {/* Price Card */}
                                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-5">
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-400 uppercase font-black tracking-widest">Asking Price</p>
                                        <p className="text-3xl font-black text-gray-900">{formatPrice(property.price)}</p>
                                        {property.size && (
                                            <p className="text-xs text-gray-400 font-medium">
                                                ≈ ₹{property.size && property.price
                                                    ? Math.round(property.price / parseFloat(property.size.replace(/[^0-9.]/g, '') || 1)).toLocaleString('en-IN')
                                                    : '—'
                                                } per sq.ft (approx)
                                            </p>
                                        )}
                                    </div>

                                    {/* Primary CTA — WhatsApp */}
                                    <Button
                                        className="w-full bg-green-600 hover:bg-green-700 h-14 text-base font-black rounded-2xl gap-3 shadow-lg shadow-green-500/20"
                                        onClick={handleWhatsAppEnquiry}
                                    >
                                        <MessageCircle className="h-5 w-5" /> WhatsApp Enquiry
                                    </Button>

                                    {/* Secondary CTA — Call */}
                                    {property.owner_contact && (
                                        <Button
                                            variant="outline"
                                            className="w-full border-gray-200 hover:bg-gray-50 h-12 text-sm font-bold rounded-2xl gap-2"
                                            onClick={() => window.open(`tel:${property.owner_contact}`, '_self')}
                                        >
                                            <Phone className="h-4 w-4 text-green-600" /> Call Now — {property.owner_contact}
                                        </Button>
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

                                {/* Share Card */}
                                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-3">
                                    <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest">Share Property</h3>
                                    <Button
                                        variant="outline"
                                        className="w-full border-gray-200 hover:bg-gray-50 h-10 text-xs font-bold rounded-xl gap-2"
                                        onClick={handleShare}
                                    >
                                        <Share2 className="h-4 w-4" />
                                        {copied ? 'Link Copied!' : 'Copy Property Link'}
                                    </Button>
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
