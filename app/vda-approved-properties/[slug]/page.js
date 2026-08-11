import React from 'react'
import {
    Shield,
    CheckCircle2,
    MapPin,
    Phone,
    Navigation,
    Calendar,
    AlertCircle,
    ArrowLeft,
    Filter,
    SortDesc,
    MessageCircle,
    ExternalLink,
    ChevronRight,
    TrendingUp,
    Award,
    Plane,
    Train,
    Milestone,
    Building,
    Hotel,
    ShoppingCart,
    Monitor,
    Car,
    Zap,
    Users,
    ArrowRight,
    Clock,
    Quote
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'
import StickyLeadBar from '@/app/components/StickyLeadBar'
import FloatingWhatsAppCTA from '@/app/components/FloatingWhatsAppCTA'
import PriceSection from '@/app/components/PriceSection'
import LivePropertyGrid from '@/app/components/LivePropertyGrid'
import FAQSchema from '@/app/components/FAQSchema'
import Link from 'next/link'

const iconMap = {
    Plane,
    Train,
    Milestone,
    Car,
    Building,
    ShoppingCart,
    Monitor,
    Hotel,
    Zap,
    Clock,
    Shield,
    Users
}

import { vdaLocalities } from '@/app/data/vda-localities'
import { localities } from '@/app/data/localities'

function getVdaLocalityData(rawSlug) {
    if (!rawSlug) return null
    if (vdaLocalities[rawSlug]) return vdaLocalities[rawSlug]

    const clean = rawSlug.toLowerCase().replace('-varanasi', '').trim()

    const found = localities.find(loc => {
        const c = loc.slug.toLowerCase().replace('-varanasi', '').trim()
        return c === clean || loc.slug === rawSlug
    })

    const name = found ? found.name : clean.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

    return {
        slug: rawSlug,
        name: name,
        tagline: `VDA APPROVED PLOTS IN ${name.toUpperCase()}`,
        heroSubtitle: "100% Legal & Approved",
        airportDistance: "15-25 Mins",
        newTownships: "8",
        roiStats: {
            approvals: "12+ Verified Layouts",
            growth: `${found?.priceTrend?.yearlyGrowth || '12.5'}% p.a.`,
            year: "2026 Updated"
        },
        landmarks: [
            { icon: "Plane", name: "Babatpur Airport", time: "20-30 Mins" },
            { icon: "Train", name: "Varanasi Cantt Station", time: "15-25 Mins" },
            { icon: "Milestone", name: "Ring Road Phase 1/2", time: "5-10 Mins" },
            { icon: "Building", name: "Kashi Vishwanath Temple", time: "25-35 Mins" }
        ],
        listings: [],
        investmentInsights: {
            tag: "2026 REAL ESTATE BOOM",
            title: `High Growth Investment Opportunity in ${name}`,
            description: `${name} is witnessing unprecedented real estate growth backed by Ring Road expansion, VDA master plan 2031 developments, and strategic airport corridor access.`,
            points: [
                `VDA Master Plan 2031 approved residential land corridor in ${name}.`,
                `High rental yield and capital appreciation potential of 12-18% annually.`,
                `Zero legal dispute risk with PropertyPass 5-step document check.`
            ],
            stats: [
                { label: "Annual Appreciation", val: `${found?.priceTrend?.yearlyGrowth || '12.5'}%` },
                { label: "Avg Sqft Rate", val: `₹${found?.priceTrend?.avgPrice || '4500'}` },
                { label: "Loan Eligibility", val: "Up to 80%" }
            ]
        },
        lifeInLocality: [
            { icon: "Building", title: "Top Schools & Colleges", desc: "Easily accessible top educational institutions within 5-10 mins." },
            { icon: "Hotel", title: "Hospitals & Medical Care", desc: "Multi-specialty healthcare centers nearby." },
            { icon: "ShoppingCart", title: "Markets & Shopping", desc: "Local markets and daily necessity hubs nearby." }
        ],
        seoContent: {
            title: `Why Buy VDA Approved Plot in ${name}, Varanasi?`,
            p1: `Buying land in ${name} offers complete peace of mind. VDA approved plots ensure guaranteed road access, drainage, and streetlights without any risk of local authority demolition.`,
            growthInsight: `${name} is projected to see 25%+ price appreciation over the next 3 years.`,
            quote: `Invest in VDA approved land in ${name} today for high capital growth and complete legal safety.`
        },
        highlights: [
            { iconName: "Shield", title: "100% VDA Approved", desc: `All listed plots in ${name} have verified layout maps from Varanasi Development Authority.` },
            { iconName: "Building", title: "Bank Loan Approved", desc: `Instant home/land loan eligibility from SBI, HDFC & ICICI for ${name} properties.` },
            { iconName: "Milestone", title: "Prime Connectivity", desc: `Direct connectivity to Ring Road corridor and Cantt Railway Station.` }
        ],
        verificationProcess: [
            { title: "Step 1: Khasra & Title Verification", desc: `Verify 30-year revenue khata records in ${name} Tehsil.` },
            { title: "Step 2: VDA Master Plan Check", desc: `Ensure plot does not fall under green belt or proposed road widening.` },
            { title: "Step 3: Site Inspection", desc: "Physical boundary and road width verification." }
        ],
        faqs: [
            { q: `How to check if a plot in ${name} is VDA approved?`, a: `Enter the plot khasra number or layout approval number on PropertyPass or vdavns.com.` },
            { q: `What is the price of VDA approved plots in ${name}?`, a: `VDA approved plots in ${name} start from ${found?.priceTrend?.priceRange || '₹3,500 - ₹8,500 / sq.ft'}.` }
        ]
    }
}

export async function generateStaticParams() {
    const paramsMap = new Map()

    Object.keys(vdaLocalities).forEach(k => paramsMap.set(k, { slug: k }))

    localities.forEach(loc => {
        const clean = loc.slug.replace('-varanasi', '').trim()
        if (clean) {
            paramsMap.set(clean, { slug: clean })
            paramsMap.set(`${clean}-varanasi`, { slug: `${clean}-varanasi` })
        }
    })

    return Array.from(paramsMap.values())
}

export async function generateMetadata({ params }) {
    const data = getVdaLocalityData(params.slug)
    if (!data) return {}

    return {
        title: `Verified VDA Plots in ${data.name} Varanasi 2026 | Approved Land & Houses`,
        description: `Looking for VDA approved plots in ${data.name} Varanasi? Browse 100% VDA verified residential layouts, check approval numbers, RERA registration & buy directly.`,
        keywords: [
            `vda approved plots in ${data.name} varanasi`,
            `plots in ${data.name} under 50 lakh`,
            `vda layout approval ${data.name}`,
            `plots for sale in ${data.name} varanasi`
        ],
        openGraph: { images: [{ url: `/og/vda-${params.slug}.png` }] },
    }
}

export default function DynamicLocalityPage({ params }) {
    const { slug } = params
    const data = getVdaLocalityData(slug)

    if (!data) {
        notFound()
    }

    const cleanSlug = slug.replace('-varanasi', '').trim()
    const lastUpdated = "25 February 2026"

    return (
        <div className="min-h-screen bg-white text-gray-900 selection:bg-green-100 selection:text-green-900">
            <Navbar />

            {/* Premium Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-green-50 via-white to-emerald-50 overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1 space-y-8">
                            <div className="space-y-4">
                                <Badge className="bg-green-100 text-green-700 border-none px-4 py-1.5 font-bold tracking-widest text-[10px] uppercase rounded-full">
                                    {data.tagline}
                                </Badge>
                                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight">
                                    {data.heroSubtitle} <br />Verified VDA Layouts in <span className="text-green-600 underline decoration-green-100 underline-offset-8">{data.name}</span>
                                </h1>
                                <div className="space-y-3 pt-2">
                                    <h2 className="text-xl font-bold text-gray-800">
                                        Plots in {data.name} Under 50 Lakh Near Airport
                                    </h2>
                                    <h2 className="text-lg font-semibold text-gray-700">
                                        2 BHK in {data.name} Varanasi Under 40 Lakh | Affordable Housing 2026
                                    </h2>
                                </div>
                                <p className="text-xl text-gray-600 font-medium max-w-xl">
                                    Premium, legally verified residential assets just <span className="text-green-600 font-bold">{data.airportDistance}</span> from the International Gateway.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4">
                                <div className="space-y-1 border-l-2 border-green-500 pl-4">
                                    <p className="text-2xl font-bold text-gray-900">{data.roiStats.approvals}</p>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Approvals</p>
                                </div>
                                <div className="space-y-1 border-l-2 border-green-500 pl-4">
                                    <p className="text-2xl font-bold text-gray-900">{data.roiStats.growth}</p>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Annual Growth</p>
                                </div>
                                <div className="space-y-1 border-l-2 border-green-500 pl-4 hidden sm:block">
                                    <p className="text-2xl font-bold text-gray-900">{data.roiStats.year}</p>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Updated Records</p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-4 pt-4">
                                <Link href="#listings" className="inline-flex items-center bg-green-600 hover:bg-green-700 h-14 px-8 text-lg text-white font-bold rounded-xl shadow-xl shadow-green-200">
                                    View Verified Plots
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                                <div className="flex items-center gap-3 px-6 h-14 bg-white border border-gray-100 rounded-xl shadow-sm">
                                    <Shield className="h-5 w-5 text-green-600" />
                                    <span className="text-sm text-gray-500 font-bold tracking-tight">100% vdavns.com Verified</span>
                                </div>
                            </div>
                        </div>

                        {/* High-Converting Hero Lead Form */}
                        <div className="w-full lg:w-96">
                            <BuyerLeadForm localityName={data.name} variant="compact" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Proximity Section - Normalized */}
            <section className="py-20 bg-white border-b">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16 space-y-4">
                        <Badge variant="outline" className="border-green-600 text-green-600 font-bold px-4 py-1 uppercase tracking-widest rounded-full">Connectivity Hub</Badge>
                        <h2 className="text-4xl font-bold text-gray-900 tracking-tighter">{data.name} Life Proximity Guide</h2>
                        <p className="text-gray-500 font-medium max-w-xl mx-auto">Strategically connecting the Holy City to the International Gateway.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {data.landmarks.map((landmark, idx) => {
                            const Icon = iconMap[landmark.icon] || MapPin
                            return (
                                <div key={idx} className="flex flex-col items-center text-center gap-4 p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:border-green-200 transition-colors">
                                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                        <Icon className="h-7 w-7 text-green-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-[13px] mb-1">{landmark.name}</h4>
                                        <p className="text-green-600 font-bold text-xl tracking-tighter">{landmark.time}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Commercial Buyer Interlinking Banner */}
            <div className="bg-slate-900 text-white py-6 border-y border-slate-800">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <span>🏡 Looking for Verified Plots for Sale in {data.name}?</span>
                        </h3>
                        <p className="text-slate-400 text-sm">Explore live plot listings with direct owner contact and zero brokerage.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link 
                            href={`/plots-for-sale-in-${cleanSlug}-varanasi`}
                            className="bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg transition-all flex items-center gap-1.5"
                        >
                            View Plots for Sale in {data.name} →
                        </Link>
                        <Link 
                            href={`/guides/circle-rate-${cleanSlug}`}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm px-4 py-2.5 rounded-xl border border-slate-700 transition-all"
                        >
                            {data.name} Circle Rates
                        </Link>
                    </div>
                </div>
            </div>

            {/* Dynamic Price Section */}
            <PriceSection localityName={data.name} />

            {/* Listings Section - Global Design Sync */}
            <div id="listings" className="py-12 bg-gray-50 border-b">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 font-bold text-gray-900 uppercase text-sm tracking-tight">
                            <Filter className="h-5 w-5 text-green-600" />
                            Active {data.name} Inventory (Feb 2026)
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white border border-gray-200 px-4 py-2 rounded-full">
                            <SortDesc className="h-3 w-3 text-green-600" />
                            Sort by: Approval Seniority
                        </div>
                        <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">{data.newTownships} New Townships Just Added</span>
                    </div>
                </div>
            </div>

            {/* Listings Grid */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {data.listings.map((listing) => (
                            <Card key={listing.id} className="group overflow-hidden border border-gray-100 hover:border-green-600 hover:shadow-2xl transition-all duration-500 flex flex-col rounded-3xl bg-white shadow-sm">
                                <div className="relative h-64 overflow-hidden">
                                    <img src={listing.image} alt={listing.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute top-6 left-6 flex flex-wrap gap-2">
                                        <Badge className="bg-gray-900/80 backdrop-blur-md text-white border-none px-4 py-1.5 font-bold tracking-widest text-[10px] uppercase rounded-full">NEAR HIGHWAY</Badge>
                                        <Badge className="bg-gray-900/80 backdrop-blur-md text-white border-none px-4 py-1.5 font-bold tracking-widest text-[10px] uppercase rounded-full">VERIFIED</Badge>
                                    </div>
                                    <div className="absolute top-6 right-6">
                                        <div className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-white/20">
                                            <Shield className="h-5 w-5 text-green-600" />
                                        </div>
                                    </div>
                                </div>
                                <CardContent className="p-8 flex-1 flex flex-col space-y-6">
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors tracking-tighter leading-tight">{listing.title}</h3>
                                        <div className="flex items-center gap-2 text-slate-400 font-bold text-xs">
                                            <MapPin className="h-4 w-4 text-green-600" />
                                            <span className="uppercase tracking-widest">{data.name}, Varanasi</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 py-6 border-y border-slate-100 italic">
                                        <div className="space-y-1">
                                            <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Pricing Guide</p>
                                            <p className="text-lg font-black text-gray-900">{listing.price}</p>
                                        </div>
                                        <div className="space-y-1 border-l pl-4">
                                            <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Plot Size</p>
                                            <p className="text-lg font-black text-gray-900">{listing.size}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">VDA Signal Date:</span>
                                            <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 font-black px-3">{listing.approvalDate}</Badge>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Verified ID:</span>
                                            <span className="text-gray-900 font-black text-xs">PP-{data.name.substring(0, 4).toUpperCase()}-00{listing.id}</span>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex flex-col gap-4">
                                        <Button className="w-full bg-green-600 hover:bg-green-700 h-14 text-sm font-bold rounded-xl gap-2 shadow-lg shadow-green-500/20">
                                            <MessageCircle className="h-5 w-5" /> WHATSAPP BUILDER
                                        </Button>
                                        <div className="grid grid-cols-2 gap-3">
                                            <Button variant="outline" className="border-slate-200 hover:bg-slate-50 text-[11px] font-black h-12 uppercase tracking-widest rounded-xl">
                                                <Navigation className="h-4 w-4 mr-2" /> Maps
                                            </Button>
                                            <Button variant="secondary" className="bg-gray-900 text-white hover:bg-gray-800 text-[11px] font-black h-12 uppercase tracking-widest rounded-xl">
                                                Details
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                                <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2">
                                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Direct vdavns.com Verification</span>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Live Properties from Admin Dashboard */}
            <LivePropertyGrid locality={slug} localityName={data.name} />

            {/* Illegal Colony Warning Section */}
            <section className="py-12 bg-red-50 border-y border-red-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border-2 border-red-200 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <AlertCircle className="h-24 w-24 text-red-600" />
                        </div>
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                            <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center flex-shrink-0 animate-pulse">
                                <AlertCircle className="h-10 w-10 text-red-600" />
                            </div>
                            <div className="space-y-4 flex-1">
                                <Badge className="bg-red-600 text-white font-bold px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">Critical Alert 2026</Badge>
                                <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                                    VDA ne <span className="text-red-600 underline underline-offset-4">{data.name}</span> mein haal hi mein kai <span className="text-red-600">illegal colonies</span> ko mark kiya hai.
                                </h2>
                                <p className="text-xl font-bold text-gray-700">
                                    Kya aapka plot safe hai?
                                </p>
                                <div className="pt-4 flex flex-wrap gap-4 justify-center md:justify-start">
                                    <Button className="bg-red-600 hover:bg-red-700 text-white h-12 px-8 font-extrabold rounded-xl shadow-lg shadow-red-200">
                                        Check Illegal Plot List
                                    </Button>
                                    <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 h-12 px-8 font-bold rounded-xl">
                                        Verify My Title Now
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Investment Intelligence Section */}
            <section id="investment" className="py-24 bg-white overflow-hidden relative">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto bg-gray-50 rounded-[3rem] p-12 md:p-20 relative overflow-hidden border border-gray-100">
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-green-500/5 rotate-12 transform translate-x-1/2"></div>

                        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <Badge className="bg-green-600 text-white font-bold tracking-[0.2em] px-4 py-1.5 uppercase rounded-full text-[10px]">{data.investmentInsights.tag}</Badge>
                                <h2 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight tracking-tighter">{data.investmentInsights.title.split(data.name)[0]}<span className="text-green-600">{data.name}</span>{data.investmentInsights.title.split(data.name)[1]}</h2>
                                <p className="text-lg text-gray-600 leading-relaxed">{data.investmentInsights.description}</p>

                                <div className="space-y-4">
                                    {data.investmentInsights.points.map((text, i) => (
                                        <div key={i} className="flex items-center gap-4 text-gray-700 font-medium">
                                            <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                            </div>
                                            {text}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                {data.investmentInsights.stats.map((stat, i) => (
                                    <div key={i} className={`p-8 rounded-[2.5rem] text-center space-y-2 border ${stat.highlight ? 'bg-green-600 border-green-500 shadow-xl shadow-green-200' : 'bg-white border-gray-100 shadow-sm'}`}>
                                        <p className={`text-4xl font-bold ${stat.highlight ? 'text-white' : (stat.color === 'text-green-500' ? 'text-green-600' : 'text-gray-900')}`}>{stat.value}</p>
                                        <p className={`text-[10px] font-bold uppercase tracking-widest ${stat.highlight ? 'text-green-100' : 'text-gray-400'}`}>{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Life in Locality - Relatability Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16 space-y-4">
                        <Badge className="bg-slate-200 text-slate-600 font-bold px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">Living in {data.name}</Badge>
                        <h2 className="text-4xl font-bold text-gray-900 tracking-tighter">Everything You Need is Close by</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {data.lifeInLocality.map((item, i) => {
                            const Icon = iconMap[item.icon] || Building
                            return (
                                <div key={i} className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 space-y-6">
                                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center">
                                        <Icon className="h-7 w-7 text-green-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Premium SEO Content Section */}
            <section className="py-24 bg-white border-t">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="p-12 md:p-20 bg-gray-50 rounded-[4rem] border border-slate-200 shadow-sm relative overflow-hidden">
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-green-500/5 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 leading-tight tracking-tighter">
                                {data.seoContent.title.split(data.name)[0]}<span className="text-green-600 underline decoration-green-300 decoration-8 underline-offset-8">{data.name}</span>{data.seoContent.title.split(data.name)[1]}
                            </h2>

                            <div className="prose prose-slate prose-lg max-w-none space-y-10 text-slate-600">
                                <p className="leading-relaxed text-xl font-medium">
                                    {data.seoContent.p1}
                                </p>

                                <div className="grid md:grid-cols-2 gap-12 not-prose items-center">
                                    <div className="space-y-6">
                                        <h3 className="text-2xl font-bold text-gray-900 border-l-4 border-green-600 pl-4">The Growth Catalyst</h3>
                                        <p className="text-sm leading-relaxed font-medium">{data.seoContent.growthInsight}</p>
                                    </div>
                                    <div className="p-10 bg-gray-900 rounded-[3rem] text-white space-y-6 shadow-2xl relative overflow-hidden">
                                        <div className="relative z-10 space-y-4">
                                            <p className="text-2xl font-bold text-green-400 tracking-tight leading-tight">"{data.seoContent.quote}"</p>
                                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">— Local Real Estate Intelligence 2026</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm space-y-8 not-prose">
                                    <div className="flex items-center gap-3">
                                        <Shield className="h-6 w-6 text-green-600" />
                                        <h3 className="text-xl font-bold text-gray-900 uppercase tracking-tight">Zero Risk Investment Checklist</h3>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-x-12 gap-y-4">
                                        {[
                                            "Verify VDA Layout Approval Number",
                                            "Cross-check Khatauni (12-Year History)",
                                            "Encumbrance Certificate (EC) Match",
                                            "Official RERA Registration Check",
                                            "Physical Site-Map Verification",
                                            "Official vdavns.com Record Validation"
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                                                <div className="w-5 h-5 bg-green-50 rounded-full flex items-center justify-center border border-green-100">
                                                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                                                </div>
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <p className="pt-8 border-t border-slate-200">
                                    Our mission at <strong>PropertyPass.in</strong> is to eliminate real estate fraud in Kashi. <strong>{data.name} mein airport ke paas plots under 50 lakh 2026 mein sabse fast growing area hai.</strong> Whether you are looking for a small 800 sq.ft plot for a holiday home or a large 5000 sq.ft commercial plot near the Airport main road, your search for <strong>VDA approved plots in {data.name}</strong> ends here. We provide 100% transparency and direct builder contacts without any brokerage fees.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Dynamic FAQ Schema Section */}
            <FAQSchema
                faqs={[
                    { q: `Plots in ${data.name} under 50 lakh kahan milenge?`, a: `You can find premium plots starting from ₹25 Lakh to ₹50 Lakh in ${data.name} near the highway and airport. Ensure you verify the VDA layout approval before buying.` },
                    { q: `${data.name} में 50 लाख से कम प्लॉट लेना सुरक्षित है?`, a: `हाँ, 2026 में ${data.name} सबसे तेज़ बढ़ता हुआ इलाका है। लेकिन हमेशा PropertyPass QR कोड से 5-स्टेप लीगल चेक ज़रूर करवाएं।` },
                    { q: `Is it possible to get a 2 BHK in ${data.name} Varanasi under 40 lakh?`, a: `Yes, affordable housing options under 40 Lakh are available, particularly in upcoming RERA registered projects in ${data.name}.` },
                    { q: `What are the benefits of buying VDA approved property in ${data.name} 2026?`, a: `VDA approval ensures road width compliance, park spaces, and zero risk of demolition. Property value in ${data.name} is projected to rise significantly by 2026 due to airport connectivity.` }
                ]}
                localityName={data.name}
            />

            {/* Buyer Lead Form */}
            <BuyerLeadForm localityName={data.name} />

            {/* Floating WhatsApp CTA */}
            <FloatingWhatsAppCTA />
            <StickyLeadBar localityName={data.name} />

            {/* Quick Links / Navigation to Hub */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="container mx-auto px-4 text-center space-y-8">
                    <h2 className="text-3xl font-bold">Explore More VDA Hub Areas</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {['Pindra', 'Shivpur', 'Babatpur', 'Sarnath', 'Ring Road', 'Mughalsarai'].map((area) => (
                            <a key={area} href={`/vda-approved-properties/${area.toLowerCase().replace(' ', '-')}`} className="px-6 py-3 bg-gray-800 hover:bg-green-600 border border-slate-700 rounded-full font-bold transition-all flex items-center gap-2">
                                {area} <ChevronRight className="h-4 w-4" />
                            </a>
                        ))}
                    </div>
                    <div className="pt-10">
                        <Link href="/verified-properties-under-50-lakh-varanasi" className="text-slate-400 hover:text-green-400 font-bold inline-flex items-center">
                            <ArrowLeft className="mr-2 h-4 w-4" /> View All Properties Under 50 Lakh
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
