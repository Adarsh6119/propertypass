import Link from 'next/link';
import { Calculator, ShieldCheck, ArrowRight, PhoneCall, HelpCircle, Table, CheckCircle2, FileText, MapPin, Building, Info, AlertTriangle, Scale, ExternalLink, Download, CalendarDays } from 'lucide-react';
import VaranasiCircleRateCalculator from '@/app/components/VaranasiCircleRateCalculator';
import VaranasiLocalityRateTable from '@/app/components/VaranasiLocalityRateTable';

export const metadata = {
    title: 'Varanasi Circle Rate 2026 — Area-Wise Government Rates, Stamp Duty & Valuation Calculator | PropertyPass',
    description: 'Check official Varanasi circle rates (2025-2026) for 240+ localities including Sigra, Lanka, Shivpur, Babatpur, Rohania & Sarnath. Calculate registry cost & stamp duty with UP IGRS benchmark data.',
    keywords: [
        'Varanasi circle rate 2026',
        'Varanasi per sq m land rate',
        'Sigra circle rate',
        'Lanka Varanasi land price',
        'Shivpur circle rate',
        'Babatpur airport circle rate',
        'UP stamp duty calculation Varanasi',
        'igrsup.gov.in circle rate list PDF Varanasi',
        'Varanasi sub registrar office circle rate',
        'Biswa to sq meter converter Varanasi'
    ],
    alternates: {
        canonical: 'https://propertypass.in/guides/circle-rate-varanasi-2026',
    },
    openGraph: {
        title: 'Varanasi Circle Rate 2026 — Official Land Rates & Stamp Duty Master Guide',
        description: 'Updated official government circle rates, stamp duty calculator, locality list & registry valuation rules for all Varanasi residential and commercial zones.',
        url: 'https://propertypass.in/guides/circle-rate-varanasi-2026',
        siteName: 'PropertyPass India',
        locale: 'en_IN',
        type: 'article',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Varanasi Circle Rate 2026 — Area-Wise Rates & Registry Calculator',
        description: 'Calculate official stamp duty & check per sq.m land rates for 240+ Varanasi localities with UP IGRS data.',
    },
};

export default function CircleRateGuidePage() {
    // Last updated date — update this whenever circle rate data is refreshed
    const lastUpdated = '2026-08-25';
    const datePublished = '2026-01-15';

    const jsonLdArticle = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "Varanasi Circle Rate 2026 — Area-wise Government Land Rates & Registry Guide",
        "description": "Exhaustive baseline guide to government circle rates, stamp duty rates, land unit converters, and registry valuation across major zones in Varanasi.",
        "url": "https://propertypass.in/guides/circle-rate-varanasi-2026",
        "datePublished": datePublished,
        "dateModified": lastUpdated,
        "author": {
            "@type": "Organization",
            "name": "PropertyPass Legal & Research Desk",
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
                "name": "Varanasi mein circle rate kaise online check karein?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Official UP Stamp & Registration portal (igrsup.gov.in) par jaakar 'मूल्यांकन सूची' (Evaluation List) section par click karein. District 'Varanasi' aur Tehsil/Sub-Registrar Office select karke apne Mohalla ya Village ka circle rate list view ya download karein."
                }
            },
            {
                "@type": "Question",
                "name": "Varanasi mein Female buyer ko stamp duty par kitni chhut milti hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Uttar Pradesh mein mahilaon (Female Buyers) ko 1% stamp duty discount milta hai up to ₹10 Lakh valuation par (maximum ₹10,000 rebate). Single female buyer ke liye effective stamp duty 6% hoti hai, jabki male buyers ke liye 7% hoti hai."
                }
            },
            {
                "@type": "Question",
                "name": "Varanasi mein 1 Biswa zameen mein kitne square feet aur square meter hote hain?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Varanasi (Kashi standard) mein 1 Biswa = 1,360 Square Feet (sq.ft) = 126.35 Square Meter (sq.m). Circle rates IGRSUP portal par hamesha Per Square Meter (₹/sq.m) mein diye hote hain."
                }
            },
            {
                "@type": "Question",
                "name": "Kya circle rate se kam price par registry karvana legal hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nahi, UP Stamp Act ke under circle rate se kam valuation par property registry allowed nahi hai. Yadi deal price circle rate se kam hai, tab bhi minimum stamp duty official circle rate valuation par hi chukan parati hai."
                }
            },
            {
                "@type": "Question",
                "name": "Varanasi mein wide road par plot lene par kitna extra circle rate lagta hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yadi plot 30 feet se 60 feet wide road par ho to +10% extra surcharge circle rate par lagta hai. NH Highway ya 60 feet+ road par +20% extra multiplier lagta hai, aur corner plot par +10% extra valuation hoti hai."
                }
            },
            {
                "@type": "Question",
                "name": "Blood relation (Parivar) mein property Gift karne par UP mein kitna stamp duty lagta hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "UP government ke special rule ke under, blood relatives (mata-pita, pati-patni, putra, putri, bhai, bahan) ke beech property gift deed par flat ₹5,000 stamp duty + 1% registration fee lagti hai."
                }
            }
        ]
    };

    const zoneRates = [
        { zone: "Central Varanasi (Sigra, Bhelupur, Godaulia, Maldahia, Luxa, Cantt)", residential: "₹35,000 - ₹65,000 / sq.m", commercial: "₹60,000 - ₹1,20,000 / sq.m", tehsil: "Tehsil Sadar I" },
        { zone: "South Varanasi (Lanka, Sunderpur, Durgakund, Nagwa, Samne Ghat, Dafi)", residential: "₹25,000 - ₹45,000 / sq.m", commercial: "₹45,000 - ₹85,000 / sq.m", tehsil: "Tehsil Sadar II" },
        { zone: "North Varanasi (Shivpur, Paharia, Sarnath, Pandeypur, Babatpur)", residential: "₹15,000 - ₹32,000 / sq.m", commercial: "₹30,000 - ₹60,000 / sq.m", tehsil: "Tehsil Sadar I & Pindra" },
        { zone: "West Varanasi (Rohania, Rajatalab, Lohta, Manduadih, Lahartara)", residential: "₹12,000 - ₹28,000 / sq.m", commercial: "₹25,000 - ₹50,000 / sq.m", tehsil: "Tehsil Rajatalab" },
        { zone: "East & Trans-Ganga (Ramnagar, Tengra Mor, Padao, Ashapur)", residential: "₹14,000 - ₹30,000 / sq.m", commercial: "₹28,000 - ₹58,000 / sq.m", tehsil: "Tehsil Sadar II" },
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

            <article className="container mx-auto px-4 md:px-6 max-w-5xl">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6 flex items-center gap-2 flex-wrap">
                    <Link href="/" className="hover:text-orange-600 transition-colors font-medium">Home</Link>
                    <span>/</span>
                    <Link href="/guides/circle-rate-varanasi-2026" className="text-gray-600 hover:text-orange-600">Legal Guides</Link>
                    <span>/</span>
                    <span className="text-orange-700 font-semibold">Varanasi Circle Rate 2026</span>
                </nav>

                {/* Hero Title Header */}
                <div className="mb-8">
                    <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-950 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-orange-200">
                        <Scale className="h-4 w-4 text-orange-600" /> UP IGRS Official Government Benchmark • FY 2025–2026
                    </div>
                    <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight tracking-tight">
                        Varanasi Circle Rate 2026 — Area-Wise Government Land Rates & Registry Calculator
                    </h1>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl">
                        Official baseline valuation benchmark for property registry stamp duty calculation across 240+ Varanasi localities, Tehsils (Sadar I, Sadar II, Pindra, Rajatalab), and highway expansion corridors.
                    </p>
                </div>

                {/* Source Alert Box */}
                <div className="p-5 bg-orange-50/90 border-l-4 border-orange-500 rounded-r-2xl mb-8 shadow-sm flex items-start gap-4">
                    <Calculator className="h-6 w-6 text-orange-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm text-orange-950 font-bold">
                            Source: Uttar Pradesh Stamp & Registration Department (IGRS UP) • Financial Year 2025–2026
                        </p>
                        <p className="text-xs text-orange-800 mt-1 leading-relaxed">
                            Circle rates define the minimum legally permissible evaluation price for property deeds in Varanasi. Registration below circle rate values attracts penalties under Section 47A of the UP Stamp Act.
                        </p>
                        <p className="text-xs text-orange-700 mt-2 flex items-center gap-1.5 font-semibold">
                            <CalendarDays className="h-3.5 w-3.5" />
                            Last Updated: {new Date(lastUpdated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} • Published: {new Date(datePublished).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                    </div>
                </div>

                {/* Main Prose Content Block */}
                <div className="prose prose-lg max-w-none text-gray-700 space-y-10 bg-white p-6 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
                    <p className="text-gray-700 leading-relaxed text-lg">
                        Varanasi (Kashi) mein koi bhi residential plot, commercial zameen, house ya flat khareedte waqt Sub-Registrar Office mein registry karvane se pehle government dwara nirdharit <strong>Circle Rate (सर्किल रेट)</strong> jaanna sabse zaroori step hai. Circle rate wah minimum baseline price hoti hai jis par UP Government mandatory Stamp Duty aur Registration Fee charge karti hai.
                    </p>

                    {/* Interactive Calculator Section */}
                    <div className="not-prose my-8">
                        <div className="flex items-center gap-3 mb-2">
                            <Calculator className="h-7 w-7 text-orange-600" />
                            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                                1. Varanasi Stamp Duty & Baseline Valuation Calculator
                            </h2>
                        </div>
                        <p className="text-sm text-gray-600 mb-6">
                            Select your locality preset or enter custom land details below to calculate instant registry expenses and convert Eastern UP land units (Biswa, Bigha, Sq.Ft to Sq.Meters).
                        </p>
                        <VaranasiCircleRateCalculator />
                    </div>

                    {/* Zone-Wise Benchmark Summary */}
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                        <Table className="h-7 w-7 text-orange-600" />
                        2. Varanasi Zone-Wise Circle Rates Summary (2025-2026)
                    </h2>
                    <p className="text-gray-600 text-base">
                        Varanasi district is divided into 4 major administrative Tehsils — <strong>Tehsil Sadar I</strong>, <strong>Tehsil Sadar II</strong>, <strong>Tehsil Pindra</strong>, and <strong>Tehsil Rajatalab</strong>. Below is the high-level rate range for major zones:
                    </p>

                    {/* Fix table header contrast bug using not-prose wrapper */}
                    <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-gray-200 shadow-sm">
                        <table className="min-w-full bg-white text-left border-collapse">
                            <thead className="bg-slate-900 text-white">
                                <tr>
                                    <th className="py-4 px-5 font-bold text-sm !text-white">Zone / Major Localities</th>
                                    <th className="py-4 px-5 font-bold text-sm !text-white">Tehsil Jurisdiction</th>
                                    <th className="py-4 px-5 font-bold text-sm !text-white">Residential Rate Range</th>
                                    <th className="py-4 px-5 font-bold text-sm !text-white">Commercial Rate Range</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 text-sm">
                                {zoneRates.map((r, i) => (
                                    <tr key={i} className={i % 2 === 0 ? "bg-slate-50/60" : "bg-white"}>
                                        <td className="py-4 px-5 font-semibold text-gray-900">{r.zone}</td>
                                        <td className="py-4 px-5 text-slate-700 font-medium">{r.tehsil}</td>
                                        <td className="py-4 px-5 text-emerald-700 font-bold">{r.residential}</td>
                                        <td className="py-4 px-5 text-orange-700 font-bold">{r.commercial}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Filterable Locality Master Directory Table */}
                    <div className="not-prose my-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                            <MapPin className="h-7 w-7 text-orange-600" />
                            3. Locality-Wise Varanasi Circle Rate Directory (35+ Key Areas)
                        </h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Search your locality name or filter by Tehsil to view per square meter baseline prices:
                        </p>
                        <VaranasiLocalityRateTable />
                    </div>

                    {/* UP Stamp Duty Rate Structure Grid */}
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4">
                        4. Stamp Duty & Registry Charges Matrix in Uttar Pradesh (Varanasi)
                    </h2>
                    <p className="text-gray-600">
                        Property buyer ownership category according to the Uttar Pradesh Stamp Act:
                    </p>

                    <div className="grid sm:grid-cols-3 gap-4 my-6 not-prose">
                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Male Buyer</p>
                            <p className="text-3xl font-black text-slate-900">7.0%</p>
                            <p className="text-xs text-slate-600 mt-2">6.0% Stamp Duty + 1.0% Registry Fee</p>
                        </div>
                        <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200">
                            <p className="text-xs text-emerald-700 font-bold uppercase tracking-wider mb-1">Female Buyer</p>
                            <p className="text-3xl font-black text-emerald-800">6.0%</p>
                            <p className="text-xs text-emerald-700 mt-2">5.0% Stamp Duty (with ₹10,000 max discount up to ₹10L value) + 1.0% Registry Fee</p>
                        </div>
                        <div className="p-5 bg-orange-50 rounded-2xl border border-orange-200">
                            <p className="text-xs text-orange-700 font-bold uppercase tracking-wider mb-1">Joint Buyer (M + F)</p>
                            <p className="text-3xl font-black text-orange-900">6.5%</p>
                            <p className="text-xs text-orange-800 mt-2">5.5% Stamp Duty + 1.0% Registry Fee</p>
                        </div>
                    </div>

                    <div className="p-5 bg-blue-50 border border-blue-200 rounded-2xl not-prose">
                        <h4 className="font-bold text-blue-950 text-sm flex items-center gap-2 mb-1">
                            <Info className="h-4 w-4 text-blue-600" /> UP Blood Relation Property Gift Deed Special Rule:
                        </h4>
                        <p className="text-xs text-blue-900 leading-relaxed">
                            Under UP Government Cabinet rules, transfer of residential/agricultural property between blood relatives (Parents, Spouse, Children, Siblings) requires a flat <strong>₹5,000 Stamp Duty</strong> + 1% Registration Fee, saving lakhs compared to standard conveyancing.
                        </p>
                    </div>

                    {/* Factors Influencing Circle Rates */}
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4">
                        5. Key Surcharge Rules & Multipliers in Varanasi Circle Rates
                    </h2>
                    <p className="text-gray-600">
                        When evaluating a plot or building in Varanasi, Sub-Registrar officers apply official multipliers to the baseline per sq.meter rate:
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 my-6 not-prose">
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h4 className="font-bold text-gray-900 text-sm mb-2">🛣️ Abutting Road Width Bonus</h4>
                            <ul className="text-xs text-gray-600 space-y-1.5 leading-relaxed">
                                <li>• <strong>Road &lt; 30 feet:</strong> Baseline Circle Rate (1.0x)</li>
                                <li>• <strong>Road 30 to 60 feet:</strong> +10% Surcharge on Circle Rate</li>
                                <li>• <strong>NH Highway / 60+ feet road:</strong> +20% Surcharge</li>
                            </ul>
                        </div>

                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h4 className="font-bold text-gray-900 text-sm mb-2">📐 Corner Plot & Usage Multipliers</h4>
                            <ul className="text-xs text-gray-600 space-y-1.5 leading-relaxed">
                                <li>• <strong>Corner Plot (2+ Sides Open):</strong> +10% Surcharge</li>
                                <li>• <strong>Commercial Plot / Shop:</strong> 1.5x to 2.0x Residential Rate</li>
                                <li>• <strong>Multi-Storey Apartments:</strong> Super Built-up Floor Rates applied</li>
                            </ul>
                        </div>
                    </div>

                    {/* Step-by-Step Download Guide */}
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                        <Download className="h-7 w-7 text-orange-600" />
                        6. How to Download Official Varanasi Circle Rate PDF on IGRSUP Portal
                    </h2>
                    <p className="text-gray-600">
                        Follow these official steps to access exact Khasra / Gata wise rate sheets directly from the Uttar Pradesh Stamp & Registration Department:
                    </p>

                    <ol className="space-y-4 my-6 text-gray-700 text-base">
                        <li className="flex items-start gap-3">
                            <span className="h-7 w-7 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
                            <div>
                                <strong>Visit IGRSUP Official Website:</strong> Open <a href="https://igrsup.gov.in" target="_blank" rel="noopener noreferrer" className="text-orange-600 font-bold underline">igrsup.gov.in</a> on your browser.
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="h-7 w-7 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
                            <div>
                                <strong>Navigate to Evaluation List:</strong> Click on <em>"मूल्यांकन सूची" (Evaluation List / Circle Rate)</em> under the property services menu.
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="h-7 w-7 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
                            <div>
                                <strong>Select District & Sub-Registrar Office:</strong> Choose District <strong>"Varanasi"</strong> and select your respective Sub-Registrar Office (Sadar I, Sadar II, Pindra, or Rajatalab).
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="h-7 w-7 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center text-xs flex-shrink-0 mt-0.5">4</span>
                            <div>
                                <strong>Enter Village / Mohalla Name:</strong> Enter your locality, Khasra number, or ward name to view the full PDF rate sheet.
                            </div>
                        </li>
                    </ol>

                    {/* Varanasi SRO Office Directory */}
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4">
                        7. Sub-Registrar Offices (SRO) Directory in Varanasi District
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4 my-6 not-prose">
                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <h4 className="font-bold text-slate-900 text-sm">Sub-Registrar Office Sadar I & II</h4>
                            <p className="text-xs text-slate-600 mt-1">Collectorate Campus, Kutchery, Varanasi - 221002</p>
                            <p className="text-[11px] text-orange-700 font-semibold mt-2">Jurisdiction: Sigra, Bhelupur, Shivpur, Sarnath, Cantt, Paharia</p>
                        </div>
                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <h4 className="font-bold text-slate-900 text-sm">Sub-Registrar Office Pindra</h4>
                            <p className="text-xs text-slate-600 mt-1">Tehsil Campus, Pindra, Varanasi - 221206</p>
                            <p className="text-[11px] text-orange-700 font-semibold mt-2">Jurisdiction: Babatpur Airport Highway, Phoolpur, Harhua, Tarna</p>
                        </div>
                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <h4 className="font-bold text-slate-900 text-sm">Sub-Registrar Office Rajatalab</h4>
                            <p className="text-xs text-slate-600 mt-1">Tehsil Campus, Rajatalab, Varanasi - 221311</p>
                            <p className="text-[11px] text-orange-700 font-semibold mt-2">Jurisdiction: Rohania, GT Road, Lohta, Manduadih, Bhullanpur</p>
                        </div>
                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <h4 className="font-bold text-slate-900 text-sm">Sub-Registrar Office Sadar II (South)</h4>
                            <p className="text-xs text-slate-600 mt-1">Collectorate Complex / Ramnagar Desk, Varanasi</p>
                            <p className="text-[11px] text-orange-700 font-semibold mt-2">Jurisdiction: Lanka, Sunderpur, Durgakund, Ramnagar, Samne Ghat</p>
                        </div>
                    </div>

                    {/* Market Rate vs Circle Rate Gap Analysis */}
                    <div className="p-6 bg-amber-50 border border-amber-200 rounded-3xl not-prose my-8 space-y-3">
                        <div className="flex items-center gap-2 text-amber-950 font-bold text-base">
                            <AlertTriangle className="h-5 w-5 text-amber-600" />
                            Market Rate vs Circle Rate Gap in Varanasi & Tax Income Rules
                        </div>
                        <p className="text-xs text-amber-900 leading-relaxed">
                            In high-demand Varanasi corridors such as Sigra, Lanka, Babatpur Airport Highway, and Ring Road Phase-2, actual market land transactions take place at rates <strong>1.5x to 3.0x higher</strong> than official circle rates.
                        </p>
                        <ul className="text-xs text-amber-900 space-y-1 list-disc pl-5">
                            <li><strong>Section 50C (Income Tax Act):</strong> If property is sold below circle rate, government assesses seller capital gains based on circle rate.</li>
                            <li><strong>Section 56(2)(x):</strong> If buyer purchases property below circle rate valuation, the difference is taxed as income for the buyer.</li>
                        </ul>
                    </div>

                    {/* Document Checklist for Registry */}
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4">
                        8. Document Checklist for Property Registry in Varanasi
                    </h2>
                    <ul className="space-y-2 text-gray-700 text-sm my-4">
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Original Draft Sale Deed (बैनामा ड्राफ्ट)</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Aadhaar Card & PAN Card of Buyer and Seller</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Updated Khatauni Extract (भूलेख खतौनी) & Khasra Map</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> E-Stamp Duty Receipt (एस-स्टाम्प चालान)</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Circle Rate Assessment Sheet (मूल्यांकन पत्र)</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Passport Size Photographs (Buyer, Seller & 2 Witnesses)</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Form 26QB Receipt (TDS payment if property value &gt; ₹50 Lakhs)</li>
                        <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> VDA Approval Certificate (for plots in urban planning layout)</li>
                    </ul>

                    {/* Interlinking Hub Navigation */}
                    <div className="my-10 p-6 bg-slate-50 rounded-3xl border border-slate-200 not-prose">
                        <h3 className="text-lg font-bold text-gray-900 mb-3">Explore Related Legal Guides & Verification Hubs</h3>
                        <div className="grid sm:grid-cols-2 gap-3 text-sm">
                            <Link href="/guides/vda-approved-plot-check" className="p-3 bg-white rounded-xl border border-gray-200 text-orange-700 hover:border-orange-500 font-semibold flex items-center justify-between shadow-sm">
                                VDA Approved Plot Verification Guide <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/guides/up-rera-verification" className="p-3 bg-white rounded-xl border border-gray-200 text-orange-700 hover:border-orange-500 font-semibold flex items-center justify-between shadow-sm">
                                UP RERA Project Status Guide <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/guides/sale-deed-vs-agreement" className="p-3 bg-white rounded-xl border border-gray-200 text-orange-700 hover:border-orange-500 font-semibold flex items-center justify-between shadow-sm">
                                Sale Deed vs Registry Agreement <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/varanasi-property-verification" className="p-3 bg-white rounded-xl border border-gray-200 text-orange-700 hover:border-orange-500 font-semibold flex items-center justify-between shadow-sm">
                                240+ Varanasi Localities Directory <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    {/* FAQs */}
                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-2">
                        <HelpCircle className="h-6 w-6 text-orange-600" />
                        9. Frequently Asked Questions (FAQs)
                    </h2>
                    <div className="space-y-4 not-prose">
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Varanasi mein circle rate kaise check karein online?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Official UP IGRS portal (igrsup.gov.in) par jakar "Khasra/Gata wise Circle Rate" section par click karein, Sub-Registrar Office select karein aur Mohalla/Village name enter karke PDF download karein.
                            </p>
                        </div>
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Kya circle rate se kam valuation par registry ho sakti hai?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Nahi, UP Stamp Act ke under circle rate se kam valuation par registry allowed nahi hai. Price chahe jitni bhi tay hui ho, minimum stamp duty official circle rate par hi pay karni hoti hai.
                            </p>
                        </div>
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Varanasi mein 1 Biswa zameen mein kitne sq.ft aur sq.m hote hain?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Varanasi (Kashi standard) mein 1 Biswa = 1,360 sq.ft = 126.35 sq.meter hota hai. Is page par diye gaye Calculator se aap kisi bhi zameen ka unit seconds mein convert kar sakte hain.
                            </p>
                        </div>
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Female buyers ko UP mein kitna stamp duty discount milta hai?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Uttar Pradesh mein mahila buyers ko ₹10 Lakh tak ki property valuation par 1% stamp duty discount milta hai (maximum ₹10,000 rebate). Effective stamp duty 6% hoti hai.
                            </p>
                        </div>
                    </div>

                    {/* High-Converting CTA Box */}
                    <div className="not-prose bg-gradient-to-br from-orange-950 via-gray-900 to-slate-900 text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden mt-12 border border-orange-800/40">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

                        <div className="relative z-10 text-center max-w-2xl mx-auto">
                            <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-orange-500/30">
                                <CheckCircle2 className="h-4 w-4 text-orange-400" /> Free Khasra & Circle Rate Audit
                            </div>

                            <h3 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight !text-white">
                                Apna Exact Registry Valuation & Stamp Duty Verify Karein!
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
