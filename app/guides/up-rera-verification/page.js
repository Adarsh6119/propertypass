import Link from 'next/link';
import { ShieldCheck, AlertTriangle, ExternalLink, CheckCircle2, PhoneCall, HelpCircle, ArrowRight, FileCheck2 } from 'lucide-react';

export const metadata = {
    title: 'UP RERA Registration Verification Guide 2026 — How to Check Online | PropertyPass',
    description: 'Learn how to verify UP RERA registration number, promoter details, escrow bank accounts & land titles on uprera.gov.in. Protect your property investment from fraud in Uttar Pradesh.',
    keywords: [
        'UP RERA verification',
        'UP RERA registration check',
        'uprera.gov.in project search',
        'Varanasi RERA registered plots',
        'UP RERA promoter search',
        'RERA escrow account verification',
        'UP RERA certificate download'
    ],
    alternates: {
        canonical: 'https://propertypass.in/guides/up-rera-verification',
    },
    openGraph: {
        title: 'UP RERA Registration Verification Guide 2026 — Check Online',
        description: 'Complete step-by-step guide to verify builder RERA registration, escrow bank accounts, and legal clearances on uprera.gov.in.',
        url: 'https://propertypass.in/guides/up-rera-verification',
        siteName: 'PropertyPass India',
        locale: 'en_IN',
        type: 'article',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'UP RERA Registration Verification Guide 2026',
        description: 'Check official UP RERA details, promoter history & project status before paying token money.',
    },
};

export default function RERAGuidePage() {
    const jsonLdArticle = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "UP RERA Registration Number Kaise Verify Kare",
        "description": "Comprehensive guide to verifying UP RERA registration number, builder details, approved layout, and escrow bank accounts in Uttar Pradesh.",
        "url": "https://propertypass.in/guides/up-rera-verification",
        "author": {
            "@type": "Organization",
            "name": "PropertyPass Legal Verification Team",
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
        "mainEntityOfPage": "https://propertypass.in/guides/up-rera-verification"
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
                "name": "UP RERA Verification",
                "item": "https://propertypass.in/guides/up-rera-verification"
            }
        ]
    };

    const jsonLdFaq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "UP RERA Registration Number format kya hota hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "UP RERA project registration number 'UPRERAPRJ' se start hota hai followed by 5 to 6 digits (e.g. UPRERAPRJ12345). Yeh unique code uprera.gov.in portal par project verify karne ke liye use hota hai."
                }
            },
            {
                "@type": "Question",
                "name": "Kya 500 sq.m se chote plot par RERA ki zaroorat hoti hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Real Estate Regulation and Development Act (RERA) ke under, 500 square meters se bada land area ya 8 apartments se zyada unit wale sabhi commercial aur residential real estate projects par RERA registration mandatory hai."
                }
            },
            {
                "@type": "Question",
                "name": "Unregistered RERA project mein flat ya plot book karne par kya risk hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Unregistered RERA project mein delay handling, fund siphoning, litigation, aur legal title disputes ka 90% higher risk rehta hai. Iske alawa bank housing loan approve nahi karte."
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
                {/* Breadcrumbs */}
                <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6 flex items-center gap-2 flex-wrap">
                    <Link href="/" className="hover:text-emerald-600 transition-colors font-medium">Home</Link>
                    <span>/</span>
                    <span className="text-gray-600">Guides</span>
                    <span>/</span>
                    <span className="text-emerald-700 font-semibold">UP RERA Verification</span>
                </nav>

                {/* Main Header */}
                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                    UP RERA Registration Number Kaise Verify Kare — Official Step-by-Step Guide
                </h1>

                {/* Highlight Badge */}
                <div className="p-5 bg-emerald-50 border-l-4 border-emerald-600 rounded-r-2xl mb-8 shadow-sm flex items-start gap-4">
                    <ShieldCheck className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm text-emerald-950 font-bold">
                            Official UP Real Estate Regulatory Authority (uprera.gov.in) Guidelines 2026
                        </p>
                        <p className="text-xs text-emerald-800 mt-1">
                            Updated for homebuyers in Varanasi, Lucknow, Noida, Kanpur & all Uttar Pradesh districts.
                        </p>
                    </div>
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 space-y-8 bg-white p-6 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
                    <p className="text-gray-700 leading-relaxed text-lg">
                        Varanasi aur pooray Uttar Pradesh mein multi-story apartments, commercial complexes, ya multi-unit plotting projects mein investment karne se pehle <strong>UP RERA Registration Status</strong> verify karna kanooni roop se sabse pehla aur sabse zaroori step hai.
                    </p>

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4 flex items-center gap-3">
                        <FileCheck2 className="h-7 w-7 text-emerald-600" />
                        Step-by-Step UP RERA Verification Process
                    </h2>

                    <div className="grid gap-4 my-6">
                        <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-start gap-4">
                            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center flex-shrink-0">1</span>
                            <div>
                                <h3 className="font-bold text-gray-900 text-base mb-1">Official Portal par Jaayein</h3>
                                <p className="text-sm text-gray-600">
                                    Official government portal <a href="https://uprera.gov.in" target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-bold underline inline-flex items-center gap-1">uprera.gov.in <ExternalLink className="h-3 w-3" /></a> par open karein.
                                </p>
                            </div>
                        </div>

                        <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-start gap-4">
                            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center flex-shrink-0">2</span>
                            <div>
                                <h3 className="font-bold text-gray-900 text-base mb-1">Projects Tab Select Karein</h3>
                                <p className="text-sm text-gray-600">
                                    Top menu bar se <strong>Projects &gt; Registered Projects</strong> option par click karein.
                                </p>
                            </div>
                        </div>

                        <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-start gap-4">
                            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center flex-shrink-0">3</span>
                            <div>
                                <h3 className="font-bold text-gray-900 text-base mb-1">RERA Number ya Project Name Enter Karein</h3>
                                <p className="text-sm text-gray-600">
                                    Builder dwara diya gaya <code className="bg-emerald-100 px-2 py-0.5 rounded text-emerald-900 font-mono font-bold">UPRERAPRJXXXXX</code> format ka registration number search box mein enter karein.
                                </p>
                            </div>
                        </div>

                        <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-start gap-4">
                            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center flex-shrink-0">4</span>
                            <div>
                                <h3 className="font-bold text-gray-900 text-base mb-1">Promoter Details & Escrow Account Check Karein</h3>
                                <p className="text-sm text-gray-600">
                                    RERA certificate download karke promoter details, land encumbrance certificate, approved building layout map, aur designated <strong>70% RERA Escrow Bank Account</strong> details cross-check karein.
                                </p>
                            </div>
                        </div>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                        <AlertTriangle className="h-7 w-7 text-red-600" />
                        Warning Signs in Unregistered RERA Projects
                    </h2>
                    <ul className="space-y-3 bg-red-50/80 p-6 rounded-2xl border border-red-200 text-red-900 text-base">
                        <li className="flex items-start gap-3">
                            <span className="h-2 w-2 rounded-full bg-red-600 mt-2 flex-shrink-0"></span>
                            <span>Builder 500 sq.m (approx 5380 sq.ft) se badi zameen par bina official RERA registration number ke pre-launch sale ya booking advertisement kar raha ho.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="h-2 w-2 rounded-full bg-red-600 mt-2 flex-shrink-0"></span>
                            <span>Payment kisi personal individual account ya private firm account mein maang raha ho, na ki RERA designated escrow bank account mein.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="h-2 w-2 rounded-full bg-red-600 mt-2 flex-shrink-0"></span>
                            <span>Agreement to Sale par promised possession date aur delay penalty clause mention na ki gayi ho.</span>
                        </li>
                    </ul>

                    {/* Interlinking Navigation */}
                    <div className="my-10 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-3">Related Legal Guides & Tools</h3>
                        <div className="grid sm:grid-cols-2 gap-3 text-sm">
                            <Link href="/guides/vda-approved-plot-check" className="p-3 bg-white rounded-xl border border-gray-200 text-emerald-700 hover:border-emerald-500 font-semibold flex items-center justify-between">
                                VDA Approved Plot Check Guide <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/guides/circle-rate-varanasi-2026" className="p-3 bg-white rounded-xl border border-gray-200 text-emerald-700 hover:border-emerald-500 font-semibold flex items-center justify-between">
                                Varanasi Circle Rates 2026 <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/guides/sale-deed-vs-agreement" className="p-3 bg-white rounded-xl border border-gray-200 text-emerald-700 hover:border-emerald-500 font-semibold flex items-center justify-between">
                                Sale Deed vs Agreement Guide <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/varanasi-property-verification" className="p-3 bg-white rounded-xl border border-gray-200 text-emerald-700 hover:border-emerald-500 font-semibold flex items-center justify-between">
                                Varanasi Localities Verification Hub <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-2">
                        <HelpCircle className="h-6 w-6 text-emerald-600" />
                        Frequently Asked Questions (FAQs)
                    </h2>
                    <div className="space-y-4">
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. UP RERA Registration Number format kya hota hai?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                UP RERA project registration number <code>UPRERAPRJ</code> se start hota hai followed by digits (e.g. UPRERAPRJ12345). Yeh code uprera.gov.in portal par project verify karne ke liye use hota hai.
                            </p>
                        </div>
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Kya 500 sq.m se chote plot par RERA mandatory hai?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Real Estate Regulation Act ke under 500 sq.m se bade land plot ya 8 units se adhik wale commercial/residential projects par hi RERA mandatory hota hai.
                            </p>
                        </div>
                    </div>

                    {/* High-Converting CTA Box */}
                    <div className="bg-gradient-to-br from-emerald-900 via-gray-900 to-slate-900 text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden mt-12 border border-emerald-700/40">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

                        <div className="relative z-10 text-center max-w-2xl mx-auto">
                            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-500/30">
                                <CheckCircle2 className="h-4 w-4" /> 100% Confidential Legal Audit
                            </div>

                            <h3 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
                                Builder ko Token Money dene se pehle RERA Status Check Karein!
                            </h3>
                            <p className="text-gray-300 mb-8 text-sm md:text-base leading-relaxed">
                                Humaari legal expert team dwara RERA Title Certificate, Builder History aur Escrow Bank Account ki <span className="text-emerald-400 font-bold">FREE Preliminary Screening</span> karwayein.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <a
                                    href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20builder%20project%20ka%20UP%20RERA%20registration%20number%20aur%20escrow%20account%20verify%20karwana%20hai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black px-8 py-4 rounded-xl transition-all shadow-xl hover:scale-[1.02] text-base"
                                >
                                    Verify RERA Status on WhatsApp →
                                </a>
                                <a
                                    href="tel:+918400565666"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-4 rounded-xl transition-colors text-base border border-white/20"
                                >
                                    <PhoneCall className="h-4 w-4" /> Call Hotline
                                </a>
                            </div>

                            <div className="mt-6 flex flex-wrap justify-center items-center gap-6 text-xs text-gray-400 font-medium">
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-400" /> Free Preliminary Report</span>
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-400" /> Response in 15 Mins</span>
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-400" /> Official UP Land Records</span>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        </main>
    );
}
