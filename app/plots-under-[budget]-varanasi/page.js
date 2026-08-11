import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
    Shield, CheckCircle2, MapPin, ArrowRight, Building2, ExternalLink,
    ChevronRight, TrendingUp, IndianRupee, Zap, HelpCircle, ArrowUpRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'
import StickyLeadBar from '@/app/components/StickyLeadBar'
import FloatingWhatsAppCTA from '@/app/components/FloatingWhatsAppCTA'
import LivePropertyGrid from '@/app/components/LivePropertyGrid'
import FAQSchema from '@/app/components/FAQSchema'

const budgetConfig = {
    '10-lakh': {
        slug: '10-lakh',
        maxPrice: 1000000,
        titleAmount: '10 Lakhs',
        displayBudget: '₹10 Lakhs',
        popularAreas: ['Pindra', 'Babatpur', 'Raja Talab', 'Mohansarai'],
        description: 'Find affordable residential plots in Varanasi under ₹10 Lakhs with verified land records and title clearance.'
    },
    '20-lakh': {
        slug: '20-lakh',
        maxPrice: 2000000,
        titleAmount: '20 Lakhs',
        displayBudget: '₹20 Lakhs',
        popularAreas: ['Pindra', 'Shivpur', 'Babatpur', 'Sarnath', 'Ring Road'],
        description: 'Explore budget-friendly plots for sale in Varanasi under ₹20 Lakhs. Ideal for residential construction and investment.'
    },
    '30-lakh': {
        slug: '30-lakh',
        maxPrice: 3000000,
        titleAmount: '30 Lakhs',
        displayBudget: '₹30 Lakhs',
        popularAreas: ['Shivpur', 'Paharia', 'Sarnath', 'Rohania', 'DLW Area'],
        description: 'Browse VDA approved and legal checked plots in Varanasi under ₹30 Lakhs. High growth investment locations.'
    },
    '50-lakh': {
        slug: '50-lakh',
        maxPrice: 5000000,
        titleAmount: '50 Lakhs',
        displayBudget: '₹50 Lakhs',
        popularAreas: ['Sigra Link Road', 'Lanka Extension', 'Mahmoorganj', 'Sunderpur', 'Tagore Town'],
        description: 'Discover prime residential plots in Varanasi under ₹50 Lakhs. VDA layout cleared with bank loan approval.'
    },
    '1-crore': {
        slug: '1-crore',
        maxPrice: 10000000,
        titleAmount: '1 Crore',
        displayBudget: '₹1 Crore',
        popularAreas: ['Sigra', 'Lanka', 'Mahmoorganj', 'Cantonment', 'Rath Yatra'],
        description: 'Premium luxury plots and land for sale in prime Varanasi localities under ₹1 Crore with clear titles.'
    }
}

export async function generateStaticParams() {
    return Object.keys(budgetConfig).map(b => ({ budget: b }))
}

export async function generateMetadata({ params }) {
    const data = budgetConfig[params.budget]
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
            canonical: `https://propertypass.in/plots-under-${params.budget}-varanasi`
        }
    }
}

export default function BudgetPlotsPage({ params }) {
    const data = budgetConfig[params.budget]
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
