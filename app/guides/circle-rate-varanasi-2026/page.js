import Link from 'next/link';
import { Calculator, ShieldCheck, ArrowRight, PhoneCall, HelpCircle, Table, CheckCircle2 } from 'lucide-react';

export const metadata = {
    title: 'Varanasi Circle Rate 2026 — Area-Wise Government Rates & Stamp Duty | PropertyPass',
    description: 'Check official Varanasi circle rates (2025-2026) for Sigra, Lanka, Shivpur, Rohania, Sarnath & 240+ localities. Calculate stamp duty & registry valuation with UP IGRS data.',
    keywords: [
        'Varanasi circle rate 2026',
        'Varanasi per sq m land rate',
        'Sigra circle rate',
        'Lanka Varanasi land price',
        'Shivpur circle rate',
        'UP stamp duty calculation Varanasi',
        'igrsup.gov.in circle rate list PDF'
    ],
    alternates: {
        canonical: 'https://propertypass.in/guides/circle-rate-varanasi-2026',
    },
    openGraph: {
        title: 'Varanasi Circle Rate 2026 — Area-Wise Rates & Stamp Duty',
        description: 'Updated official government circle rates and stamp duty guide for all Varanasi residential and commercial zones.',
        url: 'https://propertypass.in/guides/circle-rate-varanasi-2026',
        siteName: 'PropertyPass India',
        locale: 'en_IN',
        type: 'article',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Varanasi Circle Rate 2026 — Official Land Rates',
        description: 'Calculate official stamp duty & check per sq.m land rates for 240+ Varanasi localities.',
    },
};

export default function CircleRateGuidePage() {
    const jsonLdArticle = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "Varanasi Circle Rate 2026 — Area-wise Government Land Rates",
        "description": "Comprehensive reference guide to government circle rates, stamp duty rates, and registry valuation across major zones in Varanasi.",
        "url": "https://propertypass.in/guides/circle-rate-varanasi-2026",
        "author": {
            "@type": "Organization",
            "name": "PropertyPass Research Desk",
            "url": "https://propertypass.in"
        },
        "publisher": {
            "@type": "Organization",
            "name": "PropertyPass",
            "logo": {
                "@type": "ImageObject",
                "url": "https://propertypass.in/icon.png"
            }
        },
        "mainEntityOfPage": "https://propertypass.in/guides/circle-rate-varanasi-2026"
    };

    const jsonLdBreadcrumbs = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://propertypass.in"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Legal Guides",
                "item": "https://propertypass.in/guides/circle-rate-varanasi-2026"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": "Varanasi Circle Rate 2026",
                "item": "https://propertypass.in/guides/circle-rate-varanasi-2026"
            }
        ]
    };

    const jsonLdFaq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Varanasi mein circle rate kaise nikale?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Circle rate calculate karne ke liye pehle IGRS UP portal (igrsup.gov.in) par district Varanasi aur sub-registrar office select karein. Land area (in sq.m) ko locality ke per sq.m circle rate se multiply karein."
                }
            },
            {
                "@type": "Question",
                "name": "Circle rate aur Market price mein kya farak hota hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Circle rate government dwara nirdharit minimum baseline rate hoti hai jis par mandatory stamp duty pay ki jaati hai. Market price buyer aur seller ke beech mutual agreement price hoti hai."
                }
            },
            {
                "@type": "Question",
                "name": "Kya circle rate se kam price par registry karwana legal hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nahi, UP Stamp Act ke under circle rate se kam valuation par property registry allowed nahi hai. Price chahe jitni bhi ho, minimum stamp duty circle rate valuation par hi pay karni hoti hai."
                }
            }
        ]
    };

    const zoneRates = [
        { zone: "Central Varanasi (Sigra, Bhelupur, Godaulia, Maldahia)", residential: "₹35,000 - ₹65,000 / sq.m", commercial: "₹60,000 - ₹1,20,000 / sq.m" },
        { zone: "South Varanasi (Lanka, Sunderpur, Durgakund, Dafi)", residential: "₹25,000 - ₹45,000 / sq.m", commercial: "₹45,000 - ₹85,000 / sq.m" },
        { zone: "North Varanasi (Shivpur, Paharia, Sarnath, Babatpur)", residential: "₹15,000 - ₹32,000 / sq.m", commercial: "₹30,000 - ₹60,000 / sq.m" },
        { zone: "West Varanasi (Rohania, Rajatalab, Lohta, Manduadih)", residential: "₹12,000 - ₹28,000 / sq.m", commercial: "₹25,000 - ₹50,000 / sq.m" },
        { zone: "East Varanasi (Ramnagar, Samne Ghat, Difi Extension)", residential: "₹14,000 - ₹30,000 / sq.m", commercial: "₹28,000 - ₹58,000 / sq.m" },
    ];

    return (
        <main className="py-12 bg-gray-50/50">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
            />

            <article className="container mx-auto px-4 md:px-6 max-w-4xl">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6 flex items-center gap-2 flex-wrap">
                    <Link href="/" className="hover:text-orange-600 transition-colors font-medium">Home</Link>
                    <span>/</span>
                    <span className="text-gray-600">Guides</span>
                    <span>/</span>
                    <span className="text-orange-700 font-semibold">Varanasi Circle Rate 2026</span>
                </nav>

                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                    Varanasi Circle Rate 2026 — Area-Wise Government Land Rates & Stamp Duty
                </h1>

                <div className="p-5 bg-orange-50 border-l-4 border-orange-500 rounded-r-2xl mb-8 shadow-sm flex items-start gap-4">
                    <Calculator className="h-6 w-6 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm text-orange-950 font-bold">
                            Source: Uttar Pradesh Stamp & Registration Department (IGRS UP) • Financial Year 2025–2026
                        </p>
                        <p className="text-xs text-orange-800 mt-1">
                            Official minimum valuation benchmark for registry stamp duty calculations in Varanasi.
                        </p>
                    </div>
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 space-y-8 bg-white p-6 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
                    <p className="text-gray-700 leading-relaxed text-lg">
                        Varanasi (Kashi) mein property, residential plot ya commercial zameen khareedte waqt Sub-Registrar Office mein registry karwane se pehle government dwara nirdharit <strong>Circle Rate</strong> jaanna sabse crucial step hai. Stamp Duty calculation aur registry valuation circle rate par hi depend karti hai.
                    </p>

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4 flex items-center gap-3">
                        <Table className="h-7 w-7 text-orange-600" />
                        Varanasi Zone-Wise Circle Rates (2025-2026)
                    </h2>

                    <div className="overflow-x-auto my-6 rounded-2xl border border-gray-200 shadow-sm">
                        <table className="min-w-full bg-white text-left border-collapse">
                            <thead className="bg-slate-900 text-white">
                                <tr>
                                    <th className="py-4 px-5 font-bold text-sm">Zone / Major Localities</th>
                                    <th className="py-4 px-5 font-bold text-sm">Residential Rate Range</th>
                                    <th className="py-4 px-5 font-bold text-sm">Commercial Rate Range</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 text-sm">
                                {zoneRates.map((r, i) => (
                                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50/60" : "bg-white"}>
                                        <td className="py-4 px-5 font-semibold text-gray-900">{r.zone}</td>
                                        <td className="py-4 px-5 text-emerald-700 font-bold">{r.residential}</td>
                                        <td className="py-4 px-5 text-orange-700 font-bold">{r.commercial}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4">Stamp Duty Structure in UP (Varanasi)</h2>
                    <div className="grid sm:grid-cols-3 gap-4 my-6">
                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Male Buyer</p>
                            <p className="text-2xl font-black text-slate-900">7%</p>
                            <p className="text-xs text-slate-600 mt-1">6% Stamp Duty + 1% Registry Fee</p>
                        </div>
                        <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200">
                            <p className="text-xs text-emerald-700 font-bold uppercase tracking-wider mb-1">Female Buyer</p>
                            <p className="text-2xl font-black text-emerald-800">6%</p>
                            <p className="text-xs text-emerald-700 mt-1">1% Rebate up to ₹10 Lakh valuation</p>
                        </div>
                        <div className="p-5 bg-orange-50 rounded-2xl border border-orange-200">
                            <p className="text-xs text-orange-700 font-bold uppercase tracking-wider mb-1">Joint Buyer</p>
                            <p className="text-2xl font-black text-orange-900">6.5%</p>
                            <p className="text-xs text-orange-800 mt-1">Male + Female Joint Ownership</p>
                        </div>
                    </div>

                    {/* Interlinking Navigation */}
                    <div className="my-10 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-3">Related Guides & Local Verification Hubs</h3>
                        <div className="grid sm:grid-cols-2 gap-3 text-sm">
                            <Link href="/guides/vda-approved-plot-check" className="p-3 bg-white rounded-xl border border-gray-200 text-orange-700 hover:border-orange-500 font-semibold flex items-center justify-between">
                                VDA Approved Plot Check Guide <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/guides/up-rera-verification" className="p-3 bg-white rounded-xl border border-gray-200 text-orange-700 hover:border-orange-500 font-semibold flex items-center justify-between">
                                UP RERA Verification Guide <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/guides/sale-deed-vs-agreement" className="p-3 bg-white rounded-xl border border-gray-200 text-orange-700 hover:border-orange-500 font-semibold flex items-center justify-between">
                                Sale Deed vs Agreement Comparison <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/varanasi-property-verification" className="p-3 bg-white rounded-xl border border-gray-200 text-orange-700 hover:border-orange-500 font-semibold flex items-center justify-between">
                                240+ Varanasi Localities Directory <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    {/* FAQs */}
                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-2">
                        <HelpCircle className="h-6 w-6 text-orange-600" />
                        Frequently Asked Questions (FAQs)
                    </h2>
                    <div className="space-y-4">
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Varanasi mein circle rate kaise check karein online?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Official UP IGRS portal (igrsup.gov.in) par jakar "Khasra/Gata wise Circle Rate" section par click karein, Sub-Registrar Office select karein aur Mohalla/Village name enter karke list download karein.
                            </p>
                        </div>
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Kya circle rate se kam valuation par registry ho sakti hai?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Nahi, UP Stamp Act ke under circle rate se kam valuation par registry allowed nahi hai. Price chahe jitni bhi tay hui ho, minimum stamp duty official circle rate par hi pay karni hoti hai.
                            </p>
                        </div>
                    </div>

                    {/* High-Converting CTA Box */}
                    <div className="not-prose bg-gradient-to-br from-orange-950 via-gray-900 to-slate-900 text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden mt-12 border border-orange-800/40">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

                        <div className="relative z-10 text-center max-w-2xl mx-auto">
                            <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-orange-500/30">
                                <CheckCircle2 className="h-4 w-4 text-orange-400" /> Free Stamp Duty & Land Audit
                            </div>

                            <h3 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight !text-white">
                                Apna Exact Registry Valuation & Stamp Duty Calculate Karein!
                            </h3>
                            <p className="text-gray-300 mb-8 text-sm md:text-base leading-relaxed">
                                Khasra number, VDA approval aur exact circle rate verification ke liye PropertyPass legal team se <span className="text-orange-400 font-bold">100% FREE WhatsApp Audit</span> praapt karein.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <a
                                    href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20apne%20plot%20ka%20circle%20rate,%20stamp%20duty%20aur%20verification%20calculate%20karwana%20hai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-orange-600 hover:bg-orange-500 text-white font-black px-8 py-4 rounded-xl transition-all shadow-xl hover:scale-[1.02] text-base"
                                >
                                    Calculate & Verify on WhatsApp →
                                </a>
                                <a
                                    href="tel:+918400565666"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-4 rounded-xl transition-colors text-base border border-white/20"
                                >
                                    <PhoneCall className="h-4 w-4" /> Call Legal Desk
                                </a>
                            </div>

                            <div className="mt-6 flex flex-wrap justify-center items-center gap-6 text-xs text-gray-400 font-medium">
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-orange-400" /> Sourced from UP IGRS</span>
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-orange-400" /> Free Preliminary Consultation</span>
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-orange-400" /> Instant Response</span>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        </main>
    );
}
