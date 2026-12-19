import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
    Shield, CheckCircle2, MapPin, ArrowRight, Building2,
    ChevronRight, TrendingUp, IndianRupee, HelpCircle, ArrowUpRight,
    Phone, MessageCircle, FileCheck, Scale, Landmark, Home, BadgeCheck,
    Clock, Star, AlertTriangle, Ruler, TreePine, Banknote, BarChart3,
    CircleDollarSign, Search, Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { localities } from '@/app/data/localities'
import { extraAreas } from '@/app/data/extra-areas'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'
import StickyLeadBar from '@/app/components/StickyLeadBar'
import FloatingWhatsAppCTA from '@/app/components/FloatingWhatsAppCTA'
import LivePropertyGrid from '@/app/components/LivePropertyGrid'
import StaticPropertyList from '@/app/components/StaticPropertyList'
import FAQSchema from '@/app/components/FAQSchema'
import { getInitialProperties } from '@/app/data/properties-data'

// Budget Configurations
const budgetConfig = {
    '10-lakh': {
        maxPrice: 1000000,
        titleAmount: '10 Lakhs',
        displayBudget: '₹10 Lakhs',
        popularAreas: ['Pindra', 'Babatpur', 'Raja Talab', 'Mohansarai', 'Tarna', 'Lohta'],
        typicalSize: '500 – 1,200 sq.ft',
        typicalRate: '₹800 – ₹2,000/sq.ft',
        investorTip: 'Under ₹10 Lakh plots are ideal for long-term wealth building. These areas are seeing 15-20% annual appreciation due to Ring Road and Airport development.',
        description: 'Find affordable residential plots in Varanasi under ₹10 Lakhs with verified land records and title clearance.',
        longDescription: 'If you are looking for cheap plots in Varanasi under ₹10 Lakhs, you have come to the right place. These budget-friendly plots are located in rapidly developing outskirts of Varanasi — Pindra, Babatpur, Raja Talab, and Mohansarai — which are benefiting directly from the Varanasi Ring Road Phase 1 & 2 expansion, proximity to Lal Bahadur Shastri International Airport, and VDA Master Plan 2031 residential corridor development. These plots are ideal for first-time buyers, retirement home construction, or long-term capital appreciation investment.',
    },
    '20-lakh': {
        maxPrice: 2000000,
        titleAmount: '20 Lakhs',
        displayBudget: '₹20 Lakhs',
        popularAreas: ['Pindra', 'Shivpur', 'Babatpur', 'Sarnath', 'Ring Road', 'Rohania'],
        typicalSize: '800 – 2,000 sq.ft',
        typicalRate: '₹1,000 – ₹3,500/sq.ft',
        investorTip: 'Under ₹20 Lakh is the sweet spot for semi-urban Varanasi plots. Bank loan eligible & ideal for 2 BHK house construction.',
        description: 'Explore budget-friendly plots for sale in Varanasi under ₹20 Lakhs. Ideal for residential construction and investment.',
        longDescription: 'Plots under ₹20 Lakhs in Varanasi offer the perfect balance between affordability and location quality. Areas like Shivpur, Sarnath, and Ring Road corridor are witnessing rapid urban expansion with new schools, hospitals, and commercial hubs. These plots typically come with 20-30 ft road access, making them eligible for SBI and HDFC home construction loans up to 80% of property valuation.',
    },
    '30-lakh': {
        maxPrice: 3000000,
        titleAmount: '30 Lakhs',
        displayBudget: '₹30 Lakhs',
        popularAreas: ['Shivpur', 'Paharia', 'Sarnath', 'Rohania', 'DLW Area', 'Sunderpur'],
        typicalSize: '1,000 – 2,500 sq.ft',
        typicalRate: '₹2,000 – ₹4,500/sq.ft',
        investorTip: '₹30 Lakh budget unlocks prime residential corridors. Most VDA-approved layouts in this range come with park, drainage & streetlights.',
        description: 'Browse VDA approved and legal checked plots in Varanasi under ₹30 Lakhs. High growth investment locations.',
        longDescription: 'In the ₹30 Lakh budget range, you can access premium residential plots in well-connected Varanasi localities like Shivpur, Paharia, Sarnath, and DLW Area. These areas have established infrastructure — paved roads, electricity, municipal water supply, and are covered under VDA Master Plan 2031. Many plots in this range are in VDA-approved layouts with dedicated park spaces, drainage systems, and streetlight provisions. Ideal for building a 2-3 BHK dream home.',
    },
    '50-lakh': {
        maxPrice: 5000000,
        titleAmount: '50 Lakhs',
        displayBudget: '₹50 Lakhs',
        popularAreas: ['Sigra Link Road', 'Lanka Extension', 'Mahmoorganj', 'Sunderpur', 'Tagore Town', 'Cantonment'],
        typicalSize: '1,500 – 4,000 sq.ft',
        typicalRate: '₹3,500 – ₹8,000/sq.ft',
        investorTip: 'Under ₹50 Lakh gives access to prime inner-city plots near BHU, Sigra & Cantonment. High rental yield & resale demand.',
        description: 'Discover prime residential plots in Varanasi under ₹50 Lakhs. VDA layout cleared with bank loan approval.',
        longDescription: 'Plots under ₹50 Lakhs in Varanasi are premium urban assets. Located in sought-after localities like Sigra, Lanka Extension, Mahmoorganj, and Cantonment area, these properties offer excellent connectivity to BHU, SSPG Hospital, Varanasi Junction, and major commercial hubs. With rising property demand in these micro-markets, investors can expect 12-18% annual appreciation. Most plots in this range are bank loan approved and come with clean, dispute-free title deeds.',
    },
    '1-crore': {
        maxPrice: 10000000,
        titleAmount: '1 Crore',
        displayBudget: '₹1 Crore',
        popularAreas: ['Sigra', 'Lanka', 'Mahmoorganj', 'Cantonment', 'Rath Yatra', 'Nadesar'],
        typicalSize: '2,000 – 8,000 sq.ft',
        typicalRate: '₹5,000 – ₹15,000/sq.ft',
        investorTip: 'Under ₹1 Crore plots in prime Varanasi localities offer luxury living and ultra-high capital appreciation. Ideal for villa construction.',
        description: 'Premium luxury plots and land for sale in prime Varanasi localities under ₹1 Crore with clear titles.',
        longDescription: 'For the discerning investor, plots under ₹1 Crore in Varanasi represent the pinnacle of real estate opportunity. Located in the most prestigious addresses — Sigra, Lanka, Cantonment, Nadesar, and Rath Yatra — these large plots are suitable for luxury villa construction, commercial development, or high-value investment. These premium localities have the highest rental demand and fastest capital appreciation in the entire Varanasi real estate market.',
    }
}

// Helper to look up locality data safely
function getLocalityData(rawSlug) {
    if (!rawSlug) return null
    const clean = rawSlug
        .toLowerCase()
        .replace(/^plots-for-sale-in-/, '')
        .replace(/^plot-for-sale-in-/, '')
        .replace('-varanasi', '')
        .trim()
    
    const found = localities.find(loc => {
        const locSlugClean = loc.slug.toLowerCase().replace('-varanasi', '').trim()
        return locSlugClean === clean || loc.slug === rawSlug
    })

    if (found) return found

    // Unknown localities 404 (previously any made-up URL rendered a generic page).
    const extraName = extraAreas[clean]
    if (!extraName) return null

    return {
        slug: `${clean}-varanasi`,
        name: extraName,
        displayName: `${extraName}, Varanasi`,
        priceTrend: {
            avgPrice: 4500,
            priceRange: "₹3,500 - ₹6,500 / sq.ft",
            trend: "up",
            yearlyGrowth: "12.5"
        },
        nearby: ['sigra-varanasi', 'lanka-varanasi', 'pindra-varanasi', 'shivpur-varanasi']
    }
}

// Every spelling of a page (plot-/plots-, with or without -varanasi, lakh/lakhs)
// declares the same canonical URL so Google consolidates them into one.
function canonicalLocalitySlug(locality) {
    return `plots-for-sale-in-${locality.slug.toLowerCase().replace('-varanasi', '').trim()}-varanasi`
}

function canonicalBudgetSlug(slug) {
    let clean = slug.toLowerCase().replace(/^plots-under-/, '').replace(/^plot-under-/, '').replace('-varanasi', '').trim()
    if (clean.endsWith('-lakhs')) clean = clean.slice(0, -1)
    return `plots-under-${clean}-varanasi`
}

export async function generateStaticParams() {
    const paramsMap = new Map()

    localities.forEach(loc => {
        const cleanSlug = loc.slug.replace('-varanasi', '').trim()
        if (cleanSlug) {
            paramsMap.set(`plots-for-sale-in-${cleanSlug}-varanasi`, { slug: `plots-for-sale-in-${cleanSlug}-varanasi` })
            paramsMap.set(`plots-for-sale-in-${cleanSlug}`, { slug: `plots-for-sale-in-${cleanSlug}` })
            paramsMap.set(`plot-for-sale-in-${cleanSlug}-varanasi`, { slug: `plot-for-sale-in-${cleanSlug}-varanasi` })
            paramsMap.set(`plot-for-sale-in-${cleanSlug}`, { slug: `plot-for-sale-in-${cleanSlug}` })
        }
    })

    Object.keys(budgetConfig).forEach(bKey => {
        paramsMap.set(`plots-under-${bKey}-varanasi`, { slug: `plots-under-${bKey}-varanasi` })
        paramsMap.set(`plots-under-${bKey}`, { slug: `plots-under-${bKey}` })
        paramsMap.set(`plot-under-${bKey}-varanasi`, { slug: `plot-under-${bKey}-varanasi` })
        paramsMap.set(`plot-under-${bKey}`, { slug: `plot-under-${bKey}` })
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
    clean = clean.replace(/^plots-under-/, '').replace(/^plot-under-/, '').replace('-varanasi', '').trim()
    if (clean.endsWith('-lakhs')) clean = clean.slice(0, -1)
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
            keywords: [`plots under ${data.titleAmount.toLowerCase()} in varanasi`, `cheap plots in varanasi under ${data.titleAmount.toLowerCase()}`, `budget plots in varanasi`, `plots for sale in varanasi under ${data.titleAmount.toLowerCase()}`],
            robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
            alternates: { canonical: `https://propertypass.in/${canonicalBudgetSlug(slug)}` }
        }
    }

    if (slug.startsWith('plots-for-sale-in-') || slug.startsWith('plot-for-sale-in-')) {
        const data = getLocalityData(slug)
        if (!data) return {}
        const localityName = data.name || 'Varanasi'

        return {
            title: `Plots & Land Property in ${localityName} Varanasi (2026) | Buy VDA Approved Land`,
            description: `Looking for land or property in ${localityName}, Varanasi? Browse verified residential plots for sale, VDA layout approvals & current circle rates with zero brokerage.`,
            keywords: [`plots for sale in ${localityName} varanasi`, `property in ${localityName} varanasi`, `buy plot in ${localityName} varanasi`, `land for sale in ${localityName}`, `vda approved plots in ${localityName}`],
            robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
            alternates: { canonical: `https://propertypass.in/${canonicalLocalitySlug(data)}` },
            openGraph: {
                title: `Plots & Land Property in ${localityName} Varanasi | Verified Listings`,
                description: `Browse 100% document-checked residential plots & land property for sale in ${localityName}, Varanasi. Direct owner contacts & zero brokerage.`,
                url: `https://propertypass.in/${canonicalLocalitySlug(data)}`,
                images: [{ url: '/og-image.jpg', width: 1200, height: 630 }]
            }
        }
    }

    return {}
}

// ========================================================================
// MAIN PAGE COMPONENT
// ========================================================================
export default async function RootDynamicPage({ params }) {
    const slug = params?.slug || ''

    // ====================================================================
    // CASE 1: BUDGET LANDING PAGES — /plots-under-[budget]-varanasi
    // ====================================================================
    if (slug.startsWith('plots-under-') || slug.startsWith('plot-under-')) {
        const data = parseBudgetSlug(slug)
        if (!data) notFound()

        const initialProperties = await getInitialProperties({ maxPrice: data.maxPrice })

        const faqs = [
            { q: `Are plots under ${data.displayBudget} in Varanasi safe to buy?`, a: `Yes! On PropertyPass, every listed plot under ${data.displayBudget} goes through a rigorous 5-step verification process including Khata record check, 30-year Sale Deed chain, VDA layout map approval, physical boundary inspection, and encumbrance certificate verification. We guarantee zero legal risk.` },
            { q: `Which are the best localities to buy plots under ${data.displayBudget} in Varanasi?`, a: `Top recommended localities under ${data.displayBudget} include ${data.popularAreas.join(', ')}. These areas are benefiting from Ring Road Phase 1 & 2 expansion, Airport corridor development, and VDA Master Plan 2031 residential zoning.` },
            { q: `Can I get a bank loan for plots priced under ${data.displayBudget}?`, a: `Yes, bank land/construction loans from SBI, HDFC, ICICI, and PNB are available up to 80% of property valuation for verified plots. PropertyPass assists with loan documentation and bank liaison at no extra cost.` },
            { q: `What is the typical plot size available under ${data.displayBudget} in Varanasi?`, a: `Typical plot sizes in the ${data.displayBudget} budget range are ${data.typicalSize} with rates averaging ${data.typicalRate}. Sizes vary by locality — outskirt areas offer larger plots while inner-city areas offer smaller premium plots.` },
            { q: `How to verify if a plot under ${data.displayBudget} is legally clear?`, a: `Use PropertyPass QR Code verification or visit our Plot Verification tool at propertypass.in/tools. We check Revenue Records (Khata/Khasra), Sale Deed chain (30 years), VDA Layout Map, Encumbrance Certificate, and physical boundary. Never pay advance without completing this check.` },
            { q: `Is it better to buy a plot or a flat under ${data.displayBudget} in Varanasi?`, a: `Plots in Varanasi offer 12-18% annual appreciation versus 5-8% for flats. Plots give you freedom to design your own home, have zero maintenance charges, and are easier to resell. Under ${data.displayBudget}, plots are clearly the better investment choice.` }
        ]

        const budgetSchema = {
            "@context": "https://schema.org",
            "@type": "RealEstateListing",
            "name": `Verified Plots for Sale in Varanasi Under ${data.titleAmount}`,
            "description": data.description,
            "url": `https://propertypass.in/${slug}`,
            "areaServed": { "@type": "AdministrativeArea", "name": "Varanasi, Uttar Pradesh, India" }
        }

        return (
            <div className="min-h-screen bg-white text-gray-900 selection:bg-green-100 selection:text-green-900">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(budgetSchema) }} />
                <FAQSchema faqs={faqs} renderUI={false} />
                <Navbar />

                {/* Premium Hero Section */}
                <section className="relative pt-32 pb-20 bg-gradient-to-br from-amber-50 via-white to-green-50 overflow-hidden">
                    <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-amber-100/40 to-green-100/40 rounded-full blur-3xl pointer-events-none" />
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="flex flex-col lg:flex-row items-start gap-16">
                            <div className="flex-1 space-y-8">
                                {/* Breadcrumbs */}
                                <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                                    <Link href="/" className="hover:text-green-600">Home</Link>
                                    <ChevronRight className="h-3 w-3" />
                                    <Link href="/vda-approved-hub" className="hover:text-green-600">Buy Plots</Link>
                                    <ChevronRight className="h-3 w-3" />
                                    <span className="text-gray-700">Under {data.titleAmount}</span>
                                </div>

                                <div className="space-y-5">
                                    <Badge className="bg-amber-100 text-amber-700 border-none px-4 py-1.5 font-bold tracking-widest text-[10px] uppercase rounded-full">
                                        💰 Budget Search — {data.titleAmount}
                                    </Badge>
                                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight">
                                        Verified Plots in Varanasi{' '}<br />
                                        <span className="text-green-600 underline decoration-green-200 underline-offset-8">Under {data.displayBudget}</span>
                                    </h1>
                                    <p className="text-lg text-gray-600 font-medium max-w-xl leading-relaxed">
                                        {data.description} All listings are document-verified by PropertyPass with direct owner contact — <strong className="text-gray-900">zero brokerage, zero fraud risk.</strong>
                                    </p>
                                </div>

                                {/* Key Stats */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    <div className="space-y-1 border-l-2 border-amber-500 pl-4">
                                        <p className="text-xl font-bold text-gray-900">{data.typicalSize}</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Typical Plot Size</p>
                                    </div>
                                    <div className="space-y-1 border-l-2 border-green-500 pl-4">
                                        <p className="text-xl font-bold text-gray-900">{data.typicalRate}</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Rate Per Sqft</p>
                                    </div>
                                    <div className="space-y-1 border-l-2 border-green-500 pl-4">
                                        <p className="text-xl font-bold text-green-600">Up to 80%</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Bank Loan</p>
                                    </div>
                                    <div className="space-y-1 border-l-2 border-green-500 pl-4">
                                        <p className="text-xl font-bold text-green-600">5-Step</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Legal Verified</p>
                                    </div>
                                </div>

                                {/* CTA */}
                                <div className="flex flex-wrap gap-4 pt-2">
                                    <Link href="#listings" className="inline-flex items-center bg-green-600 hover:bg-green-700 h-14 px-8 text-lg text-white font-bold rounded-xl shadow-xl shadow-green-200 transition-all">
                                        View Verified Plots <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                    <div className="flex items-center gap-3 px-6 h-14 bg-white border border-gray-200 rounded-xl shadow-sm">
                                        <Shield className="h-5 w-5 text-green-600" />
                                        <span className="text-sm text-gray-500 font-bold tracking-tight">100% Document Verified</span>
                                    </div>
                                </div>
                            </div>

                            {/* Lead Form */}
                            <div className="w-full lg:w-[420px] shrink-0">
                                <BuyerLeadForm localityName={`Plots Under ${data.titleAmount}`} variant="compact" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Popular Localities for this Budget */}
                <section className="py-16 bg-white border-b">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-12 space-y-3">
                            <Badge variant="outline" className="border-amber-500 text-amber-600 font-bold px-4 py-1 uppercase tracking-widest rounded-full text-[10px]">Top Locations</Badge>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Best Localities for Plots Under {data.displayBudget}</h2>
                            <p className="text-gray-500 font-medium max-w-xl mx-auto">Explore high-growth areas with VDA approved layouts in your budget range.</p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {data.popularAreas.map((area) => {
                                const areaSlug = area.toLowerCase().replace(/\s+/g, '-')
                                return (
                                    <Link key={area} href={`/plots-for-sale-in-${areaSlug}-varanasi`} className="group flex flex-col items-center text-center gap-3 p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-green-300 hover:shadow-lg transition-all">
                                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-green-50 transition-colors">
                                            <MapPin className="h-6 w-6 text-green-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 text-sm">{area}</h3>
                                            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mt-0.5">View Plots →</p>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* Investor Insight Card */}
                <section className="py-12 bg-gradient-to-r from-green-600 to-emerald-700">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row items-center gap-8">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center shrink-0">
                                    <TrendingUp className="h-8 w-8 text-white" />
                                </div>
                                <div>
                                    <p className="text-green-100 text-xs font-bold uppercase tracking-widest">Investor Insight</p>
                                    <p className="text-white text-lg font-bold max-w-2xl leading-relaxed">{data.investorTip}</p>
                                </div>
                            </div>
                            <Link href="#listings" className="shrink-0 bg-white text-green-700 font-bold px-6 py-3 rounded-xl hover:bg-green-50 transition-all shadow-lg">
                                Browse Plots Now →
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Live Inventory */}
                <section id="listings" className="py-20 bg-gray-50 border-b">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <div className="h-2.5 w-2.5 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Live Inventory</span>
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Verified Plots Under {data.displayBudget} in Varanasi</h2>
                                <p className="text-gray-500 font-medium">Every plot below has been physically inspected and legally verified by PropertyPass team.</p>
                            </div>
                        </div>
                        {/* SEO: Server-rendered static property list */}
                        <StaticPropertyList properties={initialProperties} localityName={`Plots Under ${data.displayBudget}`} />
                    </div>
                </section>

                {/* Buying Guide Section */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <div className="text-center mb-14 space-y-3">
                            <Badge variant="outline" className="border-green-600 text-green-600 font-bold px-4 py-1 uppercase tracking-widest rounded-full text-[10px]">Buyer's Guide</Badge>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">How to Buy a Plot Under {data.displayBudget} in Varanasi</h2>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { icon: Search, step: "Step 1", title: "Search & Shortlist", desc: `Browse verified plots under ${data.displayBudget} on PropertyPass. Filter by locality, plot size, and road width. Each listing shows VDA approval status, circle rate, and owner details.` },
                                { icon: FileCheck, step: "Step 2", title: "Verify Documents", desc: "Use PropertyPass 5-step legal verification — Khata/Khasra records, 30-year Sale Deed chain, VDA layout map, Encumbrance Certificate, and physical boundary inspection." },
                                { icon: Banknote, step: "Step 3", title: "Buy & Register", desc: "Connect directly with the plot owner (zero brokerage), apply for bank loan assistance, and complete Sub-Registrar registration. PropertyPass guides you through the entire process." }
                            ].map((item, idx) => (
                                <div key={idx} className="p-8 bg-gray-50 rounded-3xl border border-gray-100 space-y-4 hover:border-green-200 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                                            <item.icon className="h-6 w-6 text-green-600" />
                                        </div>
                                        <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">{item.step}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SEO Long Content */}
                <section className="py-16 bg-gray-50 border-t border-b">
                    <div className="container mx-auto px-4 max-w-4xl space-y-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                            Complete Guide: Buying Plots Under {data.displayBudget} in Varanasi (2026)
                        </h2>
                        <p className="text-gray-600 leading-relaxed text-base">{data.longDescription}</p>

                        <div className="p-6 bg-amber-50 border border-amber-200 rounded-2xl">
                            <div className="flex items-start gap-3">
                                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-bold text-amber-800 text-sm">⚠️ Important Warning for Budget Buyers</p>
                                    <p className="text-amber-700 text-sm mt-1 leading-relaxed">Varanasi mein ₹{data.titleAmount.toLowerCase()} se kam ke bahut se plots illegal colonies mein hote hain. Hamesha VDA layout approval, Khasra number, aur 30-year sale deed chain verify karein. PropertyPass QR Code se free legal check karwayein — advance payment se pehle.</p>
                                </div>
                            </div>
                        </div>

                        <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4">
                            <h3 className="text-xl font-bold text-gray-900">Why PropertyPass for Budget Plot Buying?</h3>
                            <p>Our mission at <strong>PropertyPass.in</strong> is to eliminate real estate fraud in Varanasi. Whether you are looking for a small 500 sq.ft plot for ₹5 Lakhs in Pindra or a 2,000 sq.ft plot in Sarnath under {data.displayBudget}, we ensure <strong>100% legal transparency</strong>. Every plot on our platform goes through physical inspection, revenue record verification, and VDA master plan cross-check before listing.</p>
                            <p>The most common fraud in budget plots includes — selling disputed land, forged sale deeds, plots on government land (gaon sabha), and plots falling under proposed road widening. PropertyPass checks for all these risks and provides a <strong>PropertyPass Verified</strong> certificate for safe plots.</p>
                        </div>
                    </div>
                </section>

                {/* Budget Range Navigation */}
                <section className="py-12 bg-white border-b">
                    <div className="container mx-auto px-4 text-center space-y-6">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Search by Other Budget</h3>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            {Object.entries(budgetConfig).map(([key, val]) => (
                                <Link key={key} href={`/plots-under-${key}-varanasi`} className="px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm font-bold text-gray-700 hover:border-green-500 hover:bg-green-50 transition-all">
                                    Under {val.displayBudget}
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Second Lead Form */}
                <BuyerLeadForm localityName={`Plots Under ${data.titleAmount}`} />

                {/* FAQ Section */}
                <section className="py-20 bg-gray-50 border-t">
                    <div className="container mx-auto px-4 max-w-3xl space-y-10">
                        <div className="text-center space-y-3">
                            <Badge variant="outline" className="border-gray-300 text-gray-500 font-bold px-4 py-1 uppercase tracking-widest rounded-full text-[10px]">FAQ</Badge>
                            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Frequently Asked Questions</h2>
                            <p className="text-gray-500 font-medium">Everything you need to know about buying plots under {data.displayBudget} in Varanasi.</p>
                        </div>
                        <div className="space-y-4">
                            {faqs.map((faq, idx) => (
                                <div key={idx} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-green-200 transition-colors space-y-3">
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
                <StickyLeadBar localityName={`Plots Under ${data.titleAmount}`} />
                <FloatingWhatsAppCTA localityName={`Plots Under ${data.titleAmount}`} />
            </div>
        )
    }

    // ====================================================================
    // CASE 2: COMMERCIAL LOCALITY BUYER PAGES — /plots-for-sale-in-[locality]-varanasi
    // ====================================================================
    if (slug.startsWith('plots-for-sale-in-') || slug.startsWith('plot-for-sale-in-')) {
        const data = getLocalityData(slug)
        if (!data) notFound()

        const localityName = data.name
        const cleanSlug = slug.replace(/^plots-for-sale-in-/, '').replace(/^plot-for-sale-in-/, '').replace('-varanasi', '').trim()
        const initialProperties = await getInitialProperties({ locality: cleanSlug })
        const avgPrice = data.priceTrend?.avgPrice || 4500
        const yearlyGrowth = data.priceTrend?.yearlyGrowth || '12.5'
        const priceRange = data.priceTrend?.priceRange || '₹3,500 - ₹8,500 / sq.ft'

        const faqs = [
            { q: `What should I verify before buying land or plot property in ${localityName}, Varanasi?`, a: `Before purchasing land or plot property in ${localityName}, ensure the title deed is free of encumbrances, verify whether the plot falls under a VDA-approved layout, and check the latest official circle rates to estimate stamp duty fees accurately.` },
            { q: `What is the average plot price per sqft in ${localityName}, Varanasi?`, a: `Plot prices in ${localityName} range from ${priceRange} depending on road width (12ft, 20ft, 30ft+), distance from the main highway, VDA approval status, and whether the plot is in a registered layout or standalone. Corner plots and main road facing plots command 15-25% premium.` },
            { q: `Are plots in ${localityName} VDA (Varanasi Development Authority) approved?`, a: `PropertyPass only lists VDA verified plots. However, not all plots in ${localityName} are VDA approved. Many are in illegal colonies or have disputed ownership. Always verify the VDA layout map number, Khasra/Khata records, and 30-year sale deed chain through PropertyPass before paying any advance.` },
            { q: `What is the total registry cost for a plot in ${localityName} Varanasi?`, a: `Total registry cost in ${localityName} includes stamp duty (7% for male, 6% for female buyers) + 1% registration fee calculated on property valuation. For a ₹25 lakh plot, expect approximately ₹1.75–2 lakh total registration cost. PropertyPass assists with complete registry documentation.` },
            { q: `Can I get a bank loan for buying a plot in ${localityName}?`, a: `Yes! Bank land/construction loans from SBI, HDFC, ICICI, and PNB are available up to 80% of property valuation for VDA-approved plots in ${localityName}. PropertyPass provides free bank loan documentation assistance.` },
            { q: `How do I verify if a plot in ${localityName} is legally safe?`, a: `Use PropertyPass 5-step verification: (1) Revenue Record check — Khata/Khasra, (2) Sale Deed chain — 30 years, (3) VDA Layout Map — approval number, (4) Encumbrance Certificate — no existing liens, (5) Physical Boundary — on-ground inspection. Never buy without completing all 5 steps.` }
        ]

        const realEstateSchema = {
            "@context": "https://schema.org",
            "@type": "RealEstateListing",
            "name": `Verified Plots for Sale in ${localityName}, Varanasi`,
            "description": `Browse legal document verified plots and land for sale in ${localityName}, Varanasi. VDA approved, bank loan eligible.`,
            "url": `https://propertypass.in/${slug}`,
            "areaServed": { "@type": "AdministrativeArea", "name": `${localityName}, Varanasi, Uttar Pradesh, India` }
        }

        return (
            <div className="min-h-screen bg-white text-gray-900 selection:bg-green-100 selection:text-green-900">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateSchema) }} />
                <FAQSchema faqs={faqs} renderUI={false} />
                <Navbar />

                {/* Premium Hero */}
                <section className="relative pt-32 pb-20 bg-gradient-to-br from-green-50 via-white to-emerald-50 overflow-hidden">
                    <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-gradient-to-br from-green-100/40 to-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="flex flex-col lg:flex-row items-start gap-16">
                            <div className="flex-1 space-y-8">
                                {/* Breadcrumbs */}
                                <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                                    <Link href="/" className="hover:text-green-600">Home</Link>
                                    <ChevronRight className="h-3 w-3" />
                                    <Link href="/vda-approved-hub" className="hover:text-green-600">Buy Plots</Link>
                                    <ChevronRight className="h-3 w-3" />
                                    <span className="text-gray-700">Plots in {localityName}</span>
                                </div>

                                <div className="space-y-5">
                                    <Badge className="bg-green-100 text-green-700 border-none px-4 py-1.5 font-bold tracking-widest text-[10px] uppercase rounded-full">
                                        PLOTS FOR SALE IN {localityName.toUpperCase()}
                                    </Badge>
                                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight">
                                        Verified Plots & Land{' '}<br />for Sale in <span className="text-green-600 underline decoration-green-200 underline-offset-8">{localityName}</span>
                                    </h1>
                                    <p className="text-lg text-gray-600 font-medium max-w-xl leading-relaxed">
                                        Looking to buy a plot in <strong className="text-gray-900">{localityName}, Varanasi</strong>? Browse document-verified residential plots with clear title deeds, VDA layout approval, and <strong className="text-gray-900">direct owner pricing — zero brokerage.</strong>
                                    </p>
                                </div>

                                {/* Market Stats */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    <div className="space-y-1 border-l-2 border-green-500 pl-4">
                                        <p className="text-xl font-bold text-gray-900">₹{avgPrice}</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Avg Rate/Sqft</p>
                                    </div>
                                    <div className="space-y-1 border-l-2 border-green-500 pl-4">
                                        <p className="text-xl font-bold text-green-600">+{yearlyGrowth}%</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Annual Growth</p>
                                    </div>
                                    <div className="space-y-1 border-l-2 border-green-500 pl-4">
                                        <p className="text-xl font-bold text-gray-900 flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-green-500" />VDA</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Layout Verified</p>
                                    </div>
                                    <div className="space-y-1 border-l-2 border-green-500 pl-4 hidden sm:block">
                                        <p className="text-xl font-bold text-gray-900">2026</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Updated Data</p>
                                    </div>
                                </div>

                                {/* CTA */}
                                <div className="flex flex-wrap gap-4 pt-2">
                                    <Link href="#listings" className="inline-flex items-center bg-green-600 hover:bg-green-700 h-14 px-8 text-lg text-white font-bold rounded-xl shadow-xl shadow-green-200 transition-all">
                                        View Available Plots <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                    <div className="flex items-center gap-3 px-6 h-14 bg-white border border-gray-200 rounded-xl shadow-sm">
                                        <Shield className="h-5 w-5 text-green-600" />
                                        <span className="text-sm text-gray-500 font-bold tracking-tight">PropertyPass Verified</span>
                                    </div>
                                </div>
                            </div>

                            {/* Lead Form */}
                            <div className="w-full lg:w-[420px] shrink-0">
                                <BuyerLeadForm localityName={localityName} variant="compact" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Quick Internal Links Hub */}
                <section className="py-6 bg-white border-b">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <Link href={`/property-in-${cleanSlug}-varanasi`} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-bold text-gray-700 hover:border-green-500 hover:bg-green-50 transition-all">
                                <Building2 className="h-4 w-4 text-green-600" /> Property in {localityName} Hub
                            </Link>
                            <Link href={`/guides/circle-rate-${cleanSlug}`} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-bold text-gray-700 hover:border-green-500 hover:bg-green-50 transition-all">
                                <BarChart3 className="h-4 w-4 text-green-600" /> {localityName} Circle Rate
                            </Link>
                            <Link href={`/vda-approved-properties/${cleanSlug}`} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-bold text-gray-700 hover:border-green-500 hover:bg-green-50 transition-all">
                                <Shield className="h-4 w-4 text-green-600" /> VDA Approved in {localityName}
                            </Link>
                            <Link href={`/plot-verification/${cleanSlug}-varanasi`} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-bold text-gray-700 hover:border-green-500 hover:bg-green-50 transition-all">
                                <FileCheck className="h-4 w-4 text-green-600" /> Verify Plot Legality
                            </Link>
                            <Link href="/plots-under-30-lakh-varanasi" className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm font-bold text-gray-700 hover:border-green-500 hover:bg-green-50 transition-all">
                                <CircleDollarSign className="h-4 w-4 text-amber-600" /> Plots Under ₹30 Lakhs
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Live Inventory */}
                <section id="listings" className="py-20 bg-gray-50 border-b">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <div className="h-2.5 w-2.5 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Live Inventory — {localityName}</span>
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Available Plots for Sale in {localityName}</h2>
                                <p className="text-gray-500 font-medium">Every listing has been physically inspected and legally verified by PropertyPass.</p>
                            </div>
                        </div>
                        {/* SEO: Server-rendered static property list */}
                        <StaticPropertyList properties={initialProperties} localityName={localityName} />
                    </div>
                </section>

                {/* Why Buy in this Locality */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <div className="text-center mb-14 space-y-3">
                            <Badge variant="outline" className="border-green-600 text-green-600 font-bold px-4 py-1 uppercase tracking-widest rounded-full text-[10px]">Investment Guide</Badge>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Why Buy a Plot in {localityName}, Varanasi?</h2>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { icon: TrendingUp, title: `${yearlyGrowth}% Annual Appreciation`, desc: `${localityName} has consistently delivered ${yearlyGrowth}% annual land price growth driven by Ring Road connectivity, airport corridor expansion, and VDA Master Plan 2031 residential zoning.` },
                                { icon: Shield, title: "VDA Approved Layouts", desc: `Multiple VDA-approved residential layouts are available in ${localityName} with guaranteed 30ft+ road width, dedicated park spaces, underground drainage, and streetlight provisions.` },
                                { icon: Banknote, title: "Bank Loan Eligible", desc: `Plots in VDA-approved layouts in ${localityName} are eligible for SBI, HDFC, ICICI, and PNB land/construction loans up to 80% of the property valuation.` },
                                { icon: Home, title: "Build Your Dream Home", desc: `${localityName} offers excellent living infrastructure — top schools, hospitals, markets, and public transport within easy reach. Perfect for building a family home.` },
                                { icon: Scale, title: "Zero Legal Risk", desc: `Every plot listed on PropertyPass goes through 5-step legal verification. We check Revenue Records, Sale Deed chain, VDA map, Encumbrance Certificate, and physical boundary.` },
                                { icon: Sparkles, title: "Zero Brokerage", desc: `PropertyPass connects you directly with plot owners and verified builders. No middlemen, no hidden charges, no brokerage fees. Complete transparency from search to registration.` },
                            ].map((item, idx) => (
                                <div key={idx} className="p-8 bg-gray-50 rounded-3xl border border-gray-100 space-y-4 hover:border-green-200 transition-colors">
                                    <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                                        <item.icon className="h-6 w-6 text-green-600" />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SEO Long Content */}
                <section className="py-16 bg-gray-50 border-t border-b">
                    <div className="container mx-auto px-4 max-w-4xl space-y-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
                            Complete Guide: Buying Plot in {localityName}, Varanasi (2026)
                        </h2>
                        <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-4">
                            <p>{localityName} is one of the most sought-after localities for residential plot investment in Varanasi. With average rates ranging from {priceRange}, this area offers excellent value for both homebuyers and investors. The locality benefits from direct connectivity to major Varanasi transit corridors, established civic infrastructure, and proximity to key landmarks.</p>
                            <p>The real estate market in {localityName} has shown consistent upward momentum with {yearlyGrowth}% annual appreciation over the past 5 years. Key growth drivers include the Varanasi Ring Road expansion project, proximity to Lal Bahadur Shastri International Airport, and the VDA Master Plan 2031 which has designated several areas within and around {localityName} for residential development.</p>
                            <h3 className="text-xl font-bold text-gray-900">Documents to Check Before Buying a Plot in {localityName}</h3>
                            <p>Before paying any advance for a plot in {localityName}, ensure you verify these critical documents: <strong>(1)</strong> Revenue Records (Khata/Khasra) from the Tehsil office, <strong>(2)</strong> Complete Sale Deed chain for the last 30 years, <strong>(3)</strong> VDA Layout Map with approval number (if in a layout), <strong>(4)</strong> Encumbrance Certificate proving no existing loans or liens, and <strong>(5)</strong> Physical boundary verification matching the registered plot dimensions.</p>
                        </div>

                        <div className="p-6 bg-red-50 border border-red-200 rounded-2xl">
                            <div className="flex items-start gap-3">
                                <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-bold text-red-800 text-sm">⚠️ Fraud Warning for {localityName} Plot Buyers</p>
                                    <p className="text-red-700 text-sm mt-1 leading-relaxed">{localityName} mein kai illegal colonies aur disputed plots bhi bech rahe hain. Kisi bhi advance payment se pehle PropertyPass QR Code se 5-step legal verification zaroor karwayein. Free verification: propertypass.in/tools</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Nearby Localities Grid */}
                <section className="py-14 bg-white border-b">
                    <div className="container mx-auto px-4">
                        <h3 className="text-center text-sm font-bold uppercase tracking-wider text-gray-400 mb-8">Explore Plots in Nearby Localities</h3>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            {(data.nearby || ['sigra-varanasi', 'lanka-varanasi', 'pindra-varanasi', 'shivpur-varanasi', 'babatpur-varanasi', 'sarnath-varanasi', 'rohania-varanasi', 'mahmoorganj-varanasi']).map((nearSlug) => {
                                const cleanNear = nearSlug.replace('-varanasi', '').trim()
                                const nearName = cleanNear.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
                                return (
                                    <Link key={nearSlug} href={`/plots-for-sale-in-${cleanNear}-varanasi`} className="px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm font-bold text-gray-700 hover:border-green-500 hover:bg-green-50 transition-all">
                                        📍 Plots in {nearName}
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* Second Lead Form */}
                <BuyerLeadForm localityName={localityName} />

                {/* FAQ Section */}
                <section className="py-20 bg-gray-50 border-t">
                    <div className="container mx-auto px-4 max-w-3xl space-y-10">
                        <div className="text-center space-y-3">
                            <Badge variant="outline" className="border-gray-300 text-gray-500 font-bold px-4 py-1 uppercase tracking-widest rounded-full text-[10px]">FAQ</Badge>
                            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Frequently Asked Questions — {localityName}</h2>
                            <p className="text-gray-500 font-medium">Everything you need to know about buying plots in {localityName}, Varanasi.</p>
                        </div>
                        <div className="space-y-4">
                            {faqs.map((faq, idx) => (
                                <div key={idx} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-green-200 transition-colors space-y-3">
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
                <StickyLeadBar localityName={localityName} />
                <FloatingWhatsAppCTA localityName={localityName} />
            </div>
        )
    }

    notFound()
}
