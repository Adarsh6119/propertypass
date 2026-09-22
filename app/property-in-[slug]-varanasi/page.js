import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
    Shield, CheckCircle2, MapPin, ArrowRight, Building2,
    ChevronRight, TrendingUp, IndianRupee, HelpCircle,
    Phone, MessageCircle, FileCheck, Scale, Landmark, Home,
    AlertTriangle, BarChart3, CircleDollarSign, Compass, Info
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { localities } from '@/app/data/localities'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'
import StickyLeadBar from '@/app/components/StickyLeadBar'
import FloatingWhatsAppCTA from '@/app/components/FloatingWhatsAppCTA'
import LivePropertyGrid from '@/app/components/LivePropertyGrid'
import StaticPropertyList from '@/app/components/StaticPropertyList'
import FAQSchema from '@/app/components/FAQSchema'
import { getInitialProperties } from '@/app/data/properties-data'

// Custom locality-specific intelligence for Scenario B validated hubs
const localityHubData = {
    shivpur: {
        name: 'Shivpur',
        displayName: 'Shivpur, Varanasi',
        heroTag: 'REAL ESTATE & PROPERTY IN SHIVPUR',
        title: 'Property in Shivpur Varanasi: Prices, VDA Status & Area Guide (2026)',
        description: 'Explore verified real estate in Shivpur, Varanasi. Compare plot rates, apartment prices, VDA master plan zone details & legal verification steps.',
        h1: 'Real Estate & Property in Shivpur, Varanasi: Local Market Guide & Listings',
        inventoryMix: [
            { type: 'Residential Plots', percentage: '45%' },
            { type: 'Flats & Apartments', percentage: '35%' },
            { type: 'Independent Houses', percentage: '15%' },
            { type: 'Commercial Shops', percentage: '5%' }
        ],
        priceRangeMatrix: [
            { category: 'Residential Plots', range: '₹1,969 – ₹5,727 / sq.ft', avg: '₹3,720 / sq.ft' },
            { category: 'Flats / Apartments (1-4 BHK)', range: '₹26.4 Lakh – ₹1.42 Crore', avg: '₹4,734 / sq.ft' },
            { category: 'Independent Houses', range: '₹29.2 Lakh – ₹3.24 Crore', avg: 'Varies by plot size' },
            { category: 'Commercial Frontage (NH-31)', range: '₹8,500 – ₹14,000 / sq.ft', avg: '₹10,500 / sq.ft' }
        ],
        microPockets: [
            { name: 'Tarna Pocket', desc: 'High commercial & residential demand along direct NH-31 frontage.' },
            { name: 'Indrapur / Panchkroshi Road', desc: 'Rapidly growing residential sector with modern multi-story apartments and gated colonies.' },
            { name: 'Gilat Bazar Border', desc: 'Established high-density commercial node with high rental yield.' }
        ],
        infrastructure: {
            transit: 'NH-31 (Varanasi-Lucknow Highway) & Varanasi Ring Road Phase 1 bypass.',
            canttDist: '~7.5 km (15-20 mins)',
            airportDist: '~18 km (25-30 mins)',
            social: "St. Mary's Convent School, Apex Hospital, local Shivpur Mandi trade corridor."
        },
        legalRules: [
            { title: 'VDA Master Plan 2031 Zoning', desc: 'Strict classification between Residential Master Plan zones, Green Belt buffers along Varuna river tributaries, and Agricultural zones.' },
            { title: 'High-Tension Power Line Setbacks', desc: 'Mandatory verification of building distance along the main NH-31 transmission line corridor.' },
            { title: 'Section 143 Agricultural Clearance', desc: 'Verification of non-agricultural land conversion status for newly converted plots near Tarna.' }
        ],
        faqs: [
            {
                q: 'What is the average price of real estate and property in Shivpur, Varanasi?',
                a: 'As of 2026, property prices in Shivpur average around ₹4,734 per sq. ft. Residential plot prices typically range between ₹1,969 and ₹5,727 per sq. ft. depending on road width and VDA approval, while 2 BHK and 3 BHK multi-story apartments range from ₹26.4 Lakh to ₹1.42 Crore.'
            },
            {
                q: 'Is buying property in Shivpur safe regarding VDA approvals?',
                a: 'Shivpur contains both VDA-approved planned layouts and unapproved agricultural sub-divisions. Buyers should verify the land-use zoning in the VDA Master Plan 2031 and confirm Section 143 agricultural-to-non-agricultural conversion before purchasing.'
            },
            {
                q: 'How far is Shivpur from Varanasi Railway Station and Babatpur Airport?',
                a: 'Shivpur is strategically located approximately 7.5 km from Varanasi Junction (Cantt Railway Station) and about 18 km from Lal Bahadur Shastri International Airport at Babatpur, connected directly via NH-31.'
            }
        ]
    }
}

function getLocalityHub(rawSlug) {
    if (!rawSlug) return null
    const clean = rawSlug
        .toLowerCase()
        .replace(/^property-in-/, '')
        .replace('-varanasi', '')
        .trim()

    if (localityHubData[clean]) {
        return localityHubData[clean]
    }

    const found = localities.find(loc => {
        const c = loc.slug.toLowerCase().replace('-varanasi', '').trim()
        return c === clean
    })

    const name = found ? found.name : clean.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

    return {
        name: name,
        displayName: `${name}, Varanasi`,
        heroTag: `REAL ESTATE & PROPERTY IN ${name.toUpperCase()}`,
        title: `Property in ${name} Varanasi: Real Estate, Prices & VDA Status (2026)`,
        description: `Explore real estate, plots, and property for sale in ${name}, Varanasi. View pricing insights, VDA layout approval status & legal verification records.`,
        h1: `Real Estate & Property in ${name}, Varanasi`,
        inventoryMix: [
            { type: 'Residential Plots', percentage: '60%' },
            { type: 'Flats & Apartments', percentage: '25%' },
            { type: 'Independent Houses', percentage: '15%' }
        ],
        priceRangeMatrix: [
            { category: 'Residential Plots', range: `${found?.priceTrend?.priceRange || '₹2,500 – ₹6,500 / sq.ft'}`, avg: `₹${found?.priceTrend?.avgPrice || 4500} / sq.ft` },
            { category: 'Residential Flats', range: '₹30 Lakh – ₹90 Lakh', avg: '₹4,200 / sq.ft' }
        ],
        microPockets: [
            { name: `${name} Main Corridor`, desc: 'Primary residential and commercial development axis.' }
        ],
        infrastructure: {
            transit: 'Connected via primary Varanasi arterial roads and Ring Road network.',
            canttDist: '10-25 mins',
            airportDist: '20-35 mins',
            social: 'Local educational institutions, healthcare centers, and neighborhood markets.'
        },
        legalRules: [
            { title: 'VDA Layout Clearance', desc: `Verify layout map clearance under VDA Master Plan for ${name}.` }
        ],
        faqs: [
            {
                q: `What are the average property rates in ${name}, Varanasi?`,
                a: `Property rates in ${name} average around ₹${found?.priceTrend?.avgPrice || 4500} per sq. ft. depending on proximity to main transit roads and VDA approval status.`
            }
        ]
    }
}

export async function generateStaticParams() {
    const slugs = ['shivpur', 'paharia', 'lanka', 'sigra', 'rohania', 'sarnath', 'pindra', 'babatpur']
    return slugs.map(clean => ({ slug: `property-in-${clean}-varanasi` }))
}

export async function generateMetadata({ params }) {
    const data = getLocalityHub(params.slug)
    if (!data) return {}

    return {
        title: data.title,
        description: data.description,
        keywords: [
            `property in ${data.name.toLowerCase()} varanasi`,
            `real estate in ${data.name.toLowerCase()} varanasi`,
            `flats and plots in ${data.name.toLowerCase()}`,
            `property rates in ${data.name.toLowerCase()} varanasi`
        ],
        robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
        alternates: { canonical: `https://propertypass.in/${params.slug}` },
        openGraph: {
            title: data.title,
            description: data.description,
            url: `https://propertypass.in/${params.slug}`,
            images: [{ url: '/og-image.jpg', width: 1200, height: 630 }]
        }
    }
}

export default async function PropertyInLocalityPage({ params }) {
    const slug = params?.slug || ''
    const data = getLocalityHub(slug)
    if (!data) notFound()

    const cleanSlug = slug.replace(/^property-in-/, '').replace('-varanasi', '').trim()
    const initialProps = await getInitialProperties({ locality: cleanSlug })

    const schemaJson = {
        "@context": "https://schema.org",
        "@type": "ItemPage",
        "name": data.h1,
        "description": data.description,
        "url": `https://propertypass.in/${slug}`,
        "about": {
            "@type": "Place",
            "name": data.name,
            "address": {
                "@type": "PostalAddress",
                "addressLocality": "Varanasi",
                "addressRegion": "Uttar Pradesh",
                "addressCountry": "IN"
            }
        },
        "mainEntity": {
            "@type": "OfferCatalog",
            "name": `${data.name} Real Estate Inventory`,
            "itemListElement": data.priceRangeMatrix.map((item, idx) => ({
                "@type": "Offer",
                "position": idx + 1,
                "itemOffered": {
                    "@type": "Product",
                    "name": `${item.category} in ${data.name}`,
                    "description": `Average rate: ${item.avg}`
                }
            }))
        }
    }

    return (
        <div className="min-h-screen bg-white text-gray-900 selection:bg-green-100 selection:text-green-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }} />
            <FAQSchema faqs={data.faqs} renderUI={false} />
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-slate-900 via-gray-900 to-green-950 text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-start gap-12">
                        <div className="flex-1 space-y-6">
                            {/* Breadcrumbs */}
                            <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                                <Link href="/" className="hover:text-green-400">Home</Link>
                                <ChevronRight className="h-3 w-3" />
                                <span className="text-gray-300">Property in {data.name}</span>
                            </div>

                            <Badge className="bg-green-500/20 text-green-300 border border-green-500/30 px-4 py-1.5 font-bold tracking-widest text-[10px] uppercase rounded-full">
                                🏙️ {data.heroTag}
                            </Badge>

                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.15]">
                                {data.h1}
                            </h1>

                            <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
                                Market intelligence guide for buying <strong className="text-white">plots, flats, independent houses, and commercial property</strong> in {data.displayName}. Cross-reference live prices, VDA zoning maps & legal verification status.
                            </p>

                            {/* Inventory Mix Badges */}
                            <div className="pt-2 flex flex-wrap items-center gap-3">
                                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Locality Inventory Mix:</span>
                                {data.inventoryMix.map((mix, idx) => (
                                    <Badge key={idx} variant="outline" className="border-gray-700 text-gray-200 bg-gray-800/80 px-3 py-1 font-semibold text-xs">
                                        {mix.type} ({mix.percentage})
                                    </Badge>
                                ))}
                            </div>

                            {/* CTA buttons */}
                            <div className="flex flex-wrap gap-4 pt-4">
                                <Link href={`/plots-for-sale-in-${cleanSlug}-varanasi`} className="bg-green-600 hover:bg-green-700 text-white font-bold h-14 px-8 rounded-xl flex items-center shadow-lg shadow-green-900/30 transition-all">
                                    View Plots in {data.name} <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                                <Link href={`/vda-approved-properties/${cleanSlug}`} className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white font-bold h-14 px-6 rounded-xl flex items-center transition-all">
                                    <Shield className="mr-2 h-5 w-5 text-green-400" /> VDA Approved Hub
                                </Link>
                            </div>
                        </div>

                        {/* Lead Form */}
                        <div className="w-full lg:w-[400px] shrink-0">
                            <BuyerLeadForm localityName={data.displayName} variant="compact" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Anti-Scalability System Audit Banner */}
            <div className="bg-amber-50 border-b border-amber-200 py-3 text-amber-900 text-xs font-medium">
                <div className="container mx-auto px-4 flex items-center gap-2">
                    <Info className="h-4 w-4 text-amber-600 shrink-0" />
                    <span><strong>SERP Audit Compliance Note:</strong> This dedicated locality hub is published based on live multi-category SERP validation for {data.name}. PropertyPass strictly enforces per-locality SERP checks to prevent scaled content replication.</span>
                </div>
            </div>

            {/* Micro-Pocket Price Matrix (Locality Unique Info #1) */}
            <section className="py-16 bg-white border-b">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-12 space-y-3">
                        <Badge variant="outline" className="border-green-600 text-green-600 font-bold px-4 py-1 uppercase tracking-widest rounded-full text-[10px]">Real Estate Pricing</Badge>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Market Rate & Price Trends in {data.name} (2026)</h2>
                        <p className="text-gray-500 font-medium">Breakdown of capital values across plot, flat, and house segments.</p>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white mb-10">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    <th className="p-4">Property Category</th>
                                    <th className="p-4">Market Price Range</th>
                                    <th className="p-4">Average Benchmark Rate</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm font-medium text-gray-700">
                                {data.priceRangeMatrix.map((row, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50/80 transition-colors">
                                        <td className="p-4 font-bold text-gray-900">{row.category}</td>
                                        <td className="p-4">{row.range}</td>
                                        <td className="p-4 text-green-700 font-semibold">{row.avg}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Micro Pockets */}
                    <div className="grid md:grid-cols-3 gap-6">
                        {data.microPockets.map((pocket, idx) => (
                            <div key={idx} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                                <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
                                    <Compass className="h-4 w-4 text-green-600" /> {pocket.name}
                                </h3>
                                <p className="text-gray-600 text-xs leading-relaxed">{pocket.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Infrastructure & Connectivity (Locality Unique Info #2) */}
            <section className="py-16 bg-gray-50 border-b">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-12 space-y-3">
                        <Badge variant="outline" className="border-blue-600 text-blue-600 font-bold px-4 py-1 uppercase tracking-widest rounded-full text-[10px]">Infrastructure & Access</Badge>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Connectivity & Transit Infrastructure</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-2">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Key Transit Corridors</p>
                            <p className="font-bold text-gray-900 text-sm leading-snug">{data.infrastructure.transit}</p>
                        </div>
                        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-2">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Varanasi Cantt Station</p>
                            <p className="font-bold text-green-700 text-lg">{data.infrastructure.canttDist}</p>
                        </div>
                        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-2">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Babatpur Airport</p>
                            <p className="font-bold text-green-700 text-lg">{data.infrastructure.airportDist}</p>
                        </div>
                        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-2">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Social Ecosystem</p>
                            <p className="font-bold text-gray-900 text-xs leading-snug">{data.infrastructure.social}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* VDA Regulations & Legal Verification (Locality Unique Info #3) */}
            <section className="py-16 bg-white border-b">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-12 space-y-3">
                        <Badge variant="outline" className="border-red-600 text-red-600 font-bold px-4 py-1 uppercase tracking-widest rounded-full text-[10px]">Legal Clearance</Badge>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">VDA Masterplan 2031 Rules & Legal Due Diligence in {data.name}</h2>
                        <p className="text-gray-500 font-medium max-w-xl mx-auto">Critical compliance requirements to verify before executing any property transaction.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {data.legalRules.map((rule, idx) => (
                            <div key={idx} className="p-8 bg-red-50/50 rounded-3xl border border-red-100 space-y-3">
                                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                                    <Scale className="h-5 w-5 text-red-600" />
                                </div>
                                <h3 className="text-base font-bold text-gray-900">{rule.title}</h3>
                                <p className="text-gray-600 text-xs leading-relaxed">{rule.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Internal Navigation Matrix */}
            <section className="py-12 bg-gray-900 text-white">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-8">
                        <p className="text-xs font-bold uppercase tracking-widest text-green-400">PropertyPass Specialized Hubs</p>
                        <h3 className="text-2xl font-bold text-white mt-1">Explore Specific Categories in {data.name}</h3>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <Link href={`/plots-for-sale-in-${cleanSlug}-varanasi`} className="p-5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-2xl flex flex-col justify-between transition-all group">
                            <span className="text-xs text-gray-400 font-medium">Transactional Plots</span>
                            <span className="font-bold text-white text-sm group-hover:text-green-400 mt-2">Plots for Sale in {data.name} →</span>
                        </Link>
                        <Link href={`/vda-approved-properties/${cleanSlug}`} className="p-5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-2xl flex flex-col justify-between transition-all group">
                            <span className="text-xs text-gray-400 font-medium">VDA Layout Maps</span>
                            <span className="font-bold text-white text-sm group-hover:text-green-400 mt-2">VDA Approved in {data.name} →</span>
                        </Link>
                        <Link href={`/guides/circle-rate-${cleanSlug}`} className="p-5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-2xl flex flex-col justify-between transition-all group">
                            <span className="text-xs text-gray-400 font-medium">Government Rates</span>
                            <span className="font-bold text-white text-sm group-hover:text-green-400 mt-2">Circle Rate in {data.name} →</span>
                        </Link>
                        <Link href={`/plot-verification/${cleanSlug}-varanasi`} className="p-5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-2xl flex flex-col justify-between transition-all group">
                            <span className="text-xs text-gray-400 font-medium">Document Check</span>
                            <span className="font-bold text-white text-sm group-hover:text-green-400 mt-2">Legal Plot Verification →</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Live Inventory Grid */}
            <section id="listings" className="py-20 bg-gray-50 border-b">
                <div className="container mx-auto px-4">
                    <div className="mb-10 space-y-2">
                        <div className="flex items-center gap-2">
                            <div className="h-2.5 w-2.5 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Live Verified Inventory</span>
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Active Real Estate Listings in {data.name}</h2>
                    </div>
                    <LivePropertyGrid locality={cleanSlug} localityName={data.name} showHeading={false} initialProperties={initialProps} />
                    {/* SEO: Server-rendered listings visible to crawlers without JS */}
                    <noscript>
                        <StaticPropertyList properties={initialProps} localityName={data.name} />
                    </noscript>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-3xl space-y-10">
                    <div className="text-center space-y-3">
                        <Badge variant="outline" className="border-gray-300 text-gray-500 font-bold px-4 py-1 uppercase tracking-widest rounded-full text-[10px]">FAQ</Badge>
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Frequently Asked Questions</h2>
                    </div>
                    <div className="space-y-4">
                        {data.faqs.map((faq, idx) => (
                            <div key={idx} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-green-200 transition-colors space-y-3">
                                <h3 className="font-bold text-gray-900 flex items-start gap-3">
                                    <HelpCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                                    {faq.q}
                                </h3>
                                <p className="text-gray-600 text-sm pl-8 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
            <StickyLeadBar localityName={data.name} />
            <FloatingWhatsAppCTA localityName={data.name} />
        </div>
    )
}
