import React from 'react';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import LivePropertyGrid from '@/app/components/LivePropertyGrid';
import StaticPropertyList from '@/app/components/StaticPropertyList';
import BuyerLeadForm from '@/app/components/BuyerLeadForm';
import StickyLeadBar from '@/app/components/StickyLeadBar';
import FloatingWhatsAppCTA from '@/app/components/FloatingWhatsAppCTA';
import { getInitialProperties } from '@/app/data/properties-data';
import { localities } from '@/app/data/localities';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
    Shield, CheckCircle2, MapPin, Building2, Home, ArrowRight,
    IndianRupee, Scale, FileText, ChevronRight, HelpCircle, Award, Sparkles, Star
} from 'lucide-react';

// Growth rating in the corridor table, drawn with icons.
function Stars({ count }) {
    return (
        <span className="inline-flex items-center gap-0.5 align-middle" role="img" aria-label={`${count} out of 5 stars`}>
            {Array.from({ length: count }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            ))}
        </span>
    );
}

export const revalidate = 3600; // ISR 1 hour

export async function generateMetadata() {
    const title = "Residential Plot in Varanasi (2026): Verified Plots for Sale & Price List | PropertyPass";
    const description = "Explore 100% verified residential plots for sale in Varanasi (Sigra, Lanka, Shivpur, Babatpur, Rohania, Sarnath, Pindra). Check VDA approvals, circle rates & direct seller listings with zero brokerage.";
    const pageUrl = "https://propertypass.in/residential-plot-in-varanasi";

    return {
        title,
        description,
        keywords: [
            "residential plot in varanasi",
            "residential plots for sale in varanasi",
            "buy residential plot in varanasi",
            "residential land varanasi price 2026",
            "vda approved residential plots varanasi",
            "plots in babatpur varanasi",
            "plots in shivpur varanasi",
            "plots in rohania varanasi"
        ],
        robots: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
        },
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            title,
            description,
            url: pageUrl,
            siteName: "PropertyPass",
            locale: "en_IN",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
    };
}

export default async function ResidentialPlotPage() {
    const initialProps = await getInitialProperties();
    const residentialProps = initialProps.filter(p => p.property_type === 'plot' || !p.property_type);

    const topLocalities = localities.slice(0, 8);

    const pageUrl = "https://propertypass.in/residential-plot-in-varanasi";

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Varanasi mein residential plot ka price kitna hai 2026 mein?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Varanasi mein residential plots ki rate ₹1,500/sq.ft se lekar ₹6,500/sq.ft tak hai. Outskirts jaise Babatpur aur Pindra mein plots ₹15 Lakh se ₹25 Lakh ke range mein milte hain, jabki Shivpur aur Sigra mein ₹35 Lakh se ₹80 Lakh tak."
                }
            },
            {
                "@type": "Question",
                "name": "Residential plot kharidne se pehle kaun se legal documents check karne chahiye?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Sub-Registrar 13-30 saal ki Sale Deed chain, UP Bhulekh Khatauni (143 Land Conversion Certificate), Encumbrance Certificate (EC), aur VDA Masterplan 2031 Approved Layout certificate check karna compulsory hai."
                }
            },
            {
                "@type": "Question",
                "name": "Kya Varanasi mein residential plot par bank home loan milta hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Haan, agar plot VDA Approved layout mein hai aur land 143 non-agricultural converted hai, to SBI, HDFC, ICICI aur PNB jaise banks 70-80% tak plot loan / construction loan approve karte hain."
                }
            }
        ]
    };

    return (
        <main className="bg-slate-50 min-h-screen font-sans selection:bg-green-100 selection:text-green-900">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <Header />
            <StickyLeadBar />

            <div className="pt-24 pb-20 space-y-16">
                {/* Hero Section */}
                <section className="bg-gradient-to-br from-gray-900 via-green-950 to-slate-900 text-white py-16 px-4 sm:px-6 rounded-3xl container mx-auto max-w-6xl shadow-2xl relative overflow-hidden">
                    <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-300 border border-green-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                <Shield className="w-4 h-4 text-green-400" /> 100% Legal Title Clearance Guaranteed
                            </div>

                            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                                Residential Plot in <span className="text-green-400">Varanasi</span> (2026 Verified Listings)
                            </h1>

                            <p className="text-base sm:text-lg text-gray-300 font-medium leading-relaxed">
                                Find 100% legally clear residential plots for sale across prime enclaves in Varanasi. Complete VDA approval check, Khatauni history, 0% brokerage, and direct developer & owner prices.
                            </p>

                            <div className="grid grid-cols-3 gap-3 pt-2 text-xs sm:text-sm">
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Starting Budget</span>
                                    <span className="text-base font-extrabold text-green-400">₹12 Lakh+</span>
                                </div>
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">VDA Approval</span>
                                    <span className="text-base font-extrabold text-emerald-400">Verified Layouts</span>
                                </div>
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Bank Loans</span>
                                    <span className="text-base font-extrabold text-amber-400">80% Approved</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <BuyerLeadForm localityName="Residential Plot in Varanasi" variant="compact" />
                        </div>
                    </div>
                </section>

                <div className="container mx-auto px-4 max-w-6xl">
                    <StaticPropertyList properties={residentialProps} localityName="Varanasi (Residential Plots)" />
                </div>

                {/* Top Residential Hotspots Table */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <div className="border-b border-gray-200 pb-4">
                        <Badge className="bg-green-100 text-green-800 mb-2">Area Insights</Badge>
                        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                            Top Localities for Residential Plots in Varanasi (2026 Benchmark Rates)
                        </h2>
                        <p className="text-gray-600 text-sm md:text-base mt-1">
                            Compare average plot prices, highway connectivity, and growth potential across major Varanasi residential corridors.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-3xl border border-gray-200 shadow-sm bg-white">
                        <table className="w-full text-left border-collapse text-sm md:text-base">
                            <thead>
                                <tr className="bg-slate-900 text-white">
                                    <th className="p-4 font-bold">Locality / Zone</th>
                                    <th className="p-4 font-bold">Est. Plot Price (₹/sq.ft)</th>
                                    <th className="p-4 font-bold">Key Connectivity</th>
                                    <th className="p-4 font-bold">VDA Approved Status</th>
                                    <th className="p-4 font-bold">Appreciation Rating</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 font-medium">
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Babatpur Airport Highway</td>
                                    <td className="p-4 text-green-700 font-bold">₹1,800 – ₹3,200 / sq.ft</td>
                                    <td className="p-4 text-gray-600">4-Lane Highway & Int’l Airport</td>
                                    <td className="p-4"><Badge className="bg-green-100 text-green-800">High VDA Coverage</Badge></td>
                                    <td className="p-4 text-emerald-600 font-extrabold"><Stars count={5} /> (18% YoY)</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Shivpur & Ring Road Phase 1</td>
                                    <td className="p-4 text-green-700 font-bold">₹2,800 – ₹4,500 / sq.m</td>
                                    <td className="p-4 text-gray-600">Jaunpur Highway & Ring Road</td>
                                    <td className="p-4"><Badge className="bg-green-100 text-green-800">Approved Enclaves</Badge></td>
                                    <td className="p-4 text-emerald-600 font-extrabold"><Stars count={5} /> (15% YoY)</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Pindra & Airport Expansion Hub</td>
                                    <td className="p-4 text-green-700 font-bold">₹1,200 – ₹2,200 / sq.ft</td>
                                    <td className="p-4 text-gray-600">Upcoming Logistics Belt</td>
                                    <td className="p-4"><Badge className="bg-emerald-100 text-emerald-800">VDA Approved Layouts</Badge></td>
                                    <td className="p-4 text-emerald-600 font-extrabold"><Stars count={4} /> (16% YoY)</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Rohania & Rajatalab Belt</td>
                                    <td className="p-4 text-green-700 font-bold">₹1,400 – ₹2,800 / sq.ft</td>
                                    <td className="p-4 text-gray-600">NH-2 GT Road Corridor</td>
                                    <td className="p-4"><Badge className="bg-blue-100 text-blue-800">Private Freehold & VDA</Badge></td>
                                    <td className="p-4 text-emerald-600 font-extrabold"><Stars count={4} /> (14% YoY)</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Sigra & Mahmoorganj Enclaves</td>
                                    <td className="p-4 text-green-700 font-bold">₹4,500 – ₹8,500 / sq.ft</td>
                                    <td className="p-4 text-gray-600">Central Varanasi Hub</td>
                                    <td className="p-4"><Badge className="bg-red-100 text-red-800">High Land Value</Badge></td>
                                    <td className="p-4 text-emerald-600 font-extrabold"><Stars count={5} /> (Premium)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* 5-Step Buyer's Checklist */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <Card className="border border-gray-200 bg-white rounded-3xl p-6 md:p-10 shadow-sm space-y-6">
                        <div className="space-y-2">
                            <Badge className="bg-green-100 text-green-800">Buying Guide</Badge>
                            <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                                5 Legal Steps Before Buying a Residential Plot in Varanasi
                            </h2>
                            <p className="text-gray-600 text-sm md:text-base">
                                Avoid land scams and unapproved colonies by following PropertyPass’s strict verification checklist.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 text-sm md:text-base text-gray-700 font-medium">
                            <div className="bg-slate-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                                <strong className="text-gray-900 block font-bold flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-600" /> 1. Verify VDA Masterplan 2031 Land-Use
                                </strong>
                                Ensure the plot falls under designated "Residential Use Zone" and is not marked under Green Belt, Agricultural, or River Floodplain buffer zones.
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                                <strong className="text-gray-900 block font-bold flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-600" /> 2. Check Section 143/80 Land Conversion
                                </strong>
                                If buying agricultural land, verify that formal non-agricultural (Abadi) conversion under UP Revenue Code Section 143 has been executed by the Sub-Divisional Magistrate (SDM).
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                                <strong className="text-gray-900 block font-bold flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-600" /> 3. Check 13-30 Year Khatauni & Title Chain
                                </strong>
                                Inspect mother sale deeds to confirm the seller is the sole rightful owner with zero dispute or family partition litigation.
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                                <strong className="text-gray-900 block font-bold flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-600" /> 4. Encumbrance Certificate (EC) Verification
                                </strong>
                                Obtain an EC from the Sub-Registrar Office to confirm the plot is not mortgaged to any bank or financial institution.
                            </div>
                        </div>

                        <div className="bg-green-50 p-4 rounded-2xl border border-green-200 flex flex-col md:flex-row items-center justify-between gap-4">
                            <span className="text-sm text-green-950 font-bold">
                                Want our legal team to verify your plot’s documents for FREE?
                            </span>
                            <Link href="/varanasi-property-verification" className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all flex-shrink-0">
                                Get Free Legal Report →
                            </Link>
                        </div>
                    </Card>
                </section>

                {/* Localities Quick Grid */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900">Explore Residential Plots by Locality</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {topLocalities.map((loc) => (
                            <Link
                                key={loc.slug}
                                href={`/plot-verification/${loc.slug}`}
                                className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-green-500 shadow-sm hover:shadow-md transition-all group flex items-center justify-between"
                            >
                                <span className="font-bold text-gray-800 text-sm group-hover:text-green-600 truncate">{loc.name}</span>
                                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 flex-shrink-0" />
                            </Link>
                        ))}
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <div className="bg-white rounded-3xl p-6 md:p-10 border border-gray-200 shadow-sm space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <HelpCircle className="w-6 h-6 text-green-600" /> Frequently Asked Questions (FAQs)
                        </h2>
                        <div className="space-y-4">
                            {faqSchema.mainEntity.map((faq, i) => (
                                <div key={i} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                                    <h3 className="font-bold text-gray-900 text-base">{faq.name}</h3>
                                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{faq.acceptedAnswer.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Form */}
                <section className="container mx-auto px-4 max-w-6xl">
                    <BuyerLeadForm localityName="Varanasi Residential Plots" />
                </section>
            </div>

            <FloatingWhatsAppCTA />
            <Footer />
        </main>
    );
}
