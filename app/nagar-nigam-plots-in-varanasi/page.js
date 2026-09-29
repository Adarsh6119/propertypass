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
import { Card, CardContent } from '@/components/ui/card';
import {
    Shield, CheckCircle2, MapPin, Scale, HelpCircle,
    Award, ArrowRight, ChevronRight, AlertTriangle, ExternalLink,
    FileCheck, Building2, Phone, MessageCircle, Clock, Map, Check
} from 'lucide-react';

export const revalidate = 3600; // ISR 1 hour — DO NOT use force-static here, it breaks async DB fetching

export async function generateMetadata() {
    const title = "Nagar Nigam Plots in Varanasi | Freehold Land in All Areas";
    const description = "Looking for a Nagar Nigam plot in Varanasi? We help you find freehold, clear-title land across Sigra, Lanka, Sunderpur, Sarnath, Ramnagar, Rajatalab and every other locality — with full document verification and registry support.";
    const pageUrl = "https://propertypass.in/nagar-nigam-plots-in-varanasi";

    return {
        title,
        description,
        keywords: [
            "nagar nigam plots in varanasi",
            "varanasi nagar nigam land for sale",
            "freehold plot inside nagar nigam limits varanasi",
            "buy land inside varanasi municipal corporation boundary",
            "nagar nigam vs vda plot varanasi",
            "sigra lanka sunderpur sarnath nagar nigam plots",
            "rajatalab ramnagar plots varanasi"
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

export default async function NagarNigamPlotsPage() {
    const initialProps = await getInitialProperties();
    // Filter properties for VDA approval or verified status to display prominently near top
    const vdaProps = initialProps.filter(p => p.vda_approval_number || p.verification_status === 'verified');

    const pageUrl = "https://propertypass.in/nagar-nigam-plots-in-varanasi";

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What is the difference between a Nagar Nigam plot and a VDA plot?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "A Nagar Nigam plot sits inside the municipal corporation boundary, which is what gives you water, sewer and house tax records. VDA is a separate body that approves layouts and sanctions building plans. The two are not alternatives — a good plot is usually clear on both counts, and you should check each separately."
                }
            },
            {
                "@type": "Question",
                "name": "Can I get a home loan on land inside Nagar Nigam limits?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Generally yes. Most banks and housing finance companies are comfortable lending against freehold, clear-title land inside municipal limits. Final approval still depends on the lender's policy, your eligibility and the specific documents, so speak to your bank early rather than after you have paid a token amount."
                }
            },
            {
                "@type": "Question",
                "name": "How large is the Nagar Nigam area in Varanasi?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The corporation covers the city across five zones — Adampur, Bhelupur, Dashashwamedh, Kotwali and Varunapar — spanning hundreds of wards from the old city near the ghats out to the newer developed areas."
                }
            },
            {
                "@type": "Question",
                "name": "How do I verify a plot before buying?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Ask for the khatauni and khasra copy, the original registry, the mutation certificate and the Nagar Nigam house tax receipt. Then obtain an encumbrance certificate from the Sub-Registrar's office and have an advocate run a title search going back thirty years. It costs something and it takes time, and it is worth both."
                }
            },
            {
                "@type": "Question",
                "name": "Is it a bad idea to buy outside Nagar Nigam limits?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Not necessarily, but you should know what you are trading away. Civic services, map sanction and bank loans are all harder outside municipal limits, and resale takes longer. Find out exactly which boundary the plot falls in before you commit to anything."
                }
            },
            {
                "@type": "Question",
                "name": "What does registry cost?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Stamp duty plus a 1% registration fee, calculated on the circle rate or sale value, whichever is higher. Under current rules in UP, stamp duty is 7% for male buyers, 6% for female buyers, and 6.5% for joint male and female ownership."
                }
            }
        ]
    };

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "RealEstateAgent",
        "name": "PropertyPass Varanasi",
        "image": "https://propertypass.in/icon.png",
        "url": pageUrl,
        "telephone": "+918400565666",
        "email": "helppropertypass@gmail.com",
        "priceRange": "₹500 - ₹18000 per sq.ft",
        "areaServed": {
            "@type": "City",
            "name": "Varanasi"
        },
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Sigra - Mahmoorganj Road",
            "addressLocality": "Varanasi",
            "addressRegion": "UP",
            "postalCode": "221010",
            "addressCountry": "IN"
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
            ],
            "opens": "09:00",
            "closes": "19:00"
        }
    };

    return (
        <main className="bg-slate-50 min-h-screen font-sans selection:bg-green-100 selection:text-green-900">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
            />

            <Header />
            <StickyLeadBar />

            <div className="pt-24 pb-20 space-y-16">
                {/* Hero / Opening Section */}
                <section className="bg-gradient-to-br from-green-950 via-gray-900 to-slate-900 text-white py-16 px-4 sm:px-6 rounded-3xl container mx-auto max-w-6xl shadow-2xl relative overflow-hidden">
                    <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
                        <div className="lg:col-span-7 space-y-6">
                            <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-300 border border-green-500/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                <Award className="w-4 h-4 text-green-400" /> PropertyPass Verified Service
                            </div>

                            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                                Nagar Nigam Plots in <span className="text-green-400">Varanasi</span>
                            </h1>

                            <p className="text-lg sm:text-xl text-green-300 font-semibold leading-snug">
                                Freehold, clear-title land inside Varanasi Nagar Nigam limits — from the old city lanes to the growing outer belts.
                            </p>

                            <div className="text-gray-300 text-sm sm:text-base leading-relaxed space-y-3">
                                <p>
                                    Buying land in Varanasi comes down to one question that decides everything else: <strong>does the plot fall inside Nagar Nigam limits or outside them?</strong> That single line on the paperwork affects your water connection, your building permission, your bank loan, and what the plot will be worth ten years from now.
                                </p>
                                <p>
                                    We work only with plots that sit inside the Varanasi Nagar Nigam boundary — verified on paper before we ever show them to you. Whether you are looking near Assi Ghat, along the Ramnagar side of the river, or out towards Rajatalab where prices still make sense, we can show you what is genuinely available and what the documents actually say.
                                </p>
                            </div>

                            {/* CTAs */}
                            <div className="flex flex-wrap items-center gap-4 pt-2">
                                <a
                                    href="tel:+918400565666"
                                    className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-green-500/25 transition-all text-sm"
                                >
                                    <Phone className="w-4 h-4" /> Call Now: +91 84005 65666
                                </a>
                                <a
                                    href="https://wa.me/918400565666?text=Hi,%20I%20am%20looking%20for%20a%20verified%20Nagar%20Nigam%20plot%20in%20Varanasi."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-200 border border-emerald-500/40 font-bold px-6 py-3.5 rounded-xl transition-all text-sm"
                                >
                                    <MessageCircle className="w-4 h-4 text-emerald-400" /> Talk on WhatsApp
                                </a>
                            </div>

                            {/* Trust points */}
                            <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                                <div className="flex items-center gap-2 text-gray-300 font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                                    <span>Freehold land</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-300 font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                                    <span>Bank loan support</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-300 font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                                    <span>Registry assistance</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-300 font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                                    <span>45+ localities covered</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <BuyerLeadForm localityName="Nagar Nigam Plots Varanasi" variant="compact" />
                        </div>
                    </div>
                </section>

                {/* PROMINENT VDA & NAGAR NIGAM PROPERTY LISTINGS (Show high near top as requested) */}
                <div className="container mx-auto px-4 max-w-6xl space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                        <div>
                            <Badge className="bg-green-100 text-green-800 font-bold mb-1">Featured Inventory</Badge>
                            <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                                VDA Approved & Nagar Nigam Plots Available Now
                            </h2>
                            <p className="text-gray-600 text-sm mt-1">
                                Verified clear-title plots inside Varanasi municipal limits with complete paper trails.
                            </p>
                        </div>
                        <Link href="/vda-approved-hub" className="inline-flex items-center gap-2 text-green-700 font-bold text-sm hover:text-green-800">
                            Explore VDA Hub <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <LivePropertyGrid
                        localityName="Varanasi Nagar Nigam Limits"
                        initialProperties={vdaProps.length > 0 ? vdaProps : initialProps}
                        showHeading={false}
                    />
                    <StaticPropertyList properties={vdaProps.length > 0 ? vdaProps : initialProps} localityName="Varanasi Nagar Nigam Limits" />
                </div>

                {/* What Is a Nagar Nigam Plot? */}
                <section className="container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-sm space-y-6">
                        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-200">
                            <Building2 className="w-4 h-4" /> Municipal Boundary Clarity
                        </div>

                        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                            What Is a Nagar Nigam Plot?
                        </h2>

                        <div className="prose prose-slate max-w-none text-gray-700 leading-relaxed space-y-4 text-base md:text-lg">
                            <p>
                                <strong>Varanasi Nagar Nigam</strong> is the municipal corporation that runs the city. It handles the things you notice every day — piped water, sewer lines, roads, street lights, garbage collection — and the things you notice once a year, like house tax. Land that falls inside its boundary is what people in Varanasi commonly call a <strong>&quot;Nagar Nigam plot.&quot;</strong>
                            </p>
                            <p>
                                The contrast is with land that sits under a <strong>Gram Sabha</strong> or is still recorded as agricultural. That land can be cheaper, sometimes dramatically so, but civic services are not guaranteed, construction permission is harder to obtain, and most banks are reluctant to lend against it.
                            </p>
                            <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-2xl text-amber-900 font-medium text-sm md:text-base space-y-2">
                                <p className="font-bold flex items-center gap-2 text-amber-950">
                                    <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" /> Note on VDA vs. Nagar Nigam:
                                </p>
                                <p>
                                    The <strong>Varanasi Development Authority (VDA)</strong> is separate from the Nagar Nigam. VDA approves layouts and sanctions building plans. The Nagar Nigam handles civic services and property tax. A plot that is clean on both sides is what you want, and we check both before recommending anything.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Buy Inside Nagar Nigam Limits */}
                <section className="container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="text-center space-y-3">
                        <Badge className="bg-green-100 text-green-800 font-bold px-4 py-1">Key Advantages</Badge>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                            Why Buy Inside Nagar Nigam Limits
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
                            Six concrete reasons why municipal boundary land commands better safety, utility, and long-term capital appreciation.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white">
                            <CardContent className="p-0 space-y-3">
                                <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center font-bold">
                                    <FileCheck className="w-6 h-6 text-green-700" />
                                </div>
                                <h3 className="text-lg font-extrabold text-gray-900">Clean records</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Registry, khatauni and municipal tax records line up seamlessly, which means fewer legal disputes or surprises later.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white">
                            <CardContent className="p-0 space-y-3">
                                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                                    <Building2 className="w-6 h-6 text-blue-700" />
                                </div>
                                <h3 className="text-lg font-extrabold text-gray-900">Civic services already exist</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Piped water supply, sewer network lines, and electricity connections are already available rather than empty promises.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white">
                            <CardContent className="p-0 space-y-3">
                                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                                    <Shield className="w-6 h-6 text-amber-700" />
                                </div>
                                <h3 className="text-lg font-extrabold text-gray-900">Loans are easier</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Nationalized banks (SBI, PNB) and housing finance companies are far more comfortable lending against freehold land inside municipal limits.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white">
                            <CardContent className="p-0 space-y-3">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                                    <Map className="w-6 h-6 text-emerald-700" />
                                </div>
                                <h3 className="text-lg font-extrabold text-gray-900">Building permission is straightforward</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Getting a house map sanctioned by VDA and municipal authorities follows a known, standardized process rather than an uphill struggle.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white">
                            <CardContent className="p-0 space-y-3">
                                <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                                    <Award className="w-6 h-6 text-purple-700" />
                                </div>
                                <h3 className="text-lg font-extrabold text-gray-900">Better resale value</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Buyers three to five years from now will ask the exact same municipal boundary question, ensuring quick liquidity and higher appreciation.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="rounded-3xl border-gray-200 p-6 shadow-sm hover:shadow-md transition-all bg-white">
                            <CardContent className="p-0 space-y-3">
                                <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                                    <Scale className="w-6 h-6 text-rose-700" />
                                </div>
                                <h3 className="text-lg font-extrabold text-gray-900">Full tax transparency</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Nagar Nigam house tax records show exactly who owns what and whether any dues or tax liabilities are pending on the property.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </section>

                {/* Areas We Cover in Varanasi */}
                <section className="container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-8">
                        <div>
                            <Badge className="bg-green-500 text-slate-950 font-extrabold mb-3">City Coverage</Badge>
                            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                                Areas We Cover in Varanasi
                            </h2>
                            <p className="text-gray-300 text-sm md:text-base mt-2 max-w-3xl">
                                Varanasi Nagar Nigam divides the city into five administrative zones — <strong>Adampur, Bhelupur, Dashashwamedh, Kotwali, and Varunapar</strong> — covering hundreds of wards and mohallas. PropertyPass works across all of them.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Region 1 */}
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-3">
                                <h3 className="text-lg font-extrabold text-green-400 flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-green-400" /> Central Varanasi and the Old City
                                </h3>
                                <p className="text-xs text-gray-300">
                                    Land here is scarce and priced accordingly. Most transactions are resale rather than new plotting, and paperwork often runs back several generations — making a proper title search essential.
                                </p>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {['Sigra', 'Lanka', 'Bhelupur', 'Durgakund', 'Assi', 'Bhadaini', 'Shivala', 'Kamachha', 'Chetganj', 'Godowlia', 'Maidagin', 'Sidhgiribagh', 'Dashashwamedh'].map((loc) => {
                                        const cleanSlug = loc.toLowerCase().replace(/\s+/g, '-');
                                        return (
                                            <Link
                                                key={loc}
                                                href={`/plot-verification/${cleanSlug}-varanasi`}
                                                className="bg-white/10 hover:bg-green-600 hover:text-white transition-all text-xs px-3 py-1.5 rounded-lg text-gray-200 font-medium"
                                            >
                                                {loc}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Region 2 */}
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-3">
                                <h3 className="text-lg font-extrabold text-green-400 flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-green-400" /> Cantt and North Varanasi
                                </h3>
                                <p className="text-xs text-gray-300">
                                    Good connectivity to the railway station and airport road. Sarnath and Ashapur in particular have seen steady interest from buyers who want the city nearby without paying old-city rates.
                                </p>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {['Cantt', 'Nadesar', 'Maldahiya', 'English Line', 'Lahartara', 'Pandeypur', 'Bhojubir', 'Sarnath', 'Ashapur', 'Manduadih', 'Bazardiha', 'Kabir Chaura'].map((loc) => {
                                        const cleanSlug = loc.toLowerCase().replace(/\s+/g, '-');
                                        return (
                                            <Link
                                                key={loc}
                                                href={`/plot-verification/${cleanSlug}-varanasi`}
                                                className="bg-white/10 hover:bg-green-600 hover:text-white transition-all text-xs px-3 py-1.5 rounded-lg text-gray-200 font-medium"
                                            >
                                                {loc}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Region 3 */}
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-3">
                                <h3 className="text-lg font-extrabold text-green-400 flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-green-400" /> BHU Belt and South Varanasi
                                </h3>
                                <p className="text-xs text-gray-300">
                                    Strong rental demand because of Banaras Hindu University (BHU), which is why this belt holds its value exceptionally well. Clear plots are limited and move quickly.
                                </p>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {['Sunderpur', 'Karaundi', 'Ravindrapuri', 'Nariya', 'Chitaipur', 'Mahmoorganj', 'Sankat Mochan'].map((loc) => {
                                        const cleanSlug = loc.toLowerCase().replace(/\s+/g, '-');
                                        return (
                                            <Link
                                                key={loc}
                                                href={`/plot-verification/${cleanSlug}-varanasi`}
                                                className="bg-white/10 hover:bg-green-600 hover:text-white transition-all text-xs px-3 py-1.5 rounded-lg text-gray-200 font-medium"
                                            >
                                                {loc}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Region 4 */}
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-3">
                                <h3 className="text-lg font-extrabold text-green-400 flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-green-400" /> Outer Belt and Growing Areas
                                </h3>
                                <p className="text-xs text-gray-300">
                                    Where most fresh plotting is happening and where the price-per-square-foot still leaves ample room for appreciation. Highway access and Babatpur airport road have transformed these belts.
                                </p>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {['Shivpur', 'Chandpur', 'Harhua', 'Ramnagar', 'Rajatalab', 'Rohania', 'Pindra', 'Chaubepur', 'Babatpur', 'Cholapur', 'Phulpur', 'Lohta', 'Gangapur'].map((loc) => {
                                        const cleanSlug = loc.toLowerCase().replace(/\s+/g, '-');
                                        return (
                                            <Link
                                                key={loc}
                                                href={`/plot-verification/${cleanSlug}-varanasi`}
                                                className="bg-white/10 hover:bg-green-600 hover:text-white transition-all text-xs px-3 py-1.5 rounded-lg text-gray-200 font-medium"
                                            >
                                                {loc}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="bg-green-950/60 p-5 rounded-2xl border border-green-500/30 text-xs md:text-sm text-gray-300 flex items-center justify-between flex-col sm:flex-row gap-4">
                            <span>
                                <strong>Not seeing your locality?</strong> The list above is not exhaustive. We work across the full Nagar Nigam boundary — tell us the area and we will tell you what is available there.
                            </span>
                            <a href="tel:+918400565666" className="bg-green-500 hover:bg-green-400 text-slate-950 font-bold px-4 py-2 rounded-xl flex-shrink-0 text-xs">
                                Enquire Specific Area →
                            </a>
                        </div>
                    </div>
                </section>

                {/* What Plots Cost */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-sm space-y-6">
                        <Badge className="bg-emerald-100 text-emerald-800 font-bold">Pricing Guide 2026</Badge>
                        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                            What Plots Cost in Varanasi
                        </h2>
                        <div className="prose prose-slate max-w-none text-gray-700 leading-relaxed text-base md:text-lg space-y-4">
                            <p>
                                Prices in Varanasi swing widely depending on the locality, the width of the approach road, and which way the plot faces.
                            </p>
                            <p>
                                In the <strong>outer developing belts</strong> — Rajatalab, Rohania, Chandpur, Harhua — rates commonly start somewhere around <strong>₹500 to ₹1,000 per square foot</strong>. In central areas such as Sigra, Lanka and Sunderpur, the figure can be several times that, and in the old city near the ghats it is a different market altogether.
                            </p>
                            <p className="text-sm text-gray-500 italic border-l-2 border-green-500 pl-4">
                                These are broad indications rather than fixed quotes. Call us with your budget and preferred area and we will tell you what is realistically available in that range today.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-1">
                                <span className="text-xs uppercase font-bold text-gray-400">Outer Developing Belts</span>
                                <p className="text-xl font-black text-gray-900">₹500 – ₹1,000 <span className="text-xs font-normal text-gray-500">/ sq.ft</span></p>
                                <p className="text-xs text-gray-500">Rajatalab, Rohania, Harhua, Chandpur</p>
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-1">
                                <span className="text-xs uppercase font-bold text-gray-400">Established Residential Belts</span>
                                <p className="text-xl font-black text-gray-900">₹2,500 – ₹6,000 <span className="text-xs font-normal text-gray-500">/ sq.ft</span></p>
                                <p className="text-xs text-gray-500">Shivpur, Sarnath, Paharia, Manduadih</p>
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-1">
                                <span className="text-xs uppercase font-bold text-gray-400">Prime Central Belts</span>
                                <p className="text-xl font-black text-gray-900">₹8,000 – ₹18,000+ <span className="text-xs font-normal text-gray-500">/ sq.ft</span></p>
                                <p className="text-xs text-gray-500">Sigra, Lanka, Mahmoorganj, Sunderpur</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Documents to Check Before You Buy */}
                <section className="container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 md:p-12 border border-green-200 shadow-sm space-y-6">
                        <Badge className="bg-green-700 text-white font-bold">Document Verification</Badge>
                        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                            Documents to Check Before You Buy
                        </h2>
                        <p className="text-gray-700 text-sm md:text-base">
                            We verify all of these legal documents before showing you a plot, but you should see and verify them yourself too. Any seller who hesitates to share paperwork is telling you something.
                        </p>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                            {[
                                { title: "Registered Sale Deed", desc: "Original title ownership document from the Sub-Registrar office." },
                                { title: "Khatauni and Khasra Copy", desc: "Revenue record proving current land ownership and land usage status." },
                                { title: "Mutation (Namantaran) Certificate", desc: "Proof that seller's name is updated in official revenue records." },
                                { title: "Nagar Nigam House Tax Receipt", desc: "Verifies plot falls in municipal limits with zero tax arrears." },
                                { title: "Sanctioned Map (VDA/Nagar Nigam)", desc: "Approved layout map protecting against illegal demolition." },
                                { title: "Encumbrance Certificate (NEC)", desc: "From Sub-Registrar's office showing plot is free of mortgage/bank loans." }
                            ].map((doc, idx) => (
                                <div key={idx} className="bg-white p-5 rounded-2xl border border-green-100 shadow-sm flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-xl bg-green-100 text-green-700 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                                        <Check className="w-5 h-5 text-green-700" />
                                    </div>
                                    <div>
                                        <h3 className="font-extrabold text-gray-900 text-base">{doc.title}</h3>
                                        <p className="text-xs text-gray-600 mt-1">{doc.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4 flex items-center gap-3">
                            <Link href="/varanasi-property-verification" className="bg-green-700 hover:bg-green-800 text-white font-bold px-6 py-3 rounded-xl text-sm transition-all inline-flex items-center gap-2">
                                Request Free Document Checklist Report →
                            </Link>
                        </div>
                    </div>
                </section>

                {/* How the Process Works */}
                <section className="container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="text-center space-y-3">
                        <Badge className="bg-green-100 text-green-800 font-bold px-4 py-1">Buying Workflow</Badge>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                            How the Process Works
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
                            Step-by-step guidance from your initial query to holding the mutated registry papers in your hand.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { step: "1", title: "Tell us what you need", desc: "Your budget, preferred locality, and plot size — a phone call or a WhatsApp message is enough to start." },
                            { step: "2", title: "Site visit", desc: "We shortlist what fits your criteria and take you to inspect it. Walking the plot tells you things no photograph will." },
                            { step: "3", title: "Document verification", desc: "Khatauni, registry, encumbrance certificate, and municipal tax records are all checked before anything moves forward." },
                            { step: "4", title: "Agreeing the price", desc: "Transparent negotiation on price, followed by a token amount and a legally drafted written agreement." },
                            { step: "5", title: "Registry", desc: "Stamp duty is calculated, fees are paid, and the sale deed is registered at the Sub-Registrar's office." },
                            { step: "6", title: "Mutation (Namantaran)", desc: "Your name goes into the Nagar Nigam revenue records. The purchase is not finished until this step is complete." }
                        ].map((s) => (
                            <div key={s.step} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-3 relative">
                                <div className="w-10 h-10 rounded-2xl bg-green-600 text-white font-black text-lg flex items-center justify-center">
                                    {s.step}
                                </div>
                                <h3 className="text-lg font-extrabold text-gray-900">{s.title}</h3>
                                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Stamp Duty and Registration Charges */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-sm space-y-6">
                        <Badge className="bg-slate-100 text-slate-800 font-bold">Government Rules UP</Badge>
                        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                            Stamp Duty and Registration Charges in UP
                        </h2>

                        <p className="text-gray-700 text-base leading-relaxed">
                            In Uttar Pradesh, stamp duty is calculated on the circle rate or the sale value, whichever is higher. Under current rules the rates are roughly:
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-center space-y-1">
                                <span className="text-xs font-bold text-gray-500 uppercase">Male Buyer</span>
                                <p className="text-3xl font-black text-green-700">7%</p>
                                <span className="text-xs text-gray-400">Stamp Duty</span>
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-center space-y-1">
                                <span className="text-xs font-bold text-gray-500 uppercase">Female Buyer</span>
                                <p className="text-3xl font-black text-emerald-700">6%</p>
                                <span className="text-xs text-gray-400">Stamp Duty</span>
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-center space-y-1">
                                <span className="text-xs font-bold text-gray-500 uppercase">Joint Male & Female</span>
                                <p className="text-3xl font-black text-teal-700">6.5%</p>
                                <span className="text-xs text-gray-400">Stamp Duty</span>
                            </div>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-center space-y-1">
                                <span className="text-xs font-bold text-gray-500 uppercase">Registration Fee</span>
                                <p className="text-3xl font-black text-blue-700">1%</p>
                                <span className="text-xs text-gray-400">All Categories</span>
                            </div>
                        </div>

                        <div className="text-xs md:text-sm text-gray-600 leading-relaxed space-y-2 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                            <p>
                                💡 <strong>Blood relative concession:</strong> Transfers between blood relatives (father to son/daughter, husband to wife, etc.) are charged a nominal <strong>₹5,000</strong> stamp duty rather than a percentage.
                            </p>
                            <p className="text-gray-500 italic">
                                These rates change from time to time, and concessions for women buyers have been revised more than once in recent years. Confirm current figures on the IGRS UP portal or directly at the Sub-Registrar&apos;s office before budgeting for a registry. This section is general information, not legal or financial advice.
                            </p>
                        </div>

                        <div>
                            <Link href="/tools/stamp-duty-calculator" className="inline-flex items-center gap-2 text-green-700 font-bold text-sm hover:underline">
                                Calculate Exact Stamp Duty using UP Stamp Duty Calculator →
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Why Work With Us */}
                <section className="container mx-auto px-4 max-w-6xl space-y-8">
                    <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-8">
                        <div className="text-center space-y-3">
                            <Badge className="bg-green-500 text-slate-950 font-extrabold px-4 py-1">Our Commitment</Badge>
                            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                                Why Work With Us
                            </h2>
                            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
                                Ground truth real estate verification tailored for Varanasi property buyers.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                                <h3 className="text-lg font-bold text-green-400">We know the ground, not just the listings</h3>
                                <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                                    Varanasi is a city where two adjacent plots on the exact same road can have completely different land histories. Local knowledge is the difference between a sound purchase and a multi-year court case.
                                </p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                                <h3 className="text-lg font-bold text-green-400">Papers first, always</h3>
                                <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                                    We verify title deeds, khatauni records, and municipal boundaries before showing you a plot — not after you have already fallen in love with it.
                                </p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                                <h3 className="text-lg font-bold text-green-400">Support through registry and mutation</h3>
                                <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                                    The purchase is not over when money changes hands. We stay with you through the Sub-Registrar&apos;s office registration and municipal records mutation update.
                                </p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                                <h3 className="text-lg font-bold text-green-400">Straight answers on price</h3>
                                <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                                    If a plot is overpriced for what it is or has hidden approach road restrictions, we will tell you straight out without sugarcoating.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="container mx-auto px-4 max-w-6xl space-y-6">
                    <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-sm space-y-8">
                        <div>
                            <Badge className="bg-green-100 text-green-800 font-bold mb-2">Buyer FAQs</Badge>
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

                {/* Closing Call to Action */}
                <section className="container mx-auto px-4 max-w-6xl">
                    <div className="bg-gradient-to-br from-green-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-2xl space-y-8">
                        <div className="grid md:grid-cols-12 gap-8 items-center">
                            <div className="md:col-span-7 space-y-4">
                                <Badge className="bg-green-500 text-slate-950 font-black">Get In Touch</Badge>
                                <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                                    Ready to look at some plots?
                                </h2>
                                <p className="text-gray-300 text-base md:text-lg">
                                    Tell us your budget and the area you have in mind, and we will show you what is actually available there — with the documents ready to check.
                                </p>

                                <div className="space-y-3 pt-4 text-sm text-gray-300 font-medium">
                                    <div className="flex items-center gap-3">
                                        <Phone className="w-5 h-5 text-green-400 flex-shrink-0" />
                                        <span>Phone: <a href="tel:+918400565666" className="text-white font-bold hover:underline">+91 84005 65666</a></span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <MessageCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                                        <span>WhatsApp: <a href="https://wa.me/918400565666" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:underline">+91 84005 65666</a></span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                        <span>Office: PropertyPass Office, Sigra - Mahmoorganj Road, Varanasi, Uttar Pradesh 221010</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Clock className="w-5 h-5 text-green-400 flex-shrink-0" />
                                        <span>Hours: 9 AM – 7 PM, Monday to Saturday</span>
                                    </div>
                                </div>
                            </div>

                            <div className="md:col-span-5">
                                <BuyerLeadForm localityName="Closing Nagar Nigam Plots" variant="default" />
                            </div>
                        </div>

                        {/* Disclaimer */}
                        <div className="pt-6 border-t border-white/10 text-xs text-gray-400 leading-relaxed">
                            <p>
                                <strong>Disclaimer:</strong> PropertyPass is an independent property consultancy and real estate verification service. It has no official affiliation with Varanasi Nagar Nigam or any government body. Prices, circle rates and government rules change from time to time. Please confirm all details with the relevant government office — Sub-Registrar, Nagar Nigam or VDA — before making a final decision or completing a registry. This page provides general information only and is not legal or financial advice.
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            <FloatingWhatsAppCTA />
            <Footer />
        </main>
    );
}
