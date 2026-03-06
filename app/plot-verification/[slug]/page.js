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

export async function generateStaticParams() {
    return localities.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }) {
    const locality = localities.find(l => l.slug === params.slug);
    if (!locality) return {};

    return {
        title: `Plot Verification in ${locality.name} Varanasi 2026 | 2 BHK Under 60 Lakh QR Verified`,
        description: `Looking for a 2 BHK or plot in ${locality.name} Varanasi under 60 lakh? Don't buy without 5-document verification. ${locality.verifiedPlots || 87} properties already verified. Free first check. Stop fake VDA notices.`,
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
                />

                <PriceTrends2026
                    priceTrend={locality.priceTrend}
                    localityName={locality.name}
                />

                {locality.slug === 'lanka-varanasi' && (
                    <div className="container mx-auto px-6 max-w-5xl mt-6 text-center">
                        <p className="text-lg text-gray-700 font-medium">
                            <span className="font-bold text-orange-700">Lanka plot under 50 lakh</span> wale buyers sabse zyada verification maang rahe hain 2026 mein.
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

                <FAQSchema
                    faqs={locality.faqs || [
                        { q: `2 BHK in ${locality.name} under 60 lakh price kya hai?`, a: `In 2026, a 2 BHK flat in ${locality.name} ranges between ₹45 Lakh to ₹60 Lakh depending on amenities and exact location, but verifying builder documents guarantees safe pricing.` },
                        { q: `${locality.name} mein plot under 50 lakh verification kitne mein hota hai?`, a: "For properties under 50 Lakh, the initial document screening (title check, fast VDA look) is completely free for first-time users." },
                        { q: `${locality.name} Varanasi 2bhk flat under 60 lakh safe hai?`, a: `Yes, buying a 2 BHK under 60 lakh in ${locality.name} is safe ONLY if the property holds a valid RERA registration, clear Khatauni, and PropertyPass QR verification.` },
                        { q: `${locality.name} में 60 लाख से कम 2BHK फ्लैट सही है या प्लॉट?`, a: `अगर आपका बजट 60 लाख है, तो ${locality.name} में आप एक अच्छा 2BHK फ्लैट या छोटा प्लॉट ले सकते हैं। बिना 5-स्टेप वेरिफिकेशन के कोई एडवांस न दें।` },
                        { q: `How long does verification take in ${locality.name}?`, a: "Our team typically delivers a full digital report within 48 hours and physical verification within 72 hours." },
                        { q: `What if my plot in ${locality.name} is found to have issues?`, a: "Our report will clearly highlight the risks (VDA notice, title dispute, temple land overlap) and our legal experts will advise if you should walk away to save your money." }
                    ]}
                    localityName={locality.name}
                />

                <FloatingWhatsAppCTA />
            </div>

            <Footer />
        </main>
    );
}
//done