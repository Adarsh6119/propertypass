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
    Shield, CheckCircle2, MapPin, Scale, HelpCircle,
    Award, ArrowRight, ChevronRight, AlertTriangle, ExternalLink
} from 'lucide-react';

export const revalidate = 3600; // ISR 1 hour

export async function generateMetadata() {
    const title = "VDA Approved Plot in Varanasi 2026: 100% Legal & Verified Layouts | PropertyPass";
    const description = "Find verified VDA approved plots in Varanasi with official VDA approval numbers. Safe plots in Pindra, Shivpur, Sarnath, Babatpur & Ring Road with zero risk of demolition.";
    const pageUrl = "https://propertypass.in/vda-approved-plot-in-varanasi";

    return {
        title,
        description,
        keywords: [
            "VDA approved plot in varanasi",
            "vda approved layout plots varanasi",
            "vda approved land for sale varanasi",
            "check vda approval online varanasi",
            "vda approved housing schemes 2026",
            "vda approved plots in babatpur",
            "vda approved plots in shivpur"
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

export default async function VDAApprovedPlotPage() {
    const initialProps = await getInitialProperties();
    // Filter properties with VDA approval or verified status
    const vdaProps = initialProps.filter(p => p.vda_approval_number || p.verification_status === 'verified');

    const pageUrl = "https://propertypass.in/vda-approved-plot-in-varanasi";

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "VDA Approved Plot aur Unapproved Plot me kya fark hota hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "VDA Approved Plot Varanasi Development Authority se Masterplan 2031 aligned hota hai aur ispar bank loans milte hain aur 0% demolition risk hota hai. Unapproved plot illegal colony category me aata hai jise VDA kisi bhi vaqt seal ya demolish kar sakti hai."
                }
            },
            {
                "@type": "Question",
                "name": "Plot ka VDA Approval Number online kaise check karein?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "VDA Portal (vdapms.in) ya VDA Masterplan 2031 map par VDA Approval Letter Number & Layout Plan Map Number daalkar authenticity cross-verify kar sakte hain."
                }
            },
            {
                "@type": "Question",
                "name": "Kya VDA approved plot par SBI/HDFC bank loan aasaani se milta hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Haan, VDA approved plots par SBI, HDFC, ICICI, PNB aur Bank of Baroda 70-80% tak land/plot purchase loan hassle-free approve karte hain."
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
                <section className="bg-gradient-to-br from-green-950 via-gray-900 to-slate-900 text-white py-16 px-4 sm:px-6 rounded-3xl container mx-auto max-w-6xl shadow-2xl relative overflow-hidden">
                    <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-300 border border-green-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                <Award className="w-4 h-4 text-green-400" /> 100% VDA Approved Layouts
                            </div>

                            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                                VDA Approved Plot in <span className="text-green-400">Varanasi</span> (Zero Demolition Risk)
                            </h1>

                            <p className="text-base sm:text-lg text-gray-300 font-medium leading-relaxed">
                                Buy 100% legal, VDA-cleared residential & commercial plots in Varanasi with official VDA Approval Letter Numbers. Guaranteed bank loan eligibility, wide metalled roads & VDA Masterplan 2031 alignment.
                            </p>

                            <div className="grid grid-cols-3 gap-3 pt-2 text-xs sm:text-sm">
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">VDA Status</span>
                                    <span className="text-base font-extrabold text-green-400">100% Approved</span>
                                </div>
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Demolition Risk</span>
                                    <span className="text-base font-extrabold text-emerald-400">0% Absolute Safe</span>
                                </div>
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Bank Loans</span>
                                    <span className="text-base font-extrabold text-amber-400">SBI / HDFC Ready</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <BuyerLeadForm localityName="VDA Approved Plot in Varanasi" variant="compact" />
                        </div>
                    </div>
                </section>

                {/* Live Property Grid featuring VDA Approved Plots */}
                <div className="container mx-auto px-4 max-w-6xl">
                    <LivePropertyGrid
                        localityName="Varanasi (VDA Approved Plots)"
                        initialProperties={vdaProps.length > 0 ? vdaProps : initialProps}
                        showHeading={true}
                    />
                    <StaticPropertyList properties={vdaProps.length > 0 ? vdaProps : initialProps} localityName="Varanasi (VDA Approved Plots)" />
                </div>

                {/* VDA Approved vs Unapproved Risk Comparison Matrix */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <div className="border-b border-gray-200 pb-4">
                        <Badge className="bg-green-100 text-green-800 mb-2">Legal Comparison</Badge>
                        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                            VDA Approved vs. Unapproved Colony Plot: Risk Matrix
                        </h2>
                        <p className="text-gray-600 text-sm md:text-base mt-1">
                            Why buying an unapproved illegal plot in Varanasi can result in complete financial loss.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-3xl border border-gray-200 shadow-sm bg-white">
                        <table className="w-full text-left border-collapse text-sm md:text-base">
                            <thead>
                                <tr className="bg-slate-900 text-white">
                                    <th className="p-4 font-bold">Feature / Parameter</th>
                                    <th className="p-4 font-bold text-green-400">VDA Approved Plot ✅</th>
                                    <th className="p-4 font-bold text-red-400">Unapproved Colony Plot ❌</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 font-medium">
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">VDA Demolition & Sealing Risk</td>
                                    <td className="p-4 text-green-700 font-bold">0% Risk (Legally Protected)</td>
                                    <td className="p-4 text-red-600 font-bold">High Risk (VDA Demolition Notices)</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Nationalized Bank Loan Approval</td>
                                    <td className="p-4 text-green-700 font-bold">Easy Approval (SBI, HDFC, ICICI, PNB)</td>
                                    <td className="p-4 text-red-600 font-bold">Strictly Rejected by Banks</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Building Map Approval (VDA Map)</td>
                                    <td className="p-4 text-green-700 font-bold">Instant Online Approval via VDA</td>
                                    <td className="p-4 text-red-600 font-bold">Map Clearance Denied</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Road Width & Sewer Infrastructure</td>
                                    <td className="p-4 text-gray-700">30–60 ft Metalled Roads + Drainage</td>
                                    <td className="p-4 text-red-600 font-bold">Narrow 15–20 ft Roads, No Sewerage</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Resale Liquidity & Value Growth</td>
                                    <td className="p-4 text-emerald-600 font-extrabold">High Resale Demand (Fast Liquidity)</td>
                                    <td className="p-4 text-gray-500">Stagnant Price & Hard to Resell</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* How to Online Verify VDA Approval Number */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <Card className="border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 md:p-10 shadow-sm space-y-4">
                        <Badge className="bg-green-600 text-white">Verification Guide</Badge>
                        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                            How to Verify VDA Approval Number Online (Varanasi)
                        </h2>
                        <ol className="list-decimal list-inside space-y-2 text-sm md:text-base text-gray-800 font-medium">
                            <td>Ask the seller/developer for their official <strong>VDA Layout Sanction Letter Number</strong> (e.g., VDA/2026/0474).</td>
                            <td>Visit the official VDA portal or check the Masterplan 2031 map layer on <a href="https://vdapms.in" target="_blank" rel="noopener noreferrer" className="text-green-800 underline font-bold">vdapms.in</a>.</td>
                            <td>Verify that the plot layout matches the approved blueprint dimensions and road setback regulations.</td>
                            <td>Cross-check that the developer has paid all VDA Development Charges (विकास शुल्क).</td>
                        </ol>
                        <div className="pt-2 flex items-center gap-3">
                            <Link href="/varanasi-property-verification" className="bg-green-700 hover:bg-green-800 text-white font-bold px-6 py-3 rounded-xl text-sm transition-all">
                                Request Free VDA Verification Check →
                            </Link>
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
                    <BuyerLeadForm localityName="VDA Approved Plots Varanasi" />
                </section>
            </div>

            <FloatingWhatsAppCTA />
            <Footer />
        </main>
    );
}
