import React from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import FAQSchema from '@/app/components/FAQSchema';
import PriceSection from '@/app/components/PriceSection';
import { localities } from '@/app/data/localities';
import { vdaLocalities } from '@/app/data/vda-localities';
import { getInitialProperties } from '@/app/data/properties-data';
import LivePropertyGrid from '@/app/components/LivePropertyGrid';
import StaticPropertyList from '@/app/components/StaticPropertyList';
import Link from 'next/link';
import { Shield, CheckCircle, Smartphone, MapPin } from 'lucide-react';
import BuyerLeadForm from '@/app/components/BuyerLeadForm';
import StickyLeadBar from '@/app/components/StickyLeadBar';
import FloatingWhatsAppCTA from '@/app/components/FloatingWhatsAppCTA';

export const revalidate = 3600; // ISR 1 hour

export async function generateMetadata() {
    const title = "Verified 2 BHK Flats & Plots Under 50 Lakh in Varanasi | PropertyPass";
    const description = "2 BHK under 50 lakh, plots under 20-30 lakh, affordable housing in Varanasi. 100% VDA verified, QR code safe, zero brokerage. Free verification for first 87 buyers.";
    const pageUrl = "https://propertypass.in/verified-properties-under-50-lakh-varanasi";

    return {
        title,
        description,
        keywords: ["2 bhk under 50 lakh in varanasi price", "plot under 20 lakh varanasi", "affordable housing in varanasi", "वाराणसी में 50 लाख से कम 2BHK"],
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

export default async function Under50LakhPropertiesPage() {
    const initialProperties = await getInitialProperties({ maxPrice: 5000000 });
    const propertyTypes = [
        { title: "2 BHK Under 50 Lakh", count: "12+ Verified Projects" },
        { title: "Plots Under 30 Lakh", count: "25+ Custom Sizes" },
        { title: "Ready to Move Under 60 Lakh", count: "8+ Gated Communities" },
        { title: "3 BHK Under 80 Lakh", count: "5+ Premium Enclaves" }
    ];

    const allLocalities = [...localities.map(l => ({ name: l.name, type: 'plot-verification', slug: l.slug })), ...Object.keys(vdaLocalities).map(k => ({ name: vdaLocalities[k].name, type: 'vda-approved-properties', slug: k }))];

    const topLocalities = allLocalities.slice(0, 8); // Display top 8 for UI grid

    return (
        <main className="bg-white min-h-screen font-sans selection:bg-orange-100 selection:text-orange-900">
            <Header />
            <StickyLeadBar />

            <div className="pt-20">
                {/* Hero Section */}
                <section className="relative bg-gradient-to-b from-green-50/50 via-white to-gray-50/20 pt-16 pb-14 px-4 sm:px-6 overflow-hidden">
                    <div className="container mx-auto max-w-6xl relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-7 space-y-6 text-left">
                                <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-xs font-bold">
                                    <Shield className="h-4 w-4" /> 100% Verified Deals
                                </div>

                                <h1 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight">
                                    Verified 2 BHK & Plots Under 50 Lakh in <span className="text-green-600">Varanasi</span>
                                </h1>

                                <p className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed">
                                    PropertyPass – 100% Legal Check | VDA & Khatauni Cleared | 0% Brokerage
                                </p>

                                <div className="grid grid-cols-2 gap-3 pt-2">
                                    <div className="p-3 bg-green-50 rounded-xl border border-green-100">
                                        <p className="text-xs font-bold text-green-800">Plots Under ₹30 Lakh</p>
                                        <p className="text-[10px] text-green-600">Babatpur, Shivpur, Ring Road</p>
                                    </div>
                                    <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                                        <p className="text-xs font-bold text-emerald-800">2 BHK Under ₹45 Lakh</p>
                                        <p className="text-[10px] text-emerald-600">Paharia, Sarnath, Pindra</p>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <BuyerLeadForm localityName="Varanasi (Under 50 Lakh)" variant="compact" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Price Section directly integrated */}
                <PriceSection localityName="Varanasi" />

                {/* Live Admin Verified Properties Grid (Under 50 Lakh) */}
                <LivePropertyGrid maxPrice={5000000} localityName="Varanasi (Under 50 Lakh)" initialProperties={initialProperties} />
                <StaticPropertyList properties={initialProperties} localityName="Varanasi (Under 50 Lakh)" />

                {/* Locality Grid */}
                <section className="py-20 bg-gray-50 border-t border-slate-100">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Top Locations for Under 50 Lakh Properties</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto font-medium">Explore hand-picked, verified neighborhoods across Varanasi that offer the best value for your investment.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {topLocalities.map((loc, idx) => (
                                <Link key={idx} href={`/${loc.type}/${loc.slug}`} className="bg-white p-6 rounded-2xl border border-gray-100 hover:border-green-300 shadow-sm hover:shadow-xl transition-all group flex flex-col gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-green-600">{loc.name}</h3>
                                    </div>
                                    <p className="text-sm text-gray-500 font-medium">2 BHK & Plots Under 60 Lakh → Verified Listings</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Under 50 Lakh is Smart in 2026 */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <div className="bg-orange-50 rounded-[3rem] p-10 md:p-16 border border-orange-100">
                            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8 tracking-tight">Why Buying Under 50 Lakh is a Smart Move</h2>

                            <div className="grid md:grid-cols-2 gap-12">
                                <div className="space-y-6 text-gray-700 text-lg leading-relaxed font-medium">
                                    <p>With massive infrastructure growth around the Ring Road and Airport, properties in the 30-50 Lakh bracket are seeing the highest appreciation rates (up to 18% YoY). These represent the sweet spot for both end-users and investors.</p>
                                    <p>However, this high demand has led to a surge in unverified layouts. <strong className="text-orange-700">PropertyPass ensures ZERO RISK</strong> by personally verifying all VDA approvals, Khatauni history, and RERA registrations before you pay any advance.</p>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        "100% Document Verification",
                                        "Zero Hidden Builder Fees",
                                        "Direct QR Code Property History",
                                        "Legal Advice if Issues Found"
                                    ].map((point, idx) => (
                                        <div key={idx} className="flex items-center gap-3 bg-white p-4 rounded-xl border border-orange-100 shadow-sm">
                                            <CheckCircle className="text-green-600 w-6 h-6 flex-shrink-0" />
                                            <span className="font-bold text-gray-800">{point}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Lead Form */}
                <BuyerLeadForm localityName="Varanasi" />

                {/* FAQ Schema Section */}
                <FAQSchema
                    faqs={[
                        { q: "2 bhk under 50 lakh in varanasi price kya hai 2026 mein?", a: "The price for a 2 BHK in verified localities ranges from ₹35 Lakh to ₹50 Lakh depending on how close it is to major landmarks like Lanka or the Airport." },
                        { q: "Plot under 20 lakh varanasi kahan best rehega?", a: "For plots under 20 Lakh, areas like Babatpur, Rohania, and the outer Ring Road provide the best legally verified options with high growth potential." },
                        { q: "वाराणसी में 50 लाख से कम 2BHK कहाँ मिलेगा?", a: "सिगरा, लंका, और पहड़िया जैसे क्षेत्रों में कुछ 100% वेरीफाइड 2BHK प्रोजेक्ट्स उपलब्ध हैं, जिन्हें PropertyPass के QR कोड से जाँचा जा सकता है।" },
                        { q: "Can I get affordable housing in Varanasi with VDA approval?", a: "Yes, many new builder projects under 50 Lakh are entirely VDA approved and RERA registered. We cross-verify these documents to guarantee your safety." }
                    ]}
                    localityName="Varanasi Properties Under 50 Lakh"
                />

                <FloatingWhatsAppCTA />
            </div>

            <Footer />
        </main>
    )
}
