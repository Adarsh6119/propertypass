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
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
    Building2, Shield, CheckCircle2, MapPin, Scale, HelpCircle,
    TrendingUp, Award, ArrowRight, ChevronRight, AlertTriangle
} from 'lucide-react';

export const revalidate = 3600; // ISR 1 hour

export async function generateMetadata() {
    const title = "Commercial Plot in Varanasi (2026): Highway & Prime Land for Sale | PropertyPass";
    const description = "Buy verified commercial plots in Varanasi along Babatpur Airport Highway, Ring Road, GT Road & Central Sigra/Lanka. Ideal for warehouses, hotels, showrooms & offices with 100% VDA & title clearance.";
    const pageUrl = "https://propertypass.in/commercial-plot-in-varanasi";

    return {
        title,
        description,
        keywords: [
            "commercial plot in varanasi",
            "commercial land for sale in varanasi",
            "babatpur airport commercial plot",
            "ring road commercial land varanasi",
            "vda commercial land varanasi",
            "warehouse land varanasi",
            "showroom plot varanasi highway"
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

export default async function CommercialPlotPage() {
    const initialProps = await getInitialProperties();
    // Filter commercial or high-value plots
    const commercialProps = initialProps.filter(p =>
        p.title?.toLowerCase().includes('commercial') ||
        p.description?.toLowerCase().includes('commercial') ||
        p.price >= 4000000
    );

    const pageUrl = "https://propertypass.in/commercial-plot-in-varanasi";

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Varanasi mein commercial plot ki circle rate aur market price kya hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Babatpur Airport Highway aur Ring Road par commercial plot ka price ₹3,500 se ₹8,000/sq.ft tak hai. Sigra aur Maldahiya jaise central commercial hubs mein price ₹12,000 se ₹25,000/sq.ft tak hai."
                }
            },
            {
                "@type": "Question",
                "name": "Commercial plot par building banane ke liye VDA se kya permissions chahiye?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Commercial construction ke liye VDA Commercial Building Map Approval, Section 143 Commercial Land Use Conversion, Fire NOC, Pollution Board NOC (industrial cases me), aur minimum 40-60 ft road width access mandatory hai."
                }
            },
            {
                "@type": "Question",
                "name": "Kya agricultural land ko commercial plot me convert karwaya ja sakta hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Haan, UP Revenue Code Section 143/80 ke tehat SDM Court se non-agricultural (Commercial) declaration lene ke baad aur VDA Masterplan 2031 commercial zone alignment ke sath commercial activity legal hoti hai."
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
                <section className="bg-gradient-to-br from-slate-900 via-green-950 to-slate-900 text-white py-16 px-4 sm:px-6 rounded-3xl container mx-auto max-w-6xl shadow-2xl relative overflow-hidden">
                    <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                <Building2 className="w-4 h-4 text-amber-400" /> High Yield Commercial Investments
                            </div>

                            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                                Commercial Plot in <span className="text-green-400">Varanasi</span> (2026 Prime Corridors)
                            </h1>

                            <p className="text-base sm:text-lg text-gray-300 font-medium leading-relaxed">
                                Prime commercial land & highway frontage plots in Varanasi. Ideal for hotels, warehouses, showrooms, corporate offices & retail enclaves along Babatpur Airport Expressway, Ring Road & GT Road.
                            </p>

                            <div className="grid grid-cols-3 gap-3 pt-2 text-xs sm:text-sm">
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Frontage Road</span>
                                    <span className="text-base font-extrabold text-green-400">40 to 120 Ft</span>
                                </div>
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Land Use</span>
                                    <span className="text-base font-extrabold text-emerald-400">143 Non-Agri Clear</span>
                                </div>
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">VDA Approval</span>
                                    <span className="text-base font-extrabold text-amber-400">Masterplan Clear</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <BuyerLeadForm localityName="Commercial Plot in Varanasi" variant="compact" />
                        </div>
                    </div>
                </section>

                {/* Live Property Grid */}
                <div className="container mx-auto px-4 max-w-6xl">
                    <LivePropertyGrid
                        localityName="Varanasi (Commercial Plots)"
                        initialProperties={commercialProps.length > 0 ? commercialProps : initialProps}
                        showHeading={true}
                    />
                    <StaticPropertyList properties={commercialProps.length > 0 ? commercialProps : initialProps} localityName="Varanasi (Commercial Plots)" />
                </div>

                {/* Commercial Corridors Table */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <div className="border-b border-gray-200 pb-4">
                        <Badge className="bg-green-100 text-green-800 mb-2">High ROI Corridors</Badge>
                        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                            Varanasi Commercial Hotspots & Land Valuation (2026 Status)
                        </h2>
                        <p className="text-gray-600 text-sm md:text-base mt-1">
                            Key commercial development belts for maximum capital appreciation and high rental yields.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-3xl border border-gray-200 shadow-sm bg-white">
                        <table className="w-full text-left border-collapse text-sm md:text-base">
                            <thead>
                                <tr className="bg-slate-900 text-white">
                                    <th className="p-4 font-bold">Commercial Zone</th>
                                    <th className="p-4 font-bold">Price Range (₹/sq.ft)</th>
                                    <th className="p-4 font-bold">Suitable Business Use Cases</th>
                                    <th className="p-4 font-bold">FSI / FAR Potential</th>
                                    <th className="p-4 font-bold">Rental Yield Est.</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 font-medium">
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Babatpur Airport Expressway</td>
                                    <td className="p-4 text-green-700 font-bold">₹3,500 – ₹6,500 / sq.ft</td>
                                    <td className="p-4 text-gray-700">Hotels, Resorts, Warehouses, Auto Showrooms</td>
                                    <td className="p-4 text-gray-600">FAR 2.0 to 2.5</td>
                                    <td className="p-4 text-emerald-600 font-extrabold">8.5% - 10.5% p.a.</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Ring Road Phase 1 & 2 Corridor</td>
                                    <td className="p-4 text-green-700 font-bold">₹4,000 – ₹7,500 / sq.ft</td>
                                    <td className="p-4 text-gray-700">Logistics Parks, Cold Storage, Commercial Hubs</td>
                                    <td className="p-4 text-gray-600">FAR 2.2 to 2.5</td>
                                    <td className="p-4 text-emerald-600 font-extrabold">9.0% - 11.0% p.a.</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">GT Road (Rohania / Rajatalab)</td>
                                    <td className="p-4 text-green-700 font-bold">₹2,800 – ₹5,200 / sq.ft</td>
                                    <td className="p-4 text-gray-700">Wholesale Markets, Factories, Transporter Depots</td>
                                    <td className="p-4 text-gray-600">FAR 1.8 to 2.2</td>
                                    <td className="p-4 text-emerald-600 font-extrabold">8.0% - 9.5% p.a.</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Sigra, Maldahiya & Cantt Central</td>
                                    <td className="p-4 text-green-700 font-bold">₹12,000 – ₹25,000 / sq.ft</td>
                                    <td className="p-4 text-gray-700">Corporate Offices, Shopping Malls, Hospitals</td>
                                    <td className="p-4 text-gray-600">FAR 2.5 to 3.0</td>
                                    <td className="p-4 text-emerald-600 font-extrabold">6.5% - 8.0% p.a.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Legal Due Diligence for Commercial Land */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <Card className="border border-gray-200 bg-white rounded-3xl p-6 md:p-10 shadow-sm space-y-6">
                        <div className="space-y-2">
                            <Badge className="bg-amber-100 text-amber-900">Legal Compliance</Badge>
                            <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                                Legal Due Diligence Checklist for Commercial Plots in Varanasi
                            </h2>
                            <p className="text-gray-600 text-sm md:text-base">
                                Commercial real estate investments require thorough verification to avoid VDA seals and municipal penalties.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 text-sm md:text-base text-gray-700 font-medium">
                            <div className="bg-slate-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                                <strong className="text-gray-900 block font-bold flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-600" /> 1. Section 143 Commercial Conversion
                                </strong>
                                Verify that the land has been formally declared non-agricultural commercial under UP Revenue Code Section 143/80 by the SDM court.
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                                <strong className="text-gray-900 block font-bold flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-600" /> 2. VDA Masterplan Commercial Zoning
                                </strong>
                                Confirm the plot is situated inside VDA Masterplan 2031 designated Commercial or Mixed-Use land zones with required road width (minimum 40 to 60 ft frontage).
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                                <strong className="text-gray-900 block font-bold flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-600" /> 3. Highway NHAI NOC & Access Permission
                                </strong>
                                For plots fronting National Highways (NH-2, Airport Expressway), check NHAI access NOC and setback regulations.
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-gray-200 space-y-2">
                                <strong className="text-gray-900 block font-bold flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-600" /> 4. Encumbrance & Bank Mortgage Clearance
                                </strong>
                                Download a 30-year Sub-Registrar Encumbrance Certificate (EC) to ensure zero bank liens or commercial litigation.
                            </div>
                        </div>
                    </Card>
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

                {/* Lead Form */}
                <section className="container mx-auto px-4 max-w-6xl">
                    <BuyerLeadForm localityName="Varanasi Commercial Plots" />
                </section>
            </div>

            <FloatingWhatsAppCTA />
            <Footer />
        </main>
    );
}
