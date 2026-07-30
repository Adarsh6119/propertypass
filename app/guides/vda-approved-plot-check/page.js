import Link from 'next/link';
import { ShieldCheck, Map, ArrowRight, PhoneCall, HelpCircle, CheckCircle2, AlertTriangle, FileCheck } from 'lucide-react';

export const metadata = {
    title: 'VDA Approved Plot Kaise Check Kare — Step-by-Step Verification Guide 2026 | PropertyPass',
    description: 'Varanasi Development Authority (VDA) approved plot & layout verification guide. Check Master Plan 2031 alignment, 143 land conversion & illegal colony notices.',
    keywords: [
        'VDA approved plot check',
        'Varanasi Development Authority layout approval',
        'VDA Master Plan 2031 map search',
        'Illegal layout notice VDA Varanasi',
        '143 land conversion UP revenue code',
        'Khasra gata number VDA verification'
    ],
    alternates: {
        canonical: 'https://propertypass.in/guides/vda-approved-plot-check',
    },
    openGraph: {
        title: 'VDA Approved Plot Kaise Check Kare — Step-by-Step Guide',
        description: 'Check official VDA approval, layout map seals, section 143 conversion, and Master Plan 2031 alignment before buying land in Varanasi.',
        url: 'https://propertypass.in/guides/vda-approved-plot-check',
        siteName: 'PropertyPass India',
        locale: 'en_IN',
        type: 'article',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'VDA Approved Plot Verification Guide 2026',
        description: 'Protect your plot from VDA demolition notices and unapproved colony traps in Varanasi.',
    },
};

export default function VDAGuidePage() {
    const jsonLdArticle = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "VDA Approved Plot Kaise Check Kare — Step by Step Guide",
        "description": "Step-by-step verification guide for Varanasi Development Authority (VDA) layout maps, section 143 land conversion, and Master Plan 2031 road alignments.",
        "url": "https://propertypass.in/guides/vda-approved-plot-check",
        "author": {
            "@type": "Organization",
            "name": "PropertyPass Legal & Urban Planning Team",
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
        "mainEntityOfPage": "https://propertypass.in/guides/vda-approved-plot-check"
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
                "name": "VDA Approval Check Guide",
                "item": "https://propertypass.in/guides/vda-approved-plot-check"
            }
        ]
    };

    const jsonLdFaq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Unapproved layout par makan banana legal hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nahi, VDA (Varanasi Development Authority) dwara unapproved layouts par kisi bhi construction ko illegal mana jata hai aur UP Urban Planning Act Section 27 ke under notice/demolition action ho sakta hai."
                }
            },
            {
                "@type": "Question",
                "name": "143 Land Conversion kya hota hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "UP Revenue Code Section 80 (purana Section 143) ke under krishi bhoomi (agricultural land) ko non-agricultural / residential Use mein convert karwaya jata hai. Bina Section 143 conversion residential layout illegal maana jata hai."
                }
            },
            {
                "@type": "Question",
                "name": "Master Plan 2031 Green Belt / Proposed Road Alignment kaise check karein?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "VDA Master Plan 2031 map alignment check karne ke liye plot ka GIS Khasra boundary overlay kiya jata hai jisse yeh confirm ho sake ki plot proposed 45ft/60ft wide road, green belt ya river buffer zone mein nahi aata."
                }
            }
        ]
    };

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
                    <Link href="/" className="hover:text-blue-600 transition-colors font-medium">Home</Link>
                    <span>/</span>
                    <span className="text-gray-600">Guides</span>
                    <span>/</span>
                    <span className="text-blue-700 font-semibold">VDA Approval Check</span>
                </nav>

                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                    VDA Approved Plot Kaise Check Kare — Complete Step-by-Step Verification Guide
                </h1>

                <div className="p-5 bg-blue-50 border-l-4 border-blue-600 rounded-r-2xl mb-8 shadow-sm flex items-start gap-4">
                    <Map className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm text-blue-950 font-bold">
                            Varanasi Development Authority (VDA) Official Verification Guidelines (Master Plan 2031)
                        </p>
                        <p className="text-xs text-blue-800 mt-1">
                            Essential safety steps to prevent loss from illegal layout demolitions & unapproved plotting.
                        </p>
                    </div>
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 space-y-8 bg-white p-6 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
                    <p className="text-gray-700 leading-relaxed text-lg">
                        Varanasi mein zameen ya plot khareedte samay sabse bada khatra <strong>Unapproved Layouts</strong>, fake VDA approvals aur Master Plan 2031 road widening notices ka hota hai. Yahan janein 5 steps jisse aap check kar sakte hain ki aapka plot VDA approved hai ya nahi.
                    </p>

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4 flex items-center gap-3">
                        <FileCheck className="h-7 w-7 text-blue-600" />
                        5 Mandatory Steps to Verify VDA Plot Approval
                    </h2>

                    <div className="space-y-4 my-6">
                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-1">Step 1: Original VDA Approved Layout Map Copy Inspect Karein</h3>
                            <p className="text-sm text-slate-600">
                                Seller se VDA official seal, Town Planner signatures aur approval letter dispatch number wala original layout map maangein.
                            </p>
                        </div>

                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-1">Step 2: Khasra / Gata Number Cross-check Karein</h3>
                            <p className="text-sm text-slate-600">
                                Sale Deed ya Khatauni par likha Khasra number VDA approved map ke Gata number se 100% match hona chahiye. Unapproved sub-division se bachein.
                            </p>
                        </div>

                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-1">Step 3: Section 143 Land Conversion Order Sheet Dekhein</h3>
                            <p className="text-sm text-slate-600">
                                SDM court dwara ZALR Act Section 143 (ab UP Revenue Code Section 80) ki order sheet check karein jo yeh prove kare ki krishi zameen aawasiya ho chuki hai.
                            </p>
                        </div>

                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-1">Step 4: Master Plan 2031 Zone Alignment Verify Karein</h3>
                            <p className="text-sm text-slate-600">
                                Verify karein ki plot kisi proposed 45ft / 60ft wide PWD road, green belt, river bank buffer zone (Ganga 200m rule), ya railway corridor mein toh nahi aa raha.
                            </p>
                        </div>

                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-1">Step 5: Physical Site Boundary Matching (PropertyPass Inspection)</h3>
                            <p className="text-sm text-slate-600">
                                Physical site scan karke dekhein ki sadak width, nali aur electric line positions approved map design se match hoti hain ya nahi.
                            </p>
                        </div>
                    </div>

                    {/* Interlinking Navigation */}
                    <div className="my-10 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-3">Explore Related Guides & Localities</h3>
                        <div className="grid sm:grid-cols-2 gap-3 text-sm">
                            <Link href="/guides/circle-rate-varanasi-2026" className="p-3 bg-white rounded-xl border border-gray-200 text-blue-700 hover:border-blue-500 font-semibold flex items-center justify-between">
                                Varanasi Circle Rates 2026 <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/guides/up-rera-verification" className="p-3 bg-white rounded-xl border border-gray-200 text-blue-700 hover:border-blue-500 font-semibold flex items-center justify-between">
                                UP RERA Registration Verification <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/guides/sale-deed-vs-agreement" className="p-3 bg-white rounded-xl border border-gray-200 text-blue-700 hover:border-blue-500 font-semibold flex items-center justify-between">
                                Sale Deed vs Agreement Differences <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/varanasi-property-verification" className="p-3 bg-white rounded-xl border border-gray-200 text-blue-700 hover:border-blue-500 font-semibold flex items-center justify-between">
                                Explore All Verified Localities in Varanasi <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    {/* FAQs */}
                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-2">
                        <HelpCircle className="h-6 w-6 text-blue-600" />
                        Frequently Asked Questions (FAQs)
                    </h2>
                    <div className="space-y-4">
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Unapproved layout par makan banana legal hai?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Nahi, VDA dwara aisi construction ko illegal mana jata hai aur section 27 ke under notice/demolition action ho sakta hai.
                            </p>
                        </div>
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Section 143 land conversion kyo zaroori hai?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                UP Revenue Code Section 80 (Section 143) ke under Krishi zameen ko Residential mein convert karwaye bina aawasiya layout illegal rehta hai aur loan approve nahi hota.
                            </p>
                        </div>
                    </div>

                    {/* High-Converting CTA Box */}
                    <div className="bg-gradient-to-br from-blue-950 via-gray-900 to-slate-900 text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden mt-12 border border-blue-800/40">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

                        <div className="relative z-10 text-center max-w-2xl mx-auto">
                            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-blue-500/30">
                                <CheckCircle2 className="h-4 w-4" /> VDA Layout & Master Plan Verification
                            </div>

                            <h3 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
                                Apne Plot ka VDA Approval Map Verify Karayein!
                            </h3>
                            <p className="text-gray-300 mb-8 text-sm md:text-base leading-relaxed">
                                VDA layout map dispatch number, Khasra matching aur Master Plan 2031 alignment ki <span className="text-blue-400 font-bold">100% FREE WhatsApp Screening</span> karwayein.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <a
                                    href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20apne%20plot%20ka%20VDA%20approval%20aur%20Master%20Plan%202031%20alignment%20verify%20karwana%20hai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-black px-8 py-4 rounded-xl transition-all shadow-xl hover:scale-[1.02] text-base"
                                >
                                    Verify VDA Map on WhatsApp →
                                </a>
                                <a
                                    href="tel:+918400565666"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-4 rounded-xl transition-colors text-base border border-white/20"
                                >
                                    <PhoneCall className="h-4 w-4" /> Call Planning Desk
                                </a>
                            </div>

                            <div className="mt-6 flex flex-wrap justify-center items-center gap-6 text-xs text-gray-400 font-medium">
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-blue-400" /> Free Master Plan Scan</span>
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-blue-400" /> Section 143 Order Check</span>
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-blue-400" /> Direct WhatsApp Response</span>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        </main>
    );
}
