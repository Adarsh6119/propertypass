'use client'

import React from 'react'
import {
    Shield,
    CheckCircle2,
    MapPin,
    ArrowRight,
    TrendingUp,
    Clock
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

/**
 * VDAFeaturedSection
 * A professional component to be pasted on the homepage showing fresh VDA approvals.
 */
export default function VDAFeaturedSection() {
    const featured = [
        {
            title: "Kashi Greens Phase 3",
            location: "Pindra, Varanasi",
            type: "Residential Plots",
            status: "Verified Jan 2026",
            image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg"
        },
        {
            title: "Varuna View Residency",
            location: "Shivpur, Varanasi",
            type: "VDA Approved Flats",
            status: "New Approval",
            image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg"
        },
        {
            title: "Airport City Extension",
            location: "Babatpur, Varanasi",
            type: "VDA Township",
            status: "Verified Feb 2026",
            image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg"
        },
        {
            title: "Smart City Enclave",
            location: "Ring Road, Varanasi",
            type: "Premium Layout",
            status: "Direct VDA Approved",
            image: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg"
        }
    ];

    return (
        <section id="vda-featured" className="py-20 bg-gradient-to-br from-white via-green-50/30 to-white overflow-hidden italic">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="space-y-4">
                        <Badge className="bg-green-600 text-white hover:bg-green-700 border-none px-4 py-1.5 font-bold uppercase tracking-widest flex w-fit items-center gap-2">
                            <Shield className="h-4 w-4" />
                            100% VDA Approved Only
                        </Badge>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">
                            Freshly <span className="text-green-600">VDA Approved</span> Properties
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl">
                            Zero-risk investment opportunities in Varanasi. Verified directly from <span className="text-blue-700 font-bold">vdavns.com</span> records daily.
                        </p>
                    </div>
                    <Button variant="outline" className="h-14 px-8 border-2 border-slate-200 hover:border-green-600 hover:bg-green-50 text-green-600 font-black uppercase tracking-tighter rounded-2xl group transition-all" onClick={() => window.location.href = '/vda-approved-hub'}>
                        View Hub Page
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featured.map((item, i) => (
                        <Card key={i} className="group relative overflow-hidden bg-white border-none shadow-lg hover:shadow-2xl transition-all duration-500 rounded-[2.5rem] flex flex-col">
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                {/* Badge Overlay */}
                                <div className="absolute top-4 left-4 flex flex-col gap-2">
                                    <div className="bg-green-600 text-white text-[10px] font-black px-2 py-1 rounded shadow-lg uppercase tracking-tighter animate-pulse">
                                        VDA Fresh Approved
                                    </div>
                                </div>

                                <div className="absolute top-4 right-4 group-hover:rotate-12 transition-transform">
                                    <div className="bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-xl border border-white/50">
                                        <Shield className="h-5 w-5 text-green-600" />
                                    </div>
                                </div>
                            </div>

                            <CardContent className="p-6 flex-1 flex flex-col space-y-3">
                                <div className="flex items-center gap-1.5 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                                    <TrendingUp className="h-3 w-3 text-green-500" />
                                    {item.type}
                                </div>

                                <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-[#15803d] transition-colors leading-tight">
                                    {item.title}
                                </h3>

                                <div className="flex items-center text-slate-500 text-sm gap-1 font-medium">
                                    <MapPin className="h-3.5 w-3.5 text-red-500" />
                                    {item.location}
                                </div>

                                <div className="pt-4 border-t border-slate-50 mt-auto flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold italic">
                                        <Clock className="h-3 w-3" />
                                        {item.status}
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                                        <ChevronRight className="h-4 w-4" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Dynamic Counter Snippet */}
                <div className="mt-16 p-8 bg-slate-900 rounded-[3rem] text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20">
                        <div>
                            <p className="text-5xl font-black text-white">474</p>
                            <p className="text-green-400 font-bold uppercase text-xs tracking-widest mt-2">New VDA Approvals</p>
                        </div>
                        <div className="h-10 w-[1px] bg-slate-700 hidden md:block"></div>
                        <div>
                            <p className="text-5xl font-black text-white">100%</p>
                            <p className="text-green-400 font-bold uppercase text-xs tracking-widest mt-2">Zero Fraud Risk</p>
                        </div>
                        <div className="h-10 w-[1px] bg-slate-700 hidden md:block"></div>
                        <div className="text-left">
                            <p className="text-lg font-bold text-white leading-tight italic">Varanasi ka No.1 VDA Approved Portal</p>
                            <p className="text-slate-400 text-sm italic">Updated: 25 February 2026</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
