import { notFound } from 'next/navigation';
import { localities } from '@/app/data/localities';
import localityData from '@/app/data/locality-data.json';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import LocalityHero from '@/app/components/LocalityHero';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import NearbyAreas from '@/app/components/NearbyAreas';
import CircleRateFactSheet from '@/app/components/CircleRateFactSheet';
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

    const extraData = localityData[params.slug];
    const circleRateText = extraData?.circleRate?.residential
        ? ` Circle Rate: ${extraData.circleRate.residential}.`
        : '';

    return {
        title: `Plot Verification in ${locality.name}, Varanasi — Free Document Check | PropertyPass`,
        description: `Get 100% document verification for plots in ${locality.name}, Varanasi.${circleRateText} Sale Deed, Khata, UP RERA check + physical inspection. First check FREE.`,
        keywords: [
            `plot verification in ${locality.name} Varanasi`,
            `property document check ${locality.name}`,
            `safe property buying ${locality.name}`,
            `VDA approved plot in ${locality.name}`
        ],
        alternates: {
            canonical: `https://propertypass.in/plot-verification/${params.slug}`,
        },
        openGraph: {
            title: `Plot Verification in ${locality.name}, Varanasi | PropertyPass`,
            description: `Verify plot documents & VDA approval status in ${locality.name}, Varanasi before buying.`,
            url: `https://propertypass.in/plot-verification/${params.slug}`,
            images: [{ url: `/og/${params.slug}.png` }]
        },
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
                "name": "Plot Verification",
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

    return (
        <main className="bg-white min-h-screen font-sans selection:bg-orange-100 selection:text-orange-900">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <Header />

            <div className="pt-20">
                {/* Breadcrumbs */}
                <div className="container mx-auto px-6 max-w-5xl border-b border-gray-100">
                    <Breadcrumbs zone={zone} localityName={locality.name} />
                </div>

                {/* 1. H1 Hero Section */}
                <LocalityHero locality={locality} />

                {/* 2. Honest Founder Credibility Section */}
                <section className="py-8 bg-green-50/70 border-y border-green-100">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <div className="flex flex-col md:flex-row gap-5 items-start md:items-center">
                            <div className="bg-green-600 text-white p-3 rounded-xl flex-shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">
                                    Verified by PropertyPass Legal Team ({locality.name}, Varanasi)
                                </h3>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    Led by <strong>Adarsh</strong> (Founder, Varanasi real estate verification). We cross-check every property document with government portals including <a href="https://igrsup.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 font-semibold underline">IGRS UP</a>, <a href="https://upbhulekh.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 font-semibold underline">UP Bhulekh</a>, and <a href="https://uprera.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 font-semibold underline">UP RERA</a>.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Real Local Fact Sheet (Circle Rate, VDA, Unique Fact) */}
                <CircleRateFactSheet
                    localityName={locality.name}
                    extraData={extraData}
                    zone={zone}
                />

                {/* 4. 5-Document Verification Process */}
                <ProcessSection localityName={locality.name} />

                {/* 5. Document Checklist */}
                <DocumentChecklist localityName={locality.name} />

                {/* 6. Price Trends */}
                <PriceTrends2026
                    priceTrend={locality.priceTrend}
                    localityName={locality.name}
                />

                {/* 7. Risk Section */}
                <RiskSection
                    facts={locality.riskFacts}
                    prose={locality.riskProse}
                    name={locality.name}
                />

                {/* 8. Google Map Embed */}
                <GoogleMapEmbed
                    lat={locality.lat}
                    lng={locality.lng}
                    localityName={locality.name}
                />

                {/* 9. Building Benefits */}
                <BuildingBenefits localityName={locality.name} />

                {/* 10. Trust Badges */}
                <TrustBadges />

                {/* 11. Property Grid */}
                <PropertyGrid
                    localityName={locality.name}
                    localitySlug={locality.slug}
                />

                {/* 12. Buyer Lead Form */}
                <BuyerLeadForm localityName={locality.name} />

                {/* 13. Verified Buyer Story (Conditional) */}
                <BuyerStory
                    story={locality.buyerStory}
                    localityName={locality.name}
                />

                {/* 14. Real Testimonials or Honest Placeholder */}
                <BuyerTestimonials
                    testimonials={locality.testimonials}
                    localityName={locality.name}
                />

                {/* 15. Local Insights */}
                <LocalInsights
                    insights={locality.localInsights}
                    name={locality.name}
                />

                {/* 16. FAQ Section with FAQPage Schema */}
                <FAQSchema
                    faqs={locality.faqs || [
                        { q: `How to check circle rate in ${locality.name}, Varanasi?`, a: `Circle rates in ${locality.name} are published by UP Stamp & Registration Dept. You can check rates on IGRS UP portal or view our ${locality.name} fact sheet above.` },
                        { q: `${locality.name} mein plot verification kitne mein hota hai?`, a: "Initial document screening (title check, basic VDA look) is completely free for first-time users." },
                        { q: `Is plot verification needed before paying token money in ${locality.name}?`, a: `Yes, always complete title verification, Khatauni check, and VDA master plan alignment before paying any advance to avoid land disputes.` },
                        { q: `How long does verification take in ${locality.name}?`, a: "Our team typically delivers a digital document screening report within 24-48 hours and physical verification within 72 hours." }
                    ]}
                    localityName={locality.name}
                />

                {/* Last Updated Date */}
                <div className="text-center py-6 bg-gray-50 border-t border-gray-100">
                    <p className="text-xs text-gray-400 font-medium">Data updated for 2026 • Verified by PropertyPass Legal Team</p>
                </div>

                {/* 17. Internal Links to Nearby Areas & Standalone Guides */}
                <NearbyAreas
                    nearbySlugs={extraData?.nearbyLocalities || locality.nearby || []}
                    currentLocalityName={locality.name}
                />

                <FloatingWhatsAppCTA />
            </div>

            <Footer />
        </main>
    );
}