'use client'

import React from 'react'
import {
    Shield,
    CheckCircle2,
    MapPin,
    Phone,
    Calendar,
    Navigation,
    Share2,
    Bookmark,
    AlertCircle,
    FileText,
    BadgeCheck,
    Building2,
    ExternalLink,
    MessageCircle,
    Clock,
    ArrowLeft
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

export default function SingleListingTemplate() {
    const lastUpdated = "25 February 2026";

    const listingData = {
        title: "Kashi Greens Ph-3 (Premium VDA Approved Plots)",
        price: "₹1,800 - ₹2,200 /sq.ft",
        location: "Pindra, Varanasi (Near International Airport)",
        vdaApprovalDate: "January 12, 2026",
        layoutNo: "VDA/L/2026/421",
        ownerMobile: "+91 98XXX XXXXX",
        description: "Welcome to Kashi Greens Phase 3, the most trusted VDA approved layout in Pindra. This project is strategically located just 5 minutes from the Lal Bahadur Shastri International Airport. All plots are demarcated and ready for immediate possession and registry. As per VDA records dated Feb 2026, this project is 100% verified and cleared for residential construction.",
        images: [
            "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg",
            "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg"
        ],
        features: ["VDA Approved Layout", "Instant Registry", "SBI Bank Loan Available", "30ft & 40ft Internal Roads", "Underground Drainage"],
        documents: ["Layout Map", "VDA Approval Letter", "Sale Deed Template", "Possession Letter"]
    };

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "RealEstateListing",
        "name": listingData.title,
        "description": listingData.description,
        "datePosted": "2026-02-12",
        "priceCurrency": "INR",
        "offers": {
            "@type": "Offer",
            "price": "2200",
            "priceSpecification": {
                "@type": "UnitPriceSpecification",
                "priceCurrency": "INR",
                "unitText": "SQFT"
            }
        },
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Pindra",
            "addressRegion": "Varanasi",
            "addressCountry": "IN"
        }
    };

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 border-t-8 border-green-600 italic">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Navigation / Control Bar */}
            <div className="bg-white border-b py-4 sticky top-0 z-50">
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" className="text-slate-500 hover:text-slate-900 font-bold uppercase text-xs">
                            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Pindra
                        </Button>
                        <div className="h-6 w-[1px] bg-slate-200 hidden sm:block"></div>
                        <p className="text-xs font-black text-green-600 hidden sm:block">VDA PROJECT ID: {listingData.layoutNo}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="border-slate-200 rounded-full h-10 w-10 p-0">
                            <Share2 className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="border-slate-200 rounded-full h-10 w-10 p-0">
                            <Bookmark className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>

            <main className="container mx-auto px-4 py-12">
                <div className="grid lg:grid-cols-3 gap-12">

                    {/* Main Content Column */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Title & Badge Section */}
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center gap-3">
                                <Badge className="bg-green-600 text-white border-none px-4 py-2 font-black italic tracking-widest text-[10px] uppercase shadow-md">
                                    <Shield className="h-3 w-3 mr-2" />
                                    VDA Approved & Verified
                                </Badge>
                                <Badge variant="outline" className="border-blue-600 text-blue-700 font-black px-4 py-2 italic text-[10px] uppercase">
                                    100% Direct from vdavns.com
                                </Badge>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight italic decoration-green-500 underline decoration-4 underline-offset-8">
                                {listingData.title}
                            </h1>
                            <div className="flex items-center text-slate-500 font-bold gap-2 italic">
                                <MapPin className="h-5 w-5 text-red-500" />
                                {listingData.location}
                            </div>
                        </div>

                        {/* Gallery (Simplified) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[400px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                            <img src={listingData.images[0]} alt="Primary" className="w-full h-full object-cover" />
                            <img src={listingData.images[1]} alt="Secondary" className="w-full h-full object-cover hidden md:block" />
                        </div>

                        {/* Description Card */}
                        <Card className="border-none shadow-xl bg-white rounded-[2.5rem] overflow-hidden">
                            <CardContent className="p-10 space-y-8">
                                <div className="flex items-center justify-between border-b pb-6 italic">
                                    <h3 className="text-2xl font-black text-slate-900 italic">Project Overview</h3>
                                    <p className="text-green-600 font-black text-xs uppercase tracking-widest">Property ID: PP-001-PIND</p>
                                </div>

                                <div className="grid sm:grid-cols-3 gap-8 py-4 text-center">
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Pricing From</p>
                                        <p className="text-xl font-black text-slate-900 italic">{listingData.price}</p>
                                    </div>
                                    <div className="border-x border-slate-100">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">VDA Date</p>
                                        <p className="text-xl font-black text-green-600 italic">{listingData.vdaApprovalDate}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Total Plots</p>
                                        <p className="text-xl font-black text-slate-900 italic">42 Units</p>
                                    </div>
                                </div>

                                <div className="prose prose-slate max-w-none text-slate-600 text-lg leading-relaxed pt-4">
                                    {listingData.description}
                                </div>

                                <div className="pt-8 grid sm:grid-cols-2 gap-6">
                                    {listingData.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3 font-bold text-slate-800 italic">
                                            <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                                                <CheckCircle2 className="h-4 w-4 text-white" />
                                            </div>
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Verification Stamp Section */}
                        <div className="p-12 bg-green-50 border-4 border-dashed border-green-600 rounded-[3rem] text-center space-y-6 relative overflow-hidden italic">
                            <Shield className="h-20 w-20 text-green-600 mx-auto opacity-20 absolute -top-4 -right-4" />
                            <div className="relative z-10 space-y-4">
                                <BadgeCheck className="h-12 w-12 text-green-600 mx-auto" />
                                <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">Official VDA Verified Project</h3>
                                <p className="text-lg text-green-600 font-bold max-w-xl mx-auto italic">
                                    This project is officially approved by Varanasi Development Authority as per vdavns.com records. Full layout drawings and approval certificates are available on request.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 font-mono font-bold text-xs uppercase tracking-widest text-green-600">
                                    <span>Layout No: {listingData.layoutNo}</span>
                                    <span className="hidden sm:inline">•</span>
                                    <span>Verified On: Feb 2026</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sticky Sidebar */}
                    <div className="space-y-8">
                        <Card className="border-none shadow-2xl bg-slate-900 text-white rounded-[2.5rem] sticky top-24 overflow-hidden italic">
                            <CardContent className="p-8 space-y-8">
                                <div className="space-y-2">
                                    <p className="text-green-400 font-bold text-xs uppercase tracking-widest">Instant Reach</p>
                                    <h3 className="text-3xl font-black tracking-tighter uppercase italic">Contact Builder</h3>
                                </div>

                                <div className="p-6 bg-slate-800 rounded-2xl border border-slate-700 flex flex-col gap-1 items-center">
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest italic">Mobile Number</p>
                                    <p className="text-2xl font-black text-white italic tracking-tighter">{listingData.ownerMobile}</p>
                                </div>

                                <div className="space-y-4">
                                    <Button className="w-full bg-green-600 hover:bg-green-700 h-16 text-lg font-black italic rounded-xl gap-2 shadow-xl shadow-green-900/50">
                                        <MessageCircle className="h-5 w-5" /> WHATSAPP BUILDER
                                    </Button>
                                    <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 h-16 text-lg font-black italic rounded-xl gap-2 shadow-xl">
                                        <Navigation className="h-5 w-5" /> GOOGLE MAPS LINK
                                    </Button>
                                </div>

                                <div className="space-y-4 pt-4 border-t border-slate-800 italic">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Verified Documents</p>
                                    <div className="grid grid-cols-2 gap-3 pb-4">
                                        {listingData.documents.map((doc, i) => (
                                            <div key={i} className="flex flex-col items-center gap-2 p-3 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-green-500 transition-all cursor-pointer group">
                                                <FileText className="h-6 w-6 text-slate-500 group-hover:text-green-400" />
                                                <span className="text-[8px] font-bold text-slate-400 uppercase text-center leading-tight">{doc}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <Badge className="bg-blue-600/20 text-blue-400 border border-blue-600/30 w-full justify-center py-2 h-auto text-[10px] font-bold">
                                        <ExternalLink className="h-3 w-3 mr-2" /> VERIFY ON VDAVNS.COM
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Weekly Fresh Alert */}
                        <div className="p-6 bg-green-600 rounded-[2rem] text-white space-y-3 shadow-xl italic">
                            <Clock className="h-8 w-8 text-green-200" />
                            <p className="text-xl font-black leading-tight italic uppercase tracking-tighter">Weekly 5-10 New Listings Alert!</p>
                            <p className="text-sm text-green-100 font-medium italic opacity-80">We send fresh VDA approved signals to Google weekly. Follow us for the latest Pindra updates.</p>
                        </div>
                    </div>

                </div>

                {/* Disclaimer Footer */}
                <div className="mt-24 pt-12 border-t text-center space-y-8 italic">
                    <div className="max-w-3xl mx-auto p-10 bg-red-50 border-2 border-red-100 rounded-[3rem] space-y-4">
                        <AlertCircle className="h-8 w-8 text-red-600 mx-auto" />
                        <h4 className="text-xl font-black text-red-900 uppercase tracking-tighter italic">PropertyPass Zero Risk Disclaimer</h4>
                        <p className="text-sm text-red-800 leading-relaxed font-medium uppercase text-left">
                            PropertyPass only lists projects officially approved by Varanasi Development Authority. We do not sell plots. Buyers must verify directly on <strong>vdavns.com</strong>. All data displayed here is as per VDA records dated Feb 2026. Any financial transaction is strictly between the buyer and the builder. 474 new approvals have been recorded in the last 4 months as per official records.
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 font-bold text-[10px] uppercase tracking-widest px-10">
                        <span>LAST UPDATED: {lastUpdated}</span>
                        <span>© 2026 PROPERTYPASS.IN — VDA SPECIALIST</span>
                        <div className="flex items-center gap-1 text-green-600">
                            <Shield className="h-3 w-3" />
                            OFFICIAL SEAL LOOK PORTAL
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
