import { notFound } from 'next/navigation';
import { localities } from '@/app/data/localities';
import localityData from '@/app/data/locality-data.json';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import LocalityHero from '@/app/components/LocalityHero';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import NearbyAreas from '@/app/components/NearbyAreas';
import { getZone } from '@/app/utils/zone-mapper';
import dynamic from 'next/dynamic';
import NearbyClusters from '@/components/seo/NearbyClusters';
import ReversePillarLink from '@/components/seo/ReversePillarLink';

const RiskSection = dynamic(() => import('@/app/components/RiskSection'));
const DocumentChecklist = dynamic(() => import('@/app/components/DocumentChecklist'));
const BuyerStory = dynamic(() => import('@/app/components/BuyerStory'));
const FAQSchema = dynamic(() => import('@/app/components/FAQSchema'));
const TrustBadges = dynamic(() => import('@/app/components/TrustBadges'));
const PropertyGrid = dynamic(() => import('@/app/components/PropertyGrid'));
const BuildingBenefits = dynamic(() => import('@/app/components/BenefitsSection'));
const ProcessSection = dynamic(() => import('@/app/components/ProcessSection'));
const BuyerLeadForm = dynamic(() => import('@/app/components/BuyerLeadForm'));
const FloatingWhatsAppCTA = dynamic(() => import('@/app/components/FloatingWhatsAppCTA'));
const PriceTrends2026 = dynamic(() => import('@/app/components/PriceTrends2026'));
const GoogleMapEmbed = dynamic(() => import('@/app/components/GoogleMapEmbed'));
const BuyerTestimonials = dynamic(() => import('@/app/components/BuyerTestimonials'));
const LocalInsights = dynamic(() => import('@/app/components/LocalInsights'));

export async function generateStaticParams() {
    return localities.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }) {
    const locality = localities.find(l => l.slug === params.slug);
    if (!locality) return {};

    return {
        title: `Plot Verification in ${locality.name}, Varanasi | PropertyPass — Free First Check`,
        description: `Buying a plot in ${locality.name}, Varanasi? Get 100% document verification — Sale Deed, Khata, UP RERA + physical check. First verification FREE. Fraud se bacho.`,
        keywords: [`2 BHK in ${locality.name} Varanasi under 60 lakh`, `plot in ${locality.name} under 30 lakh`, `plot verification in ${locality.name} Varanasi`, `property document check ${locality.name}`, `safe property buying ${locality.name}`],
        openGraph: { images: [{ url: `/og/${params.slug}.png` }] },
    };
}

export default function LocalityPage({ params }) {
    const locality = localities.find(l => l.slug === params.slug);
    if (!locality) notFound();

    const extraData = localityData[params.slug];
    const zone = getZone(locality.lat, locality.lng);

    const breadcrumbSchema = {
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
                "name": "Varanasi",
                "item": "https://propertypass.in/plot-verification"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": locality.name,
                "item": `https://propertypass.in/plot-verification/${locality.slug}`
            }
        ]
    };

    const aggregateRatingSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": `Plot Verification in ${locality.name}`,
        "description": `100% document verification for plots in ${locality.name}, Varanasi.`,
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "ratingCount": locality.verifiedPlots || 87
        }
    };

    return (
        <main className="bg-white min-h-screen font-sans selection:bg-orange-100 selection:text-orange-900">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingSchema) }}
            />
            <Header />

            <div className="pt-20"> {/* Unified spacing for fixed header */}
                <div className="container mx-auto px-6 max-w-5xl border-b border-gray-100">
                    <Breadcrumbs zone={zone} localityName={locality.name} />
                </div>
                <LocalityHero locality={locality} />

                {extraData && (
                    <section className="py-12 bg-gray-50 border-b border-gray-200">
                        <div className="container mx-auto px-6 max-w-5xl">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
                                {locality.name} Locality Fact Sheet
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-red-100">
                                    <h3 className="text-red-700 font-bold mb-2 flex items-center">
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                        Top Fraud Risk
                                    </h3>
                                    <p className="text-gray-800 font-medium">{extraData.fraudAlertType}</p>
                                    <p className="text-sm text-gray-500 mt-1">{extraData.fraudCasesCount} cases reported recently</p>
                                </div>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                    <h3 className="text-gray-900 font-bold mb-2 text-sm uppercase tracking-wider text-gray-500">Property Stats</h3>
                                    <ul className="space-y-3 mt-4">
                                        <li className="flex justify-between border-b pb-2">
                                            <span className="text-gray-600">Properties Verified</span>
                                            <span className="font-bold text-green-600">{extraData.verifiedCount}+</span>
                                        </li>
                                        <li className="flex justify-between border-b pb-2">
                                            <span className="text-gray-600">Avg. Fraud Loss</span>
                                            <span className="font-bold text-red-600">{extraData.avgLossRange}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="text-gray-600">Boring Depth</span>
                                            <span className="font-bold text-blue-600">{extraData.boringDepthFt}</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-1 md:col-span-2">
                                    <h3 className="text-gray-900 font-bold mb-2 text-sm uppercase tracking-wider text-gray-500">Local History</h3>
                                    <p className="text-gray-700 italic mt-4">"{extraData.uniqueLocalHistory}"</p>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                <RiskSection
                    facts={locality.riskFacts}
                    prose={locality.riskProse}
                    name={locality.name}
                    currentUrl={`/plot-verification/${locality.slug}`}
                />

                <PriceTrends2026
                    priceTrend={locality.priceTrend}
                    localityName={locality.name}
                />

                {locality.slug === 'lanka-varanasi' && (
                    <div className="container mx-auto px-6 max-w-5xl mt-6 text-center">
                        <p className="text-lg text-gray-700 font-medium">
                            <span className="font-bold text-orange-700">Lanka plot under 50 lakh</span> wale buyers sabse zyada verification maang rahe hain.
                        </p>
                    </div>
                )}

                <GoogleMapEmbed
                    lat={locality.lat}
                    lng={locality.lng}
                    localityName={locality.name}
                />

                <BuildingBenefits localityName={locality.name} />

                <TrustBadges />

                <DocumentChecklist localityName={locality.name} />

                <PropertyGrid
                    localityName={locality.name}
                    localitySlug={locality.slug}
                />

                <BuyerLeadForm localityName={locality.name} />

                <BuyerStory
                    story={locality.buyerStory}
                    localityName={locality.name}
                />

                <BuyerTestimonials
                    testimonials={locality.testimonials}
                    localityName={locality.name}
                />

                <LocalInsights
                    insights={locality.localInsights}
                    name={locality.name}
                />

                <ProcessSection localityName={locality.name} />

                {/* Nearby Localities linking cluster */}
                <NearbyClusters currentSlug={locality.slug} />

                {/* SEO Reverse Linking */}
                <ReversePillarLink type="locality" />

                {/* Author / Company Credibility Section */}
                <section className="py-12 bg-white">
                    <div className="container mx-auto px-6 max-w-4xl">
                        <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row gap-6 items-start">
                            <div className="bg-green-600 text-white p-3 rounded-xl flex-shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">This page is verified by PropertyPass Legal Team</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    Led by <strong>Adarsh</strong> (Founder, 2+ years in Varanasi real estate verification). We cross-check every document with government portals including <a href="https://igrsup.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 underline font-medium">IGRS UP</a>, <a href="https://upbhulekh.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 underline font-medium">UP Bhulekh</a>, and <a href="https://uprera.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 underline font-medium">UP RERA</a>.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <FAQSchema
                    faqs={locality.faqs || [
                        { q: `2 BHK in ${locality.name} under 60 lakh price kya hai?`, a: `A 2 BHK flat in ${locality.name} ranges between ₹45 Lakh to ₹60 Lakh depending on amenities and exact location. Verifying builder documents with PropertyPass guarantees safe pricing.` },
                        { q: `${locality.name} mein plot under 50 lakh verification kitne mein hota hai?`, a: "For properties under 50 Lakh, the initial document screening (title check, fast VDA look) is completely free for first-time users." },
                        { q: `${locality.name} Varanasi 2bhk flat under 60 lakh safe hai?`, a: `Yes, buying a 2 BHK under 60 lakh in ${locality.name} is safe ONLY if the property holds a valid RERA registration, clear Khatauni, and PropertyPass QR verification.` },
                        { q: `${locality.name} में 60 लाख से कम 2BHK फ्लैट सही है या प्लॉट?`, a: `अगर आपका बजट 60 लाख है, तो ${locality.name} में आप एक अच्छा 2BHK फ्लैट या छोटा प्लॉट ले सकते हैं। बिना 5-स्टेप वेरिफिकेशन के कोई एडवांस न दें।` },
                        { q: `How long does verification take in ${locality.name}?`, a: "Our team typically delivers a full digital report within 48 hours and physical verification within 72 hours." },
                        { q: `What if my plot in ${locality.name} is found to have issues?`, a: "Our report will clearly highlight the risks (VDA notice, title dispute, temple land overlap) and our legal experts will advise if you should walk away to save your money." }
                    ]}
                    localityName={locality.name}
                />

                {/* Last Updated Date */}
                <div className="text-center py-6 bg-gray-50 border-t border-gray-100">
                    <p className="text-sm text-gray-400 font-medium">Last updated: 16 March 2026</p>
                </div>

                <NearbyAreas 
                    nearbySlugs={extraData?.nearbyLocalities || []} 
                    currentLocalityName={locality.name} 
                />

                <FloatingWhatsAppCTA />
            </div>

            <Footer />
        </main>
    );
}
//done