'use client'

import React from 'react'
import Link from 'next/link'
import {
    Shield,
    MapPin,
    MessageCircle,
    Eye,
    CheckCircle2,
    ArrowUpRight,
    Tag,
    Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { trackAndOpenWhatsApp } from '@/app/components/WhatsAppTracker'

export default function VdaPlotSidebar({ plots = [] }) {
    // Ensure strictly plots only & sorted low to high price
    const vdaPlots = (plots || [])
        .filter(p => p.property_type === 'plot' || (p.title && p.title.toLowerCase().includes('plot')))
        .sort((a, b) => (a.price || 0) - (b.price || 0))

    const formatPrice = (price) => {
        if (!price) return 'Price on Request'
        if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
        if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`
        return `₹${price?.toLocaleString('en-IN')}`
    }

    if (vdaPlots.length === 0) return null

    return (
        <aside className="w-full space-y-6">
            {/* Sidebar Header Card */}
            <div className="bg-gradient-to-br from-green-950 via-emerald-900 to-slate-900 text-white p-6 rounded-3xl shadow-xl border border-green-800/40 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-2xl pointer-events-none"></div>
                <div className="relative z-10 space-y-3">
                    <div className="flex items-center justify-between">
                        <Badge className="bg-green-500/20 text-green-300 border border-green-500/30 px-3 py-1 font-bold text-[10px] uppercase tracking-wider">
                            🛡️ 100% VDA Approved Only
                        </Badge>
                        <span className="text-[10px] font-bold text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                            Low → High Price
                        </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-white tracking-tight leading-snug">
                        VDA Approved Plots for Sale
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed">
                        Verified VDA plots in Varanasi ordered from lowest to highest price. Zero demolition risk & bank loan eligible.
                    </p>
                </div>
            </div>

            {/* List of VDA Approved Plots (Sorted Price Low to High) */}
            <div className="space-y-4">
                {vdaPlots.map((prop, idx) => (
                    <Card
                        key={prop.id || idx}
                        className="overflow-hidden border border-gray-200 hover:border-green-500 hover:shadow-xl transition-all duration-300 rounded-3xl bg-white group"
                    >
                        <CardContent className="p-5 space-y-3">
                            {/* Top Badges */}
                            <div className="flex items-center justify-between gap-2">
                                <Badge className="bg-green-100 text-green-800 border-0 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                                    <Shield className="w-3 h-3 text-green-600" />
                                    VDA APPROVED
                                </Badge>
                                <span className="text-[11px] font-extrabold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                                    #{idx + 1} Lowest Price
                                </span>
                            </div>

                            {/* Property Title & Location */}
                            <div className="space-y-1">
                                <h4 className="font-extrabold text-gray-900 group-hover:text-green-600 transition-colors text-base leading-snug line-clamp-2">
                                    {prop.title}
                                </h4>
                                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                                    <MapPin className="w-3.5 h-3.5 text-green-600 shrink-0" />
                                    <span className="truncate">{prop.location}</span>
                                </div>
                            </div>

                            {/* Price & Size Grid */}
                            <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-100 items-center">
                                <div>
                                    <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Starting Price</span>
                                    <span className="text-base font-black text-green-700">{formatPrice(prop.price)}</span>
                                </div>
                                <div className="border-l border-slate-200 pl-3">
                                    <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Plot Area</span>
                                    <span className="text-xs font-extrabold text-gray-800">{prop.size || 'N/A'}</span>
                                </div>
                            </div>

                            {/* VDA Approval Number */}
                            {prop.vda_approval_number && (
                                <div className="flex items-center justify-between text-xs pt-1">
                                    <span className="text-gray-500 font-medium">VDA Sanction:</span>
                                    <span className="font-extrabold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200 text-[11px]">
                                        {prop.vda_approval_number}
                                    </span>
                                </div>
                            )}

                            {/* CTAs */}
                            <div className="pt-2 flex items-center gap-2">
                                <Link href={`/property/${prop.id}`} className="flex-1">
                                    <Button
                                        size="sm"
                                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold h-9 text-xs rounded-xl gap-1"
                                    >
                                        <Eye className="w-3.5 h-3.5" /> View Details
                                    </Button>
                                </Link>

                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="border-green-300 text-green-700 hover:bg-green-50 font-bold h-9 px-3 text-xs rounded-xl flex items-center gap-1"
                                    onClick={() => {
                                        const msg = `Hi PropertyPass, I am interested in VDA Approved Plot: ${prop.title} (${formatPrice(prop.price)})`
                                        trackAndOpenWhatsApp({
                                            sourcePage: 'Blog VDA Sidebar',
                                            message: msg,
                                            locality: prop.locality || 'Varanasi',
                                            metadata: { propertyId: prop.id, title: prop.title, price: prop.price }
                                        })
                                    }}
                                >
                                    <MessageCircle className="w-3.5 h-3.5 text-green-600" /> WhatsApp
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Bottom CTA Card */}
            <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-3xl text-center space-y-3">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-green-600 text-white font-bold mx-auto">
                    <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                    <h4 className="font-extrabold text-emerald-950 text-sm">Need More VDA Approved Plots?</h4>
                    <p className="text-xs text-emerald-800 font-medium mt-1">
                        Explore all 100% legal VDA plots in Sarnath, Pindra, Shivpur, Babatpur & Ring Road.
                    </p>
                </div>
                <Link
                    href="/vda-approved-plot-in-varanasi"
                    className="inline-flex items-center justify-center gap-1.5 w-full bg-slate-900 hover:bg-black text-white font-bold text-xs py-3 px-4 rounded-xl transition-all shadow-md"
                >
                    View All VDA Plots (सभी प्लॉट्स देखें) →
                </Link>
            </div>
        </aside>
    )
}
