import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
    Shield, CheckCircle2, MapPin, ArrowRight, Building2, ExternalLink,
    ChevronRight, TrendingUp, IndianRupee, Zap, HelpCircle, ArrowUpRight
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
import FAQSchema from '@/app/components/FAQSchema'

// Budget Configurations
const budgetConfig = {
    '10-lakh': {
        slug: 'plots-under-10-lakh-varanasi',
        maxPrice: 1000000,
        titleAmount: '10 Lakhs',
        displayBudget: '₹10 Lakhs',
        popularAreas: ['Pindra', 'Babatpur', 'Raja Talab', 'Mohansarai'],
        description: 'Find affordable residential plots in Varanasi under ₹10 Lakhs with verified land records and title clearance.'
    },
    '20-lakh': {
        slug: 'plots-under-20-lakh-varanasi',
        maxPrice: 2000000,
        titleAmount: '20 Lakhs',
        displayBudget: '₹20 Lakhs',
        popularAreas: ['Pindra', 'Shivpur', 'Babatpur', 'Sarnath', 'Ring Road'],
        description: 'Explore budget-friendly plots for sale in Varanasi under ₹20 Lakhs. Ideal for residential construction and investment.'
    },
    '30-lakh': {
        slug: 'plots-under-30-lakh-varanasi',
        maxPrice: 3000000,
        titleAmount: '30 Lakhs',
        displayBudget: '₹30 Lakhs',
        popularAreas: ['Shivpur', 'Paharia', 'Sarnath', 'Rohania', 'DLW Area'],
        description: 'Browse VDA approved and legal checked plots in Varanasi under ₹30 Lakhs. High growth investment locations.'
    },
    '50-lakh': {
        slug: 'plots-under-50-lakh-varanasi',
        maxPrice: 5000000,
        titleAmount: '50 Lakhs',
        displayBudget: '₹50 Lakhs',
        popularAreas: ['Sigra Link Road', 'Lanka Extension', 'Mahmoorganj', 'Sunderpur', 'Tagore Town'],
        description: 'Discover prime residential plots in Varanasi under ₹50 Lakhs. VDA layout cleared with bank loan approval.'
    },
    '1-crore': {
        slug: 'plots-under-1-crore-varanasi',
        maxPrice: 10000000,
        titleAmount: '1 Crore',
        displayBudget: '₹1 Crore',
        popularAreas: ['Sigra', 'Lanka', 'Mahmoorganj', 'Cantonment', 'Rath Yatra'],
        description: 'Premium luxury plots and land for sale in prime Varanasi localities under ₹1 Crore with clear titles.'
    }
}

// Helper to look up locality data safely
function getLocalityData(rawSlug) {
    if (!rawSlug) return null
    const clean = rawSlug
        .toLowerCase()
        .replace(/^plots-for-sale-in-/, '')
        .replace('-varanasi', '')
        .trim()
    
    // Find matching locality in localities.js
    const found = localities.find(loc => {
        const locSlugClean = loc.slug.toLowerCase().replace('-varanasi', '').trim()
        return locSlugClean === clean || loc.slug === rawSlug
    })

    if (found) return found

    // Format fallback data if not explicitly listed
    const formattedName = clean
        .split('-')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')

    return {
        slug: `${clean}-varanasi`,
        name: formattedName || 'Varanasi',
        displayName: `${formattedName}, Varanasi`,
        priceTrend: {
            avgPrice: 4500,
            priceRange: "₹3,500 - ₹6,500 / sq.ft",
            trend: "up",
            yearlyGrowth: "12.5"
        },
        nearby: ['sigra-varanasi', 'lanka-varanasi', 'pindra-varanasi', 'shivpur-varanasi']
    }
}

export async function generateStaticParams() {
    const paramsMap = new Map()

    // 1. Commercial Plots for Sale (240+ localities) - Plural & Singular
    localities.forEach(loc => {
        const cleanSlug = loc.slug.replace('-varanasi', '').trim()
        if (cleanSlug) {
            paramsMap.set(`plots-for-sale-in-${cleanSlug}-varanasi`, { slug: `plots-for-sale-in-${cleanSlug}-varanasi` })
            paramsMap.set(`plots-for-sale-in-${cleanSlug}`, { slug: `plots-for-sale-in-${cleanSlug}` })
            paramsMap.set(`plot-for-sale-in-${cleanSlug}-varanasi`, { slug: `plot-for-sale-in-${cleanSlug}-varanasi` })
            paramsMap.set(`plot-for-sale-in-${cleanSlug}`, { slug: `plot-for-sale-in-${cleanSlug}` })
        }
    })

    // 2. Budget Filter Landing Pages - Plural, Singular & Lakhs variations
    Object.keys(budgetConfig).forEach(bKey => {
        paramsMap.set(`plots-under-${bKey}-varanasi`, { slug: `plots-under-${bKey}-varanasi` })
        paramsMap.set(`plots-under-${bKey}`, { slug: `plots-under-${bKey}` })
        paramsMap.set(`plot-under-${bKey}-varanasi`, { slug: `plot-under-${bKey}-varanasi` })
        paramsMap.set(`plot-under-${bKey}`, { slug: `plot-under-${bKey}` })

        // Add 's' suffix variation (e.g. 10-lakhs)
        if (bKey.endsWith('-lakh')) {
            const lakhsKey = `${bKey}s`
            paramsMap.set(`plots-under-${lakhsKey}-varanasi`, { slug: `plots-under-${lakhsKey}-varanasi` })
            paramsMap.set(`plots-under-${lakhsKey}`, { slug: `plots-under-${lakhsKey}` })
            paramsMap.set(`plot-under-${lakhsKey}-varanasi`, { slug: `plot-under-${lakhsKey}-varanasi` })
            paramsMap.set(`plot-under-${lakhsKey}`, { slug: `plot-under-${lakhsKey}` })
        }
    })

    return Array.from(paramsMap.values())
}

function parseBudgetSlug(slug) {
    if (!slug) return null
    let clean = slug.toLowerCase()
    if (!clean.startsWith('plots-under-') && !clean.startsWith('plot-under-')) return null

    clean = clean
        .replace(/^plots-under-/, '')
        .replace(/^plot-under-/, '')
        .replace('-varanasi', '')
        .trim()

    // Handle trailing 's' in 'lakhs'
    if (clean.endsWith('-lakhs')) {
        clean = clean.slice(0, -1) // converts '10-lakhs' to '10-lakh'
    }

    return budgetConfig[clean] || null
}

export async function generateMetadata({ params }) {
    const slug = params?.slug || ''

    if (slug.startsWith('plots-under-') || slug.startsWith('plot-under-')) {
        const data = parseBudgetSlug(slug)
        if (!data) return {}

        return {
            title: `Plots for Sale in Varanasi Under ${data.titleAmount} (2026) | Verified Land`,
            description: `${data.description} Direct owner listings, zero fraud risk & bank loan assistance.`,
            keywords: [
                `plots under ${data.titleAmount.toLowerCase()} in varanasi`,
                `cheap plots in varanasi under ${data.titleAmount.toLowerCase()}`,
                `budget plots in varanasi`,
                `plots for sale in varanasi under ${data.titleAmount.toLowerCase()}`
            ],
            alternates: {
                canonical: `https://propertypass.in/${slug}`
            }
        }
    }

    if (slug.startsWith('plots-for-sale-in-') || slug.startsWith('plot-for-sale-in-')) {
        const data = getLocalityData(slug)
        if (!data) return {}

        const localityName = data.name || 'Varanasi'

        return {
            title: `Plots for Sale in ${localityName} Varanasi 2026 | 100% VDA Approved Land`,
            description: `Verified plots and land for sale in ${localityName}, Varanasi starting from ₹15 Lakhs. Check VDA approval status, circle rates & buy directly from verified owners. Zero fraud guarantee.`,
            keywords: [
                `plots for sale in ${localityName} varanasi`,
                `buy plot in ${localityName} varanasi`,
                `land for sale in ${localityName}`,
                `vda approved plots in ${localityName}`,
                `cheap plots in ${localityName} varanasi`,
                `property in ${localityName} varanasi`
            ],
            alternates: {
                canonical: `https://propertypass.in/${slug}`
            },
            openGraph: {
                title: `Plots for Sale in ${localityName} Varanasi | Verified Land Listings`,
                description: `Browse 100% document-checked residential plots for sale in ${localityName}, Varanasi. Direct owner contacts, VDA clearance & zero brokerage options.`,
                url: `https://propertypass.in/${slug}`,
                images: [{ url: '/og-image.jpg', width: 1200, height: 630 }]
            }
        }
    }

    return {}
}

export default function RootDynamicPage({ params }) {
    const slug = params?.slug || ''

    // --- CASE 1: BUDGET LANDING PAGES (/plots-under-[budget]-varanasi or /plot-under-[budget]-varanasi) ---
    if (slug.startsWith('plots-under-') || slug.startsWith('plot-under-')) {
        const data = parseBudgetSlug(slug)
        if (!data) notFound()

        const faqs = [
            {
                q: `Are plots under ${data.displayBudget} in Varanasi legally safe to buy?`,
                a: `Yes! On PropertyPass, all listed plots under ${data.displayBudget} go through Khata, Sale Deed, and VDA approval checks before listing.`
            },
            {
                q: `Which are the best localities to buy plots under ${data.displayBudget} in Varanasi?`,
                a: `Top recommended localities under ${data.displayBudget} include ${data.popularAreas.join(', ')} due to rapid Ring Road expansion and VDA development.`
            },
            {
                q: `Can I get a bank loan for plots priced under ${data.displayBudget}?`,
                a: `Yes, bank land/construction loans from SBI, HDFC, and ICICI are available up to 80% of property value for verified plots.`
            }
        ]

        return (
            <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-green-500 selection:text-white">
                <FAQSchema faqs={faqs} />
                <Navbar />

                {/* Breadcrumb Header */}
                <div className="pt-24 pb-4 bg-slate-900/80 border-b border-slate-800">
                    <div className="container mx-auto px-4 flex items-center gap-2 text-xs text-slate-400">
                        <Link href="/" className="hover:text-green-400">Home</Link>
                        <ChevronRight className="h-3 w-3" />
                        <Link href="/vda-approved-hub" className="hover:text-green-400">Plots</Link>
                        <ChevronRight className="h-3 w-3" />
                        <span className="text-white font-medium">Plots Under {data.titleAmount}</span>
                    </div>
                </div>

                {/* Hero Section */}
                <section className="relative py-12 md:py-16 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-7 space-y-6">
                                <Badge className="bg-amber-500/20 text-amber-400 border border-amber-500/30 uppercase tracking-wider text-xs px-3 py-1">
                                    💰 Budget Verified Land Search
                                </Badge>

                                <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
                                    Verified Plots for Sale in Varanasi <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-green-400">Under {data.displayBudget}</span>
                                </h1>

                                <p className="text-slate-300 text-base md:text-lg">
                                    {data.description} Compare direct owner listings across prime localities with 100% legal title verification.
                                </p>

                                {/* Popular Area Links */}
                                <div className="space-y-2 pt-2">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Top Localities for Plots Under {data.displayBudget}:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {data.popularAreas.map((area) => {
                                            const areaSlug = area.toLowerCase().replace(/\s+/g, '-')
                                            return (
                                                <Link
                                                    key={area}
                                                    href={`/plots-for-sale-in-${areaSlug}-varanasi`}
                                                    className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 hover:text-white hover:border-amber-500/50 transition-all"
                                                >
                                                    📍 Plots in {area}
                                                </Link>
                                            )
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="p-1 rounded-2xl bg-gradient-to-b from-amber-500/30 to-green-500/10 border border-amber-500/30 shadow-2xl">
                                    <BuyerLeadForm localityName={`Plots Under ${data.titleAmount}`} variant="compact" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Inventory Grid */}
                <section className="py-12 bg-slate-950">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
                            <div>
                                <h2 className="text-2xl font-bold text-white">Live Plots Under {data.displayBudget} in Varanasi</h2>
                                <p className="text-sm text-slate-400">All properties verified by PropertyPass team</p>
                            </div>
                        </div>

                        <LivePropertyGrid maxPrice={data.maxPrice} localityName={`Plots Under ${data.displayBudget}`} showHeading={false} />
                    </div>
                </section>

                {/* Other Budget Links */}
                <section className="py-10 bg-slate-900/60 border-t border-slate-800">
                    <div className="container mx-auto px-4 text-center space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Search Plots by Other Budget Range</h3>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <Link href="/plots-under-10-lakh-varanasi" className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:border-green-500">Under 10 Lakhs</Link>
                            <Link href="/plots-under-20-lakh-varanasi" className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:border-green-500">Under 20 Lakhs</Link>
                            <Link href="/plots-under-30-lakh-varanasi" className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:border-green-500">Under 30 Lakhs</Link>
                            <Link href="/plots-under-50-lakh-varanasi" className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:border-green-500">Under 50 Lakhs</Link>
                            <Link href="/plots-under-1-crore-varanasi" className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:border-green-500">Under 1 Crore</Link>
                        </div>
                    </div>
                </section>

                <Footer />
                <StickyLeadBar localityName={`Plots Under ${data.titleAmount}`} />
                <FloatingWhatsAppCTA localityName={`Plots Under ${data.titleAmount}`} />
            </div>
        )
    }

    // --- CASE 2: COMMERCIAL LOCALITY BUYER PAGES (/plots-for-sale-in-[locality]-varanasi or /plot-for-sale-in-[locality]-varanasi) ---
    if (slug.startsWith('plots-for-sale-in-') || slug.startsWith('plot-for-sale-in-')) {
        const data = getLocalityData(slug)
        if (!data) notFound()

        const localityName = data.name
        const cleanSlug = slug.replace(/^plots-for-sale-in-/, '').replace(/^plot-for-sale-in-/, '').replace('-varanasi', '').trim()

        const faqs = [
            {
                q: `What is the average plot price per sqft in ${localityName}, Varanasi?`,
                a: `Plot prices in ${localityName} range from ${data.priceTrend?.priceRange || '₹3,500 - ₹8,500 / sq.ft'} depending on road width, distance from main highway, and VDA approval status.`
            },
            {
                q: `Are plots in ${localityName} VDA (Varanasi Development Authority) approved?`,
                a: `Yes, PropertyPass lists legally verified VDA approved plots in ${localityName}. Always verify Khata, Sale Deed, and VDA map approval before paying advance.`
            },
            {
                q: `Can I get a bank home/land loan for buying a plot in ${localityName}?`,
                a: `Yes! Bank loans (SBI, HDFC, ICICI) are easily available up to 80% of property valuation for VDA-approved and RERA-registered plots in ${localityName}.`
            },
            {
                q: `How do I contact plot owners directly in ${localityName}?`,
                a: `You can click the "Enquire Now" or "WhatsApp" button on any property listing above to get direct owner/builder contact details with zero brokerage fees.`
            }
        ]

        const realEstateSchema = {
            "@context": "https://schema.org",
            "@type": "RealEstateListing",
            "name": `Verified Plots for Sale in ${localityName}, Varanasi`,
            "description": `Browse legal document verified plots and land for sale in ${localityName}, Varanasi.`,
            "url": `https://propertypass.in/${slug}`,
            "areaServed": {
                "@type": "AdministrativeArea",
                "name": `${localityName}, Varanasi, Uttar Pradesh, India`
            }
        }

        return (
            <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-green-500 selection:text-white">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateSchema) }}
                />
                <FAQSchema faqs={faqs} />

                <Navbar />

                {/* Breadcrumb Header */}
                <div className="pt-24 pb-4 bg-slate-900/80 border-b border-slate-800">
                    <div className="container mx-auto px-4 flex items-center gap-2 text-xs text-slate-400">
                        <Link href="/" className="hover:text-green-400">Home</Link>
                        <ChevronRight className="h-3 w-3" />
                        <Link href="/vda-approved-hub" className="hover:text-green-400">Varanasi Plots</Link>
                        <ChevronRight className="h-3 w-3" />
                        <span className="text-white font-medium">Plots for Sale in {localityName}</span>
                    </div>
                </div>

                {/* Hero Section */}
                <section className="relative py-12 md:py-16 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 overflow-hidden">
                    <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            
                            <div className="lg:col-span-7 space-y-6">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-bold uppercase tracking-wider">
                                    <Shield className="h-3.5 w-3.5" />
                                    100% VDA & Legal Verified Listings
                                </div>

                                <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
                                    Verified <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">Plots & Land for Sale</span> in {localityName}, Varanasi
                                </h1>

                                <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                                    Looking to buy a plot in <strong className="text-white">{localityName}</strong>? Explore document-checked residential plots with zero legal disputes, clear title deeds, and direct owner pricing starting under ₹20 Lakhs.
                                </p>

                                {/* Locality Market Stats Pill */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                                    <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                                        <p className="text-[11px] text-slate-400 uppercase font-semibold">Avg Price/Sqft</p>
                                        <p className="text-lg font-bold text-green-400">₹{data.priceTrend?.avgPrice || 4500}/sqft</p>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800">
                                        <p className="text-[11px] text-slate-400 uppercase font-semibold">VDA Clearance</p>
                                        <p className="text-lg font-bold text-white flex items-center gap-1">
                                            <CheckCircle2 className="h-4 w-4 text-green-400" /> Verified
                                        </p>
                                    </div>
                                    <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 col-span-2 sm:col-span-1">
                                        <p className="text-[11px] text-slate-400 uppercase font-semibold">Yearly Growth</p>
                                        <p className="text-lg font-bold text-emerald-400">+{data.priceTrend?.yearlyGrowth || 12}% p.a.</p>
                                    </div>
                                </div>

                                {/* Internal Links Quick Hub */}
                                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                                    <Link 
                                        href={`/guides/circle-rate-${cleanSlug}`}
                                        className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-colors flex items-center gap-1.5"
                                    >
                                        <span>📊 {localityName} Circle Rate Guide</span>
                                    </Link>
                                    <Link 
                                        href={`/vda-approved-properties/${cleanSlug}`}
                                        className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-colors flex items-center gap-1.5"
                                    >
                                        <span>🛡️ VDA Approved Plots in {localityName}</span>
                                    </Link>
                                    <Link 
                                        href={`/plot-verification/${cleanSlug}-varanasi`}
                                        className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-colors flex items-center gap-1.5"
                                    >
                                        <span>🔍 Check Plot Fraud Risk</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Above Fold Lead Form */}
                            <div className="lg:col-span-5">
                                <div className="p-1 rounded-2xl bg-gradient-to-b from-green-500/30 to-emerald-500/10 border border-green-500/30 shadow-2xl">
                                    <BuyerLeadForm localityName={localityName} variant="compact" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Main Listings Section */}
                <section id="available-plots" className="py-12 bg-slate-950">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-4 border-b border-slate-800 gap-4">
                            <div>
                                <Badge className="bg-green-500/20 text-green-400 border border-green-500/30 mb-2">Live Inventory</Badge>
                                <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                                    Available Plots & Land for Sale in {localityName}
                                </h2>
                                <p className="text-sm text-slate-400">Directly uploaded by verified agents & plot owners in Varanasi</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Link href="/plots-under-30-lakh-varanasi">
                                    <Button variant="outline" size="sm" className="border-slate-800 text-slate-300 hover:bg-slate-900 text-xs">
                                        Plots Under 30 Lakhs
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <LivePropertyGrid locality={cleanSlug} localityName={localityName} showHeading={false} />
                    </div>
                </section>

                {/* Interlinking & Locality Legal Overview Section */}
                <section className="py-12 bg-slate-900/60 border-t border-b border-slate-800">
                    <div className="container mx-auto px-4 max-w-5xl space-y-8">
                        
                        <div className="bg-slate-900 p-6 md:p-8 rounded-2xl border border-slate-800 space-y-4">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <Building2 className="h-5 w-5 text-green-400" />
                                Why Buy Land in {localityName}, Varanasi?
                            </h3>
                            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                                {localityName} is experiencing rapid infrastructure expansion due to its proximity to major Varanasi transit corridors, Ring Road connectivity, and proposed VDA commercial developments. Residential plot demand has surged by {data.priceTrend?.yearlyGrowth || '12'}% annually, making it an ideal choice for both home construction and high-yield real estate investment.
                            </p>

                            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                                <Link 
                                    href={`/guides/circle-rate-${cleanSlug}`}
                                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-green-500/50 transition-all group"
                                >
                                    <p className="text-xs text-slate-400 group-hover:text-green-400 font-bold flex items-center justify-between">
                                        <span>Circle Rate Details</span>
                                        <ArrowUpRight className="h-4 w-4" />
                                    </p>
                                    <p className="text-sm font-bold text-white mt-1">{localityName} Official Circle Rate →</p>
                                </Link>

                                <Link 
                                    href={`/vda-approved-properties/${cleanSlug}`}
                                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-green-500/50 transition-all group"
                                >
                                    <p className="text-xs text-slate-400 group-hover:text-green-400 font-bold flex items-center justify-between">
                                        <span>VDA Map Clearance</span>
                                        <ArrowUpRight className="h-4 w-4" />
                                    </p>
                                    <p className="text-sm font-bold text-white mt-1">VDA Approved Plots {localityName} →</p>
                                </Link>

                                <Link 
                                    href={`/plot-verification/${cleanSlug}-varanasi`}
                                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-green-500/50 transition-all group"
                                >
                                    <p className="text-xs text-slate-400 group-hover:text-green-400 font-bold flex items-center justify-between">
                                        <span>Legal Document Check</span>
                                        <ArrowUpRight className="h-4 w-4" />
                                    </p>
                                    <p className="text-sm font-bold text-white mt-1">Check Land Fraud Status →</p>
                                </Link>
                            </div>
                        </div>

                        {/* Nearby Commercial Locality Links */}
                        <div className="space-y-3">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                                Explore Verified Plots in Nearby Varanasi Localities
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {(data.nearby || ['sigra-varanasi', 'lanka-varanasi', 'pindra-varanasi', 'shivpur-varanasi', 'babatpur-varanasi', 'sarnath-varanasi']).map((nearSlug) => {
                                    const cleanNear = nearSlug.replace('-varanasi', '').trim()
                                    const nearName = cleanNear.charAt(0).toUpperCase() + cleanNear.slice(1)
                                    return (
                                        <Link
                                            key={nearSlug}
                                            href={`/plots-for-sale-in-${cleanNear}-varanasi`}
                                            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-green-500/40 text-xs font-semibold transition-all"
                                        >
                                            📍 Plots in {nearName}
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>

                    </div>
                </section>

                {/* FAQ Accordion */}
                <section className="py-12 bg-slate-950">
                    <div className="container mx-auto px-4 max-w-3xl space-y-6">
                        <div className="text-center space-y-2">
                            <Badge className="bg-slate-800 text-slate-300">Got Questions?</Badge>
                            <h3 className="text-2xl font-bold text-white">Frequently Asked Questions — Plots in {localityName}</h3>
                        </div>

                        <div className="space-y-4">
                            {faqs.map((faq, idx) => (
                                <div key={idx} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                                    <h4 className="font-bold text-white text-base flex items-start gap-2">
                                        <HelpCircle className="h-5 w-5 text-green-400 shrink-0 mt-0.5" />
                                        {faq.q}
                                    </h4>
                                    <p className="text-slate-300 text-sm pl-7 leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <Footer />
                <StickyLeadBar localityName={localityName} />
                <FloatingWhatsAppCTA localityName={localityName} />
            </div>
        )
    }

    notFound()
}
