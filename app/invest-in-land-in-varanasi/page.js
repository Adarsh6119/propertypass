import React from 'react';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import LivePropertyGrid from '@/app/components/LivePropertyGrid';
import StaticPropertyList from '@/app/components/StaticPropertyList';
import StickyLeadBar from '@/app/components/StickyLeadBar';
import FloatingWhatsAppCTA from '@/app/components/FloatingWhatsAppCTA';
import OutstationInvestorForm from '@/app/components/OutstationInvestorForm';
import { getInitialProperties } from '@/app/data/properties-data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
    Shield, CheckCircle2, MapPin, Scale, HelpCircle,
    Award, ArrowRight, ChevronRight, AlertTriangle, ExternalLink,
    FileCheck, Building2, Phone, MessageCircle, Clock, Map, Check,
    Globe, FileText, Compass, Eye, Landmark, Lock, Gavel, Search, Sparkles,
    CheckSquare, ShieldCheck, AlertCircle
} from 'lucide-react';

export const revalidate = 3600; // ISR 1 hour — DO NOT use force-static here, it breaks async DB fetching

export async function generateMetadata() {
    const title = "Investing in Land in Varanasi | Guide for Outstation & Non-Resident Buyers";
    const description = "Complete legal due diligence & land investment guide for investors living outside Varanasi. Learn title verification, 30-year ownership chain, 143 conversion, VDA masterplan 2031 & remote registry.";
    const pageUrl = "https://propertypass.in/invest-in-land-in-varanasi";

    return {
        title,
        description,
        keywords: [
            "invest in land in varanasi",
            "varanasi land investment guide outstation investors",
            "outside varanasi buyer buy land varanasi",
            "buy 2 bigha 5 bigha land varanasi",
            "title verification land varanasi",
            "section 143 land conversion varanasi",
            "vda master plan 2031 land check",
            "remote property due diligence varanasi"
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
            type: "article",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
    };
}

export default async function InvestInLandVaranasiPage() {
    const initialProps = await getInitialProperties();
    const pageUrl = "https://propertypass.in/invest-in-land-in-varanasi";

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Investing in Land in Varanasi: Complete Guide for Outstation Investors",
        "description": "Comprehensive legal due diligence, title verification, Section 143 conversion, and remote registry roadmap for buyers living outside Varanasi.",
        "author": {
            "@type": "Organization",
            "name": "PropertyPass Varanasi"
        },
        "publisher": {
            "@type": "Organization",
            "name": "PropertyPass",
            "logo": {
                "@type": "ImageObject",
                "url": "https://propertypass.in/icon.png"
            }
        },
        "mainEntityOfPage": pageUrl,
        "datePublished": "2026-01-15",
        "dateModified": "2026-09-19"
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Can an investor living outside Varanasi buy land without traveling multiple times?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. PropertyPass handles end-to-end remote due diligence — including 30-year lawyer title search, Khasra-Khatauni verification, VDA masterplan alignment, and high-definition video site surveys. You only need to visit once for final registry execution at the Sub-Registrar office, or you can register via a legally authorized Power of Attorney (PoA)."
                }
            },
            {
                "@type": "Question",
                "name": "How much area is 1 Bigha in Varanasi?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "In Varanasi (Purvanchal region of UP), 1 Pakka Bigha equals 27,225 sq.ft (approx 2,530 sq.meters or 20 Biswa). 1 Biswa equals 1,361.25 sq.ft. Always verify whether a local plot listing is quoted in Pakka Bigha or Kachha Bigha before finalizing financial calculations."
                }
            },
            {
                "@type": "Question",
                "name": "What is Section 143 (Section 80 UP Revenue Code) land conversion?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Section 143 (now Section 80 under the UP Revenue Code 2006) is the official court order issued by the Sub-Divisional Magistrate (SDM) converting agricultural land (Krishi) into non-agricultural use (Abadi / Commercial). Without Section 143 conversion, constructing commercial complexes, housing layouts, or factories on agricultural land is illegal and subject to VDA penalties."
                }
            },
            {
                "@type": "Question",
                "name": "How do you check if land in Varanasi has hidden litigation or stay orders?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We perform a 3-tier legal audit: 1) Searching civil court records at Varanasi District Court, 2) Checking online revenue litigation portals (RCCMS UP), and 3) Inspecting the Sub-Registrar index registers for recorded stay notices or bank encumbrances over the last 12-30 years."
                }
            },
            {
                "@type": "Question",
                "name": "What is the difference between VDA Master Plan zoning and municipal boundary?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Municipal boundary (Nagar Nigam) determines civic utilities (water, sewer, property tax), whereas the VDA Master Plan 2031 controls land usage (Residential, Commercial, Green Belt, Industrial). A plot outside Nagar Nigam can still fall under VDA Master Plan jurisdiction, making VDA layout clearance obligatory for construction."
                }
            },
            {
                "@type": "Question",
                "name": "How does PropertyPass protect outstation investors against land encroachment?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We conduct precise DGPS boundary demarcation during due diligence, verify revenue boundary pillars (Medh), assist with immediate boundary wall construction upon registry, and provide periodic local physical site inspection updates."
                }
            }
        ]
    };

    return (
        <main className="bg-slate-50 min-h-screen font-sans selection:bg-green-100 selection:text-green-900">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <Header />
            <StickyLeadBar />

            {/* Content wrapper with generous top padding to ensure Header does not overlap */}
            <div className="pt-28 sm:pt-36 pb-20 space-y-16">

                {/* HERO SECTION */}
                <section className="bg-gradient-to-br from-slate-950 via-gray-900 to-green-950 text-white py-16 px-4 sm:px-6 rounded-3xl container mx-auto max-w-6xl shadow-2xl relative overflow-hidden">
                    <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-300 border border-green-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                                <Globe className="w-4 h-4 text-green-400" /> Outstation &amp; Non-Resident Investor Advisory
                            </div>

                            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                                Investing in Land in <span className="text-green-400">Varanasi</span>
                            </h1>

                            <p className="text-lg sm:text-xl text-green-200 font-semibold leading-snug">
                                Complete Legal &amp; Evaluation Guide for Investors Living Outside Varanasi (Domestic &amp; NRIs)
                            </p>

                            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                                Purchasing 2 to 20+ Bigha land in Varanasi when you reside in another city requires a rigorous remote due diligence framework. Learn how to verify 30-year ownership chains, Khasra-Khatauni records, VDA Master Plan 2031 alignments, Section 143 land conversions, and execute safe land purchases with local ground representation.
                            </p>

                            {/* Trust metrics */}
                            <div className="grid grid-cols-3 gap-3 pt-2 text-xs">
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Land Scale</span>
                                    <span className="text-base font-extrabold text-green-400">2 – 20+ Bigha</span>
                                </div>
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Title Audit</span>
                                    <span className="text-base font-extrabold text-emerald-400">30-Yr Lawyer Search</span>
                                </div>
                                <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
                                    <span className="text-gray-400 block text-[10px] uppercase font-bold">Remote Execution</span>
                                    <span className="text-base font-extrabold text-amber-400">100% Digital Proof</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <OutstationInvestorForm />
                        </div>
                    </div>
                </section>

                {/* WHY VARANASI IS A PRIME LAND INVESTMENT DESTINATION */}
                <section className="container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-sm space-y-6">
                        <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                            <Compass className="w-4 h-4" /> Strategic Growth Drivers 2026
                        </div>

                        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                            Why Investors Living Outside Varanasi Are Buying Land Here
                        </h2>

                        <div className="prose prose-slate max-w-none text-gray-700 leading-relaxed text-base md:text-lg space-y-4">
                            <p>
                                Varanasi has transformed into one of Northern India&apos;s most dynamic infrastructure hubs. Driven by the <strong>Babatpur International Airport Expansion</strong>, the <strong>Varanasi Ring Road Phase 1 &amp; 2 networks</strong>, multi-modal logistics parks, and massive tourism inflows (exceeding 8 crore annual visitors), large land parcels are delivering strong capital appreciation.
                            </p>
                            <p>
                                For investors residing outside Varanasi — whether in another state or abroad — purchasing large acreage presents a compelling high-growth opportunity. However, distance makes remote buyers vulnerable to local land brokers selling agricultural plots without clear titles or Section 143 conversion. A bulletproof legal evaluation framework is essential.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-6 pt-4">
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
                                <Landmark className="w-8 h-8 text-green-600" />
                                <h3 className="font-extrabold text-gray-900 text-base">Infrastructure Acceleration</h3>
                                <p className="text-xs text-gray-600">6-lane Ring Road corridors connecting NH-19, NH-56, and Babatpur airport driving 15-25% annual land value gains.</p>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
                                <Building2 className="w-8 h-8 text-blue-600" />
                                <h3 className="font-extrabold text-gray-900 text-base">Commercial &amp; Hospitality Surge</h3>
                                <p className="text-xs text-gray-600">High demand for 2–20 Bigha land parcels for resorts, hotels, warehousing, and plotted township projects.</p>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
                                <Shield className="w-8 h-8 text-emerald-600" />
                                <h3 className="font-extrabold text-gray-900 text-base">Legal Transparency Shift</h3>
                                <p className="text-xs text-gray-600">Digitization of UP Bhulekh revenue records and IGRSUP registry archives enables remote legal due diligence before placing tokens.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* THE 14-POINT LEGAL DUE DILIGENCE CHECKLIST FOR OUTSTATION BUYERS */}
                <section className="container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="text-center space-y-3">
                        <Badge className="bg-green-100 text-green-800 font-bold px-4 py-1">Deep-Dive Evaluation Framework</Badge>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                            How to Evaluate Land in Varanasi (14-Point Remote Checklist)
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
                            Detailed legal and physical checks every investor living outside Varanasi must conduct before making any financial commitment.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">

                        {/* Point 1: Title Verification */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center font-black">1</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Title Verification &amp; Seller Credentials</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Inspect the original registered sale deed (Bainama). Verify that the seller&apos;s identity matches government Aadhaar, PAN, and Tehsil revenue entries. If the land belongs to multiple family co-owners, all legal co-owners must sign the sale deed or execute an irrevocable, registered Power of Attorney (PoA).
                            </p>
                        </Card>

                        {/* Point 2: Ownership Chain */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-black">2</div>
                                <h3 className="text-lg font-extrabold text-gray-900">30-Year Ownership Chain (Virasat &amp; Ancestral Deeds)</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Trace the chain of title for at least 30 years in Sub-Registrar archives. Verify ancestral succession (Virasat) entries in Khatauni records to guarantee that no undisclosed heirs, omitted siblings, or minor family members can file inheritance claims after your purchase.
                            </p>
                        </Card>

                        {/* Point 3: Mutation */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black">3</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Mutation (Namantaran) Audit</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Having a registered sale deed is not enough. The seller&apos;s name must be formally mutated in the live UP Bhulekh Khatauni revenue register. Sellers whose names are un-mutated in revenue records cannot transfer clear title.
                            </p>
                        </Card>

                        {/* Point 4: Khasra / Khatauni */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-black">4</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Khasra &amp; Khatauni Fractional Share Audit</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Examine specific Khasra numbers, total parcel area (Hectares/Bigha), and exact fractional share (Ansh-nirdharan). Confirm the parcel is not classified as Gram Sabha, Pond (Talab), Pokhari, Usar, Banjar, or Ceiling Surplus land.
                            </p>
                        </Card>

                        {/* Point 5: Land-Use Status */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-black">5</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Land-Use Status (Krishi vs. Abadi vs. Commercial)</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Determine whether the land is currently recorded as Agricultural (Krishi), Abadi (Non-agricultural residential), or Industrial in revenue records. Land use dictates stamp duty, construction eligibility, and conversion requirements.
                            </p>
                        </Card>

                        {/* Point 6: VDA Master Plan 2031 */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-black">6</div>
                                <h3 className="text-lg font-extrabold text-gray-900">VDA Master Plan 2031 Zoning Alignment</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Overlay plot DGPS coordinates onto the Varanasi Development Authority Master Plan 2031 map. Rule out Green Belt reservation, proposed highway widening lines (100ft, 150ft, 200ft), railway freight corridors, or CRZ riverfront restrictions.
                            </p>
                        </Card>

                        {/* Point 7: Road Access & Width */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-black">7</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Road Access &amp; Passage Width (Chakroad vs. Private)</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Verify whether the approach road is an official government revenue Chakroad or private passage. Confirm physical width on-ground (e.g., 30ft vs 60ft) and ensure legal right-of-way (RoW) is recorded in Tehsil maps.
                            </p>
                        </Card>

                        {/* Point 8: Section 143 Conversion */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center font-black">8</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Section 143 (UP Revenue Code Sec 80) Conversion</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                When buying agricultural land for non-agricultural development (resorts, hotels, housing, warehouses), verify if Section 143 SDM land-use conversion order is already issued or budget for the SDM court process.
                            </p>
                        </Card>

                        {/* Point 9: Encumbrance Check */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-cyan-100 text-cyan-700 flex items-center justify-center font-black">9</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Encumbrance Certificate (12–30 Yr NEC Search)</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Obtain a 12 to 30 year Non-Encumbrance Certificate (Bar-Mukhtari) from the Sub-Registrar office to confirm the land is not pledged as collateral for bank loans or private mortgage liabilities.
                            </p>
                        </Card>

                        {/* Point 10: Litigation Check */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center font-black">10</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Litigation &amp; Court Search</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Audit active legal databases including Varanasi District Civil Court, Sub-Divisional Revenue Courts (RCCMS UP), and Allahabad High Court records to rule out active stay orders or family partition suits.
                            </p>
                        </Card>

                        {/* Point 11: Remote Due Diligence */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center font-black">11</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Remote Digital Audit &amp; Video Surveys</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                For buyers living in other states or overseas, PropertyPass delivers a digital PDF title verification report, high-resolution video/drone site footage, and DGPS boundary verification.
                            </p>
                        </Card>

                        {/* Point 12: Local Representative */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center font-black">12</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Local Ground Representation</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Having a trusted local legal team physically present during site inspections, token agreement drafting, seller negotiations, and Tehsil meetings protects you from local broker manipulation.
                            </p>
                        </Card>

                        {/* Point 13: Registry Process */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-black">13</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Registry Process &amp; Stamp Duty Execution</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Accurate stamp duty calculation based on Circle Rate vs Sale Value, e-stamp issuance, online Sub-Registrar appointment booking, and execution at the Sub-Registrar office.
                            </p>
                        </Card>

                        {/* Point 14: Post-Registry Protection */}
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black">14</div>
                                <h3 className="text-lg font-extrabold text-gray-900">Post-Registry Mutation &amp; Encroachment Shield</h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                                Following sale deed registration, we handle Tehsil mutation filings and assist with immediate boundary wall construction to safeguard your land parcel against encroachment long-term.
                            </p>
                        </Card>

                    </div>
                </section>

                {/* SPECIAL LARGE LAND CTAs AND SHORTLIST FORM */}
                <section className="container mx-auto px-4 max-w-6xl">
                    <OutstationInvestorForm id="investor-lead-form-secondary" />
                </section>

                {/* FEATURED INVENTORY GRID */}
                <div className="container mx-auto px-4 max-w-6xl space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                        <div>
                            <Badge className="bg-green-100 text-green-800 font-bold mb-1">Direct Verification</Badge>
                            <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                                Verified Land &amp; Plot Inventory in Varanasi
                            </h2>
                            <p className="text-gray-600 text-sm mt-1">
                                Clear title properties evaluated by PropertyPass legal team.
                            </p>
                        </div>
                        <Link href="/vda-approved-hub" className="inline-flex items-center gap-2 text-green-700 font-bold text-sm hover:text-green-800">
                            Explore All Verified Properties <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <LivePropertyGrid
                        localityName="Varanasi Land Investment"
                        initialProperties={initialProps}
                        showHeading={false}
                    />
                    <StaticPropertyList properties={initialProps} localityName="Varanasi Land Investment" />
                </div>

                {/* REMOTE REGISTRY WORKFLOW FOR OUTSTATION BUYERS */}
                <section className="container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-8">
                        <div>
                            <Badge className="bg-green-500 text-slate-950 font-extrabold mb-3">Remote Operations</Badge>
                            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                                How Outstation Buyers Complete Land Registry
                            </h2>
                            <p className="text-gray-300 text-sm md:text-base mt-2 max-w-3xl">
                                Seamless legal execution for buyers residing in other cities or abroad.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-4 gap-6">
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                                <div className="w-8 h-8 rounded-lg bg-green-500 text-slate-950 font-black flex items-center justify-center text-sm">1</div>
                                <h3 className="font-bold text-green-400 text-base">Digital Title Report</h3>
                                <p className="text-xs text-gray-300 leading-relaxed">
                                    We send a full lawyer-verified 30-year title report, video drone walk-through, and revenue map overlay via email/WhatsApp.
                                </p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                                <div className="w-8 h-8 rounded-lg bg-green-500 text-slate-950 font-black flex items-center justify-center text-sm">2</div>
                                <h3 className="font-bold text-green-400 text-base">Legal Sale Agreement</h3>
                                <p className="text-xs text-gray-300 leading-relaxed">
                                    Drafting a transparent agreement to sell (Ikrarnama) with strict forfeiture safeguards and clear timeline clauses.
                                </p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                                <div className="w-8 h-8 rounded-lg bg-green-500 text-slate-950 font-black flex items-center justify-center text-sm">3</div>
                                <h3 className="font-bold text-green-400 text-base">1-Day Registry Visit</h3>
                                <p className="text-xs text-gray-300 leading-relaxed">
                                    Fly in for just a few hours to complete biometric registration at the Sub-Registrar office, or assign a Power of Attorney (PoA).
                                </p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                                <div className="w-8 h-8 rounded-lg bg-green-500 text-slate-950 font-black flex items-center justify-center text-sm">4</div>
                                <h3 className="font-bold text-green-400 text-base">Remote Mutation Tracking</h3>
                                <p className="text-xs text-gray-300 leading-relaxed">
                                    We submit Tehsil mutation paperwork and track digital revenue updates so your name reflects in Khatauni automatically.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ SECTION FOR OUTSTATION INVESTORS */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-sm space-y-8">
                        <div>
                            <Badge className="bg-green-100 text-green-800 font-bold mb-2">Outstation Buyer FAQs</Badge>
                            <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 flex items-center gap-3">
                                <HelpCircle className="w-8 h-8 text-green-600" /> Frequently Asked Questions
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {faqSchema.mainEntity.map((faq, i) => (
                                <div key={i} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-2 hover:border-green-300 transition-colors">
                                    <h3 className="font-extrabold text-gray-900 text-base md:text-lg">{faq.name}</h3>
                                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{faq.acceptedAnswer.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CLOSING CALL TO ACTION */}
                <section className="container mx-auto px-4 max-w-6xl">
                    <div className="bg-gradient-to-br from-green-950 via-slate-900 to-gray-950 text-white rounded-3xl p-8 md:p-12 shadow-2xl space-y-8">
                        <div className="grid md:grid-cols-12 gap-8 items-center">
                            <div className="md:col-span-7 space-y-4">
                                <Badge className="bg-green-500 text-slate-950 font-black">Outstation Desk</Badge>
                                <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                                    Planning a Large Land Purchase in Varanasi?
                                </h2>
                                <p className="text-gray-300 text-base md:text-lg">
                                    Get dedicated advisory, lawyer due diligence, and verified land options curated for your exact capital outlay.
                                </p>

                                <div className="space-y-3 pt-4 text-sm text-gray-300 font-medium">
                                    <div className="flex items-center gap-3">
                                        <Phone className="w-5 h-5 text-green-400 flex-shrink-0" />
                                        <span>Investor Hotline: <a href="tel:+918400565666" className="text-white font-bold hover:underline">+91 84005 65666</a></span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <MessageCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                                        <span>WhatsApp Outstation Desk: <a href="https://wa.me/918400565666" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:underline">+91 84005 65666</a></span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span>Varanasi Office: PropertyPass Office, Sigra - Mahmoorganj Road, Varanasi, UP 221010</span>
                                    </div>
                                </div>
                            </div>

                            <div className="md:col-span-5">
                                <a
                                    href="#investor-lead-form"
                                    className="block bg-green-500 hover:bg-green-400 text-slate-950 font-black p-6 rounded-3xl text-center shadow-2xl transition-all"
                                >
                                    <span className="text-lg block">Request 2–20 Bigha Shortlist</span>
                                    <span className="text-xs font-semibold opacity-80 block mt-1">Free Legal Title Verification &amp; Outstation Advisory</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <FloatingWhatsAppCTA />
            <Footer />
        </main>
    );
}
