import Link from 'next/link';
import { FileText, ShieldCheck, ArrowRight, PhoneCall, HelpCircle, Table, CheckCircle2, AlertOctagon } from 'lucide-react';

export const metadata = {
    title: 'Sale Deed vs Sale Agreement (Bainama vs Ekrarnama) — Legal Differences | PropertyPass',
    description: 'Understand differences between Sale Deed (Bainama) and Agreement to Sell (Ekrarnama). Check ownership transfer, stamp duty, mutation & 30-year chain of title rules.',
    keywords: [
        'Sale deed vs sale agreement',
        'Bainama aur ekrarnama mein farak',
        'Agreement to sell legality in UP',
        'Khatauni mutation sale deed',
        'Property title deed verification',
        'Sub registrar office registry UP'
    ],
    alternates: {
        canonical: 'https://propertypass.in/guides/sale-deed-vs-agreement',
    },
    openGraph: {
        title: 'Sale Deed vs Sale Agreement (Bainama vs Ekrarnama) — Legal Comparison',
        description: 'Complete legal guide on ownership rights, stamp duty differences, and title chain verification in Uttar Pradesh.',
        url: 'https://propertypass.in/guides/sale-deed-vs-agreement',
        siteName: 'PropertyPass India',
        locale: 'en_IN',
        type: 'article',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Sale Deed vs Sale Agreement — Know Your Rights Before Buying Land',
        description: 'Why Sale Agreement alone does NOT give you ownership. Verify title deed chain with legal experts.',
    },
};

export default function SaleDeedGuidePage() {
    const jsonLdArticle = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "Sale Deed vs Sale Agreement — Kya Farak Hai?",
        "description": "Comprehensive legal comparison between Bainama (Sale Deed) and Ekrarnama (Sale Agreement) for property buyers in Uttar Pradesh.",
        "url": "https://propertypass.in/guides/sale-deed-vs-agreement",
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
        "mainEntityOfPage": "https://propertypass.in/guides/sale-deed-vs-agreement"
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
                "name": "Sale Deed vs Sale Agreement",
                "item": "https://propertypass.in/guides/sale-deed-vs-agreement"
            }
        ]
    };

    const jsonLdFaq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Kya Sale Agreement se property ownership milti hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nahi, Sale Agreement (Ekrarnama) sirf future mein property sale karne ka legal contract hai. Complete legal ownership transfer tabhi hota hai jab Sub-Registrar Office mein Sale Deed (Bainama) execute aur register hoti hai."
                }
            },
            {
                "@type": "Question",
                "name": "Ekrarnama ke baad seller mookar jaye toh kya hoga?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Registered Ekrarnama hone par aap civil court mein Specific Performance of Contract suit file kar sakte hain, par Notarized Ekrarnama hone par enforcement difficult aur expensive ho sakti hai."
                }
            },
            {
                "@type": "Question",
                "name": "Title Deed Chain verification kyo zaroori hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Pichle 30 saal ke purna sale deeds aur mutation records verification se yeh confirm hota hai ki zameen par koi purana legal dispute, bank loan mortgage, ya double registry ka fraud toh nahi hai."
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
                    <Link href="/" className="hover:text-amber-600 transition-colors font-medium">Home</Link>
                    <span>/</span>
                    <span className="text-gray-600">Guides</span>
                    <span>/</span>
                    <span className="text-amber-700 font-semibold">Sale Deed vs Sale Agreement</span>
                </nav>

                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                    Sale Deed vs Sale Agreement (Bainama vs Ekrarnama) — Legal Differences Explained
                </h1>

                <div className="p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-2xl mb-8 shadow-sm flex items-start gap-4">
                    <FileText className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm text-amber-950 font-bold">
                            Property Ownership & Legal Title Deed Audit Guide (Transfer of Property Act)
                        </p>
                        <p className="text-xs text-amber-800 mt-1">
                            Essential reading before advancing token money or signing agreements in Uttar Pradesh.
                        </p>
                    </div>
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 space-y-8 bg-white p-6 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
                    <p className="text-gray-700 leading-relaxed text-lg">
                        Property khareedte samay sabse zyada log <strong>Agreement to Sell (Ekrarnama)</strong> aur <strong>Sale Deed (Bainama)</strong> ke beech confuse hote hain. In dono documents mein zameen-aasmaan ka kanooni farak hota hai.
                    </p>

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4 flex items-center gap-3">
                        <Table className="h-7 w-7 text-amber-600" />
                        Detailed Legal Comparison Table
                    </h2>

                    <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-gray-200 shadow-sm">
                        <table className="min-w-full bg-white text-left border-collapse">
                            <thead className="bg-slate-900 text-white">
                                <tr>
                                    <th className="py-4 px-5 font-bold text-sm !text-white">Feature / Aspect</th>
                                    <th className="py-4 px-5 font-bold text-sm !text-white">Sale Agreement (Ekrarnama)</th>
                                    <th className="py-4 px-5 font-bold text-sm !text-white">Sale Deed (Bainama)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 text-sm">
                                <tr>
                                    <td className="py-4 px-5 font-bold text-gray-900">Legal Ownership Transfer</td>
                                    <td className="py-4 px-5 text-red-600 font-semibold">Nahi hota (Sirf future transfer ka agreement)</td>
                                    <td className="py-4 px-5 text-emerald-700 font-bold">100% Legal Ownership Transfer hota hai</td>
                                </tr>
                                <tr className="bg-gray-50/60">
                                    <td className="py-4 px-5 font-bold text-gray-900">Stamp Duty Requirement</td>
                                    <td className="py-4 px-5 text-gray-700">Nominal Stamp (₹100 - ₹1,000)</td>
                                    <td className="py-4 px-5 font-bold text-slate-900">Full Official Stamp Duty (6% - 7%)</td>
                                </tr>
                                <tr>
                                    <td className="py-4 px-5 font-bold text-gray-900">Registration Location</td>
                                    <td className="py-4 px-5 text-gray-700">Notarized ya Sub-Registrar Office</td>
                                    <td className="py-4 px-5 font-bold text-emerald-700">Sub-Registrar Office mein mandatory</td>
                                </tr>
                                <tr className="bg-gray-50/60">
                                    <td className="py-4 px-5 font-bold text-gray-900">Revenue Mutation (Dakhil-Kharij)</td>
                                    <td className="py-4 px-5 text-red-600 font-semibold">Nahi ho sakta (Khatauni update nahi hoti)</td>
                                    <td className="py-4 px-5 text-emerald-700 font-bold">Tehsildar court dakhil-kharij ka base document</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4 flex items-center gap-3">
                        <AlertOctagon className="h-7 w-7 text-amber-600" />
                        Critical Advice for Property Buyers
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Sirf Sale Agreement banwa kar payment kar dena kanooni roop se aapko zameen ka owner nahi banata. Jab tak Sub-Registrar office mein full Sale Deed execute hokar Tehsil mein dakhil-kharij (mutation) complete na ho jaye, ownership transfer complete nahi maana jata.
                    </p>

                    {/* Interlinking Navigation */}
                    <div className="my-10 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-3">Related Property Legal Resources</h3>
                        <div className="grid sm:grid-cols-2 gap-3 text-sm">
                            <Link href="/guides/up-rera-verification" className="p-3 bg-white rounded-xl border border-gray-200 text-amber-700 hover:border-amber-500 font-semibold flex items-center justify-between">
                                UP RERA Verification Guide <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/guides/vda-approved-plot-check" className="p-3 bg-white rounded-xl border border-gray-200 text-amber-700 hover:border-amber-500 font-semibold flex items-center justify-between">
                                VDA Approved Plot Check Guide <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/guides/circle-rate-varanasi-2026" className="p-3 bg-white rounded-xl border border-gray-200 text-amber-700 hover:border-amber-500 font-semibold flex items-center justify-between">
                                Varanasi Circle Rates 2026 <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link href="/varanasi-property-verification" className="p-3 bg-white rounded-xl border border-gray-200 text-amber-700 hover:border-amber-500 font-semibold flex items-center justify-between">
                                Search Verified Localities in Varanasi <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    {/* FAQs */}
                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-2">
                        <HelpCircle className="h-6 w-6 text-amber-600" />
                        Frequently Asked Questions (FAQs)
                    </h2>
                    <div className="space-y-4">
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Kya Sale Agreement se ownership milti hai?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Nahi, Sale Agreement (Ekrarnama) sirf future mein sale deed execute karne ka legal contract hota hai. Main title transfer Sale Deed registration se hi hota hai.
                            </p>
                        </div>
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Title Deed Chain Audit (30 Years) kyo zaroori hai?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                30 saal ke purane Bainama aur Khatauni records check karne se seller ka clear title verified hota hai aur bank mortgages ya boundary fraud ka khatra khatam hota hai.
                            </p>
                        </div>
                    </div>

                    {/* High-Converting CTA Box */}
                    <div className="bg-gradient-to-br from-amber-950 via-gray-900 to-slate-900 text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden mt-12 border border-amber-800/40">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

                        <div className="relative z-10 text-center max-w-2xl mx-auto">
                            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-amber-500/30">
                                <CheckCircle2 className="h-4 w-4" /> 30-Year Title Chain Audit
                            </div>

                            <h3 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
                                Purane Title Deeds & Bainama Legal Documents Check Karayein!
                            </h3>
                            <p className="text-gray-300 mb-8 text-sm md:text-base leading-relaxed">
                                Zameen registry se pehle seller ki 30-year chain of title deed, encumbrance certificate aur Khatauni mutation ki <span className="text-amber-400 font-bold">Free Preliminary Legal Review</span> karwayein.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <a
                                    href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20Sale%20Deed%20aur%20Title%20Deed%20chain%20verify%20karwani%20hai"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-amber-600 hover:bg-amber-500 text-white font-black px-8 py-4 rounded-xl transition-all shadow-xl hover:scale-[1.02] text-base"
                                >
                                    Verify Title Chain on WhatsApp →
                                </a>
                                <a
                                    href="tel:+918400565666"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-4 rounded-xl transition-colors text-base border border-white/20"
                                >
                                    <PhoneCall className="h-4 w-4" /> Call Legal Desk
                                </a>
                            </div>

                            <div className="mt-6 flex flex-wrap justify-center items-center gap-6 text-xs text-gray-400 font-medium">
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-amber-400" /> 30-Year Sub-Registrar Records</span>
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-amber-400" /> Encumbrance Check</span>
                                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-amber-400" /> Free Preliminary Report</span>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        </main>
    );
}
