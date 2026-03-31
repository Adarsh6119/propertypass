import { notFound } from 'next/navigation';
import { localities } from '@/app/data/localities';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import LocalityHero from '@/app/components/LocalityHero';
import RiskSection from '@/app/components/RiskSection';
import DocumentChecklist from '@/app/components/DocumentChecklist';
import BuyerStory from '@/app/components/BuyerStory';
import FAQSchema from '@/app/components/FAQSchema';
import TrustBadges from '@/app/components/TrustBadges';
import PropertyGrid from '@/app/components/PropertyGrid';
import BuildingBenefits from '@/app/components/BenefitsSection';
import ProcessSection from '@/app/components/ProcessSection';
import BuyerLeadForm from '@/app/components/BuyerLeadForm';
import FloatingWhatsAppCTA from '@/app/components/FloatingWhatsAppCTA';
import PriceTrends2026 from '@/app/components/PriceTrends2026';
import GoogleMapEmbed from '@/app/components/GoogleMapEmbed';
import BuyerTestimonials from '@/app/components/BuyerTestimonials';
import LocalInsights from '@/app/components/LocalInsights';
import NearbyClusters from '@/components/seo/NearbyClusters';
import ReversePillarLink from '@/components/seo/ReversePillarLink';

export async function generateStaticParams() {
    return localities.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }) {
    const locality = localities.find(l => l.slug === params.slug);
    if (!locality) return {};

    return {
        title: `Plots for Sale in ${locality.name} Varanasi Under 60 Lakh | 100% Verified with QR Code`,
        description: `${locality.name} Varanasi mein 2 BHK plot under 60 lakh – Sale Deed, Khata, RERA verified. QR scan karke sab documents dekh lo. ${locality.verifiedPlots || 87} properties already verified. First verification FREE. Fraud se bacho!`,
        keywords: [`2 BHK in ${locality.name} Varanasi under 60 lakh`, `plot in ${locality.name} under 30 lakh`, `plot verification in ${locality.name} Varanasi`, `property document check ${locality.name}`, `safe property buying ${locality.name}`],
        openGraph: { images: [{ url: `/og/${params.slug}.png` }] },
    };
}

export default function LocalityPage({ params }) {
    const locality = localities.find(l => l.slug === params.slug);
    if (!locality) notFound();

    return (
        <main className="bg-white min-h-screen font-sans selection:bg-orange-100 selection:text-orange-900">
            <Header />

            <div className="pt-20"> {/* Unified spacing for fixed header */}
                <LocalityHero locality={locality} />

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

                <FloatingWhatsAppCTA />
            </div>

            <Footer />
        </main>
    );
}
//done