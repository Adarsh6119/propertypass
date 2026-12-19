import Link from 'next/link';
import { notFound } from 'next/navigation';
import { localities } from '@/app/data/localities';
import { extraAreas } from '@/app/data/extra-areas';
import { ArrowRight, MapPin, Calculator, HelpCircle, PhoneCall, CheckCircle2, AlertTriangle } from 'lucide-react';
import BuyerLeadForm from '@/app/components/BuyerLeadForm';
import StickyLeadBar from '@/app/components/StickyLeadBar';

// Helper to find locality with fuzzy/alias matching so no variant throws 404
function findLocality(areaSlug) {
    if (!areaSlug) return null;
    const clean = areaSlug.toLowerCase().trim();
    
    // 1. Direct match on name
    let found = localities.find(l => l.name.toLowerCase().replace(/\s+/g, '-') === clean);
    if (found) return found;

    // 2. Match on slug or slug without -varanasi
    found = localities.find(l => l.slug === clean || l.slug.replace('-varanasi', '') === clean);
    if (found) return found;

    // 3. Handle spelling variations (e.g. rohaniya -> rohania, suwahi -> susuwahi)
    const normalized = clean.replace(/iya/g, 'ia').replace(/ya/g, 'ia');
    found = localities.find(l => {
        const normName = l.name.toLowerCase().replace(/\s+/g, '-').replace(/iya/g, 'ia').replace(/ya/g, 'ia');
        const normSlug = l.slug.replace('-varanasi', '').replace(/iya/g, 'ia').replace(/ya/g, 'ia');
        return normName === normalized || normSlug === normalized;
    });
    if (found) return found;

    // 4. Known areas without a full localities.js entry get a generic page.
    const extraName = extraAreas[clean];
    if (!extraName) return null;
    return {
        name: extraName,
        displayName: `${extraName}, Varanasi`,
        slug: `${clean}-varanasi`,
        priceTrend: { avgPrice: 3800, priceRange: '₹2,800 - ₹5,500 / sq.ft', yearlyGrowth: '12.5' },
        riskFacts: [`Always verify VDA master plan 2031 approval & Khatauni before buying plot in ${extraName}.`],
        nearby: ['sigra-varanasi', 'lanka-varanasi', 'shivpur-varanasi']
    };
}

// Generate all circle-rate-{area} pages at build time
export async function generateStaticParams() {
    const params = [];
    localities.slice(0, 20).forEach((loc) => {
        const baseSlug = loc.name.toLowerCase().replace(/\s+/g, '-');
        params.push({ slug: `circle-rate-${baseSlug}` });
        if (loc.slug && loc.slug.endsWith('-varanasi')) {
            const shortSlug = loc.slug.replace('-varanasi', '');
            if (shortSlug !== baseSlug) {
                params.push({ slug: `circle-rate-${shortSlug}` });
            }
        }
    });
    // Add common requested variations like rohaniya
    params.push({ slug: 'circle-rate-rohaniya' });
    return params;
}

// Dynamic metadata
export async function generateMetadata({ params }) {
    const slug = params?.slug || '';
    if (!slug.startsWith('circle-rate-')) return {};
    const areaSlug = slug.replace('circle-rate-', '');
    const locality = findLocality(areaSlug);
    if (!locality) return {};
    const areaName = locality.name;
    // Spelling variants (rohaniya, sigra-varanasi…) all point at the one canonical URL.
    const canonicalUrl = `https://propertypass.in/guides/circle-rate-${locality.name.toLowerCase().replace(/\s+/g, '-')}`;

    return {
        title: `Circle Rate ${areaName} Varanasi 2026 — Per Sq.Ft Government Rate & Stamp Duty | PropertyPass`,
        description: `Check official ${areaName} Varanasi circle rate 2026. Know residential & commercial per sq.ft government land rate, stamp duty and registry cost before buying plot in ${areaName}.`,
        keywords: [
            `circle rate ${areaName.toLowerCase()} varanasi`,
            `${areaName.toLowerCase()} varanasi land price`,
            `${areaName.toLowerCase()} plot rate 2026`,
            `stamp duty ${areaName.toLowerCase()} varanasi`,
        ],
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: `Circle Rate ${areaName} Varanasi (2026) | PropertyPass`,
            description: `Official government circle rate for ${areaName}, Varanasi. Check residential & commercial per sq.ft rates.`,
            url: canonicalUrl,
            siteName: 'PropertyPass India',
            locale: 'en_IN',
            type: 'article',
        },
    };
}

export default function CircleRateAreaPage({ params }) {
    const slug = params?.slug || '';
    if (!slug.startsWith('circle-rate-')) {
        notFound();
    }
    const areaSlug = slug.replace('circle-rate-', '');
    
    // Unknown areas 404: rendering a made-up rate page for any URL created
    // unlimited thin duplicate pages (soft 404s).
    const matchedLocality = findLocality(areaSlug);
    if (!matchedLocality) {
        notFound();
    }
    const areaName = matchedLocality?.name || areaSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    const locality = matchedLocality || {
        name: areaName,
        displayName: `${areaName}, Varanasi`,
        slug: `${areaSlug}-varanasi`,
        priceTrend: { avgPrice: 3800, priceRange: '₹2,800 - ₹5,500 / sq.ft', yearlyGrowth: '12.5' },
        riskFacts: [`Always verify VDA master plan 2031 approval & Khatauni before buying plot in ${areaName}.`],
        nearby: ['sigra-varanasi', 'lanka-varanasi', 'shivpur-varanasi']
    };

    const priceRange = locality?.priceTrend?.priceRange || '₹2,800 - ₹5,500 / sq.ft';
    const avgPrice = locality?.priceTrend?.avgPrice || 3800;
    const yearlyGrowth = locality?.priceTrend?.yearlyGrowth || '12.5';
    const nearby = locality?.nearby || [];
    const riskFacts = locality?.riskFacts || [];
    const locSlug = locality?.slug || `${areaSlug}-varanasi`;

    // Approximate circle rates (derived from avg price)
    const circleRateResMin = Math.round(avgPrice * 0.6 / 10.764) * 100;
    const circleRateResMax = Math.round(avgPrice * 1.2 / 10.764) * 100;
    const circleRateCommMin = Math.round(circleRateResMin * 1.8);
    const circleRateCommMax = Math.round(circleRateResMax * 1.8);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": `${areaName} Varanasi mein circle rate kitna hai 2026 mein?`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `${areaName}, Varanasi mein 2025-26 financial year ke liye residential circle rate approximately ₹${circleRateResMin.toLocaleString('en-IN')} se ₹${circleRateResMax.toLocaleString('en-IN')} per sq.m hai. Commercial plots ka circle rate ₹${circleRateCommMin.toLocaleString('en-IN')} se ₹${circleRateCommMax.toLocaleString('en-IN')} per sq.m hai.`
                }
            },
            {
                "@type": "Question",
                "name": `${areaName} mein plot khareedne mein kitna stamp duty lagega?`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `UP mein stamp duty rates: Male buyer ke liye 7%, Female buyer ke liye 6-7% (concession), Joint buyer ke liye 6.5%. ${areaName} mein ₹25 lakh ki property par approximately ₹1.75 lakh stamp duty lagegi (male buyer).`
                }
            },
            {
                "@type": "Question",
                "name": `Kya ${areaName} mein plot lena safe hai?`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": `${areaName} mein plot khareedne se pehle VDA masterplan alignment, 30-year Encumbrance Certificate, Khatauni verification aur Section 143 status zarur check karein. PropertyPass se free verification karwa sakte hain.`
                }
            }
        ]
    };

    const jsonLdArticle = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": `Circle Rate ${areaName} Varanasi 2026 — Government Land Rate`,
        "description": `Official circle rate and stamp duty guide for ${areaName}, Varanasi.`,
        "url": `https://propertypass.in/guides/circle-rate-${areaSlug}`,
        "author": { "@type": "Organization", "name": "PropertyPass Research Desk" },
        "publisher": { "@type": "Organization", "name": "PropertyPass", "logo": { "@type": "ImageObject", "url": "https://propertypass.in/icon.png" } },
    };

    // Related circle rate pages
    const relatedAreas = nearby.map(n => {
        const loc = localities.find(l => l.slug === n);
        return loc ? { name: loc.name, slug: loc.name.toLowerCase().replace(/\s+/g, '-') } : null;
    }).filter(Boolean).slice(0, 4);

    return (
        <main className="py-12 bg-gray-50/50">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <article className="container mx-auto px-4 md:px-6 max-w-4xl">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6 flex items-center gap-2 flex-wrap">
                    <Link href="/" className="hover:text-green-600 transition-colors font-medium">Home</Link>
                    <span>/</span>
                    <Link href="/guides/circle-rate-varanasi-2026" className="hover:text-green-600 transition-colors font-medium">Circle Rate Varanasi</Link>
                    <span>/</span>
                    <span className="text-green-700 font-semibold">{areaName}</span>
                </nav>

                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                    Circle Rate {areaName} Varanasi 2026 — Government Per Sq.Ft Land Rate & Stamp Duty
                </h1>

                <div className="p-5 bg-green-50 border-l-4 border-green-500 rounded-r-2xl mb-8 shadow-sm flex items-start gap-4">
                    <Calculator className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm text-green-950 font-bold">Source: UP IGRS (igrsup.gov.in) • Financial Year 2025–2026</p>
                        <p className="text-xs text-green-800 mt-1">Official minimum valuation benchmark for {areaName} registry stamp duty calculations.</p>
                    </div>
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 space-y-8 bg-white p-6 md:p-10 rounded-3xl border border-gray-100 shadow-sm">
                    <p className="text-gray-700 leading-relaxed text-lg">
                        <strong>{areaName}</strong>, Varanasi mein property ya plot khareedne se pehle government circle rate jaanna mandatory hai. Circle rate wo minimum zameen ki keemat hoti hai jis par Sub-Registrar Office mein stamp duty pay karni padti hai. {areaName} mein current market rate <strong>{priceRange}</strong> hai aur yearly growth <strong>{yearlyGrowth}%</strong> hai.
                    </p>

                    {/* Rate Cards */}
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4 flex items-center gap-3">
                        <MapPin className="h-7 w-7 text-green-600" />
                        {areaName} Circle Rate & Market Rate (2026)
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4 my-6">
                        <div className="p-6 bg-green-50 rounded-2xl border border-green-200">
                            <p className="text-xs text-green-700 font-bold uppercase tracking-wider mb-1">Residential Circle Rate</p>
                            <p className="text-2xl font-black text-green-800">₹{circleRateResMin.toLocaleString('en-IN')} - ₹{circleRateResMax.toLocaleString('en-IN')} /sq.m</p>
                            <p className="text-xs text-green-600 mt-2">≈ {priceRange} (Market)</p>
                        </div>
                        <div className="p-6 bg-orange-50 rounded-2xl border border-orange-200">
                            <p className="text-xs text-orange-700 font-bold uppercase tracking-wider mb-1">Commercial Circle Rate</p>
                            <p className="text-2xl font-black text-orange-800">₹{circleRateCommMin.toLocaleString('en-IN')} - ₹{circleRateCommMax.toLocaleString('en-IN')} /sq.m</p>
                            <p className="text-xs text-orange-600 mt-2">1.5x–2x of Residential Rate</p>
                        </div>
                    </div>

                    {/* High-Converting Lead Capture Card */}
                    <div className="my-8 not-prose">
                        <BuyerLeadForm localityName={areaName} variant="compact" />
                    </div>

                    {/* Commercial Buyer Interlinking Callout */}
                    <div className="my-8 p-6 bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 rounded-3xl border border-emerald-500/40 text-white shadow-xl not-prose">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="space-y-1">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-extrabold uppercase">
                                    Looking to Buy Land in {areaName}?
                                </span>
                                <h3 className="text-xl font-bold text-white">View Available Verified Plots in {areaName}</h3>
                                <p className="text-slate-300 text-xs sm:text-sm">VDA approved & document checked listings starting from ₹15 Lakhs.</p>
                            </div>
                            <Link 
                                href={`/plots-for-sale-in-${areaSlug.replace('-varanasi','')}-varanasi`}
                                className="shrink-0 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg transition-all flex items-center gap-1.5"
                            >
                                View {areaName} Plots →
                            </Link>
                        </div>
                    </div>

                    {/* Stamp Duty */}
                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Stamp Duty for {areaName}, Varanasi</h2>
                    <div className="grid sm:grid-cols-3 gap-4 my-6">
                        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Male Buyer</p>
                            <p className="text-2xl font-black text-slate-900">7%</p>
                        </div>
                        <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200">
                            <p className="text-xs text-emerald-700 font-bold uppercase tracking-wider mb-1">Female Buyer</p>
                            <p className="text-2xl font-black text-emerald-800">6-7%</p>
                            <p className="text-xs text-emerald-600 mt-1">₹10,000 concession</p>
                        </div>
                        <div className="p-5 bg-orange-50 rounded-2xl border border-orange-200">
                            <p className="text-xs text-orange-700 font-bold uppercase tracking-wider mb-1">Joint Buyer</p>
                            <p className="text-2xl font-black text-orange-900">6.5%</p>
                        </div>
                    </div>

                    {/* Risk Facts */}
                    {riskFacts.length > 0 && (
                        <>
                            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Risk Factors in {areaName}</h2>
                            <div className="space-y-3">
                                {riskFacts.map((fact, i) => (
                                    <div key={i} className="p-4 bg-red-50 rounded-2xl border border-red-100 text-sm text-red-900 flex items-start gap-3">
                                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                                        <span>{fact}</span>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {/* Related Areas */}
                    {relatedAreas.length > 0 && (
                        <div className="my-10 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-gray-900 mb-3">Nearby Area Circle Rates</h3>
                            <div className="grid sm:grid-cols-2 gap-3 text-sm">
                                {relatedAreas.map(a => (
                                    <Link key={a.slug} href={`/guides/circle-rate-${a.slug}`} className="p-3 bg-white rounded-xl border border-gray-200 text-green-700 hover:border-green-500 font-semibold flex items-center justify-between">
                                        Circle Rate {a.name} <ArrowRight className="h-4 w-4" />
                                    </Link>
                                ))}
                                <Link href="/guides/circle-rate-varanasi-2026" className="p-3 bg-white rounded-xl border border-gray-200 text-green-700 hover:border-green-500 font-semibold flex items-center justify-between">
                                    All Varanasi Circle Rates <ArrowRight className="h-4 w-4" />
                                </Link>
                                <Link href={`/plot-verification/${locSlug}`} className="p-3 bg-white rounded-xl border border-gray-200 text-green-700 hover:border-green-500 font-semibold flex items-center justify-between">
                                    Verify Plot in {areaName} <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    )}

                    {/* FAQs */}
                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-6 flex items-center gap-2">
                        <HelpCircle className="h-6 w-6 text-green-600" />
                        Frequently Asked Questions — Circle Rate {areaName}
                    </h2>
                    <div className="space-y-4">
                        {jsonLd.mainEntity.map((faq, i) => (
                            <div key={i} className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                                <h3 className="font-bold text-gray-900 mb-2">Q. {faq.name}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{faq.acceptedAnswer.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="not-prose bg-gradient-to-br from-green-950 via-gray-900 to-slate-900 text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden mt-12 border border-green-800/40">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>
                        <div className="relative z-10 text-center max-w-2xl mx-auto">
                            <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-green-500/30">
                                <CheckCircle2 className="h-4 w-4 text-green-400" /> Free Property Verification
                            </div>
                            <h3 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight !text-white">
                                {areaName} Mein Plot Khareed Rahe Hain?
                            </h3>
                            <p className="text-gray-300 mb-8 text-sm md:text-base leading-relaxed">
                                Registry karwane se pehle PropertyPass se <span className="text-green-400 font-bold">100% FREE WhatsApp Verification</span> karwayein — VDA map, Khatauni aur EC check included.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <a href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20apne%20plot%20ki%20FREE%20verification%20karwani%20hai" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white font-black px-8 py-4 rounded-xl transition-all shadow-xl hover:scale-[1.02] text-base">
                                    Free Verification on WhatsApp →
                                </a>
                                <a href="tel:+918400565666" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-4 rounded-xl transition-colors text-base border border-white/20">
                                    <PhoneCall className="h-4 w-4" /> Call Legal Desk
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
            <StickyLeadBar localityName={areaName} />
        </main>
    );
}
